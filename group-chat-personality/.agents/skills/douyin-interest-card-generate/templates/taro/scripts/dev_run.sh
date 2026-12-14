#!/usr/bin/env bash
set -Eeuo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEFAULT_WORKSPACE_PATH="$(cd "${SCRIPT_DIR}/.." && pwd)"
WORKSPACE_PATH="${WORKSPACE_PATH:-${DEFAULT_WORKSPACE_PATH}}"

# Source the package file directly: pnpm .bin entries are executable wrappers.
# The global package owns waiting, signal forwarding and restart protection.
if [[ -n "${AI_CODING_BUILTIN_PACKAGES_DIR:-}" && -x "${AI_CODING_BUILTIN_PACKAGES_DIR:-}/node_modules/.bin/project_start" ]]; then
    PROJECT_START_BRIDGE="${AI_CODING_BUILTIN_PACKAGES_DIR}/node_modules/@bytedance-dev/project_start/scripts/project-start-shell.sh"
    if [[ -r "${PROJECT_START_BRIDGE}" ]] && bash -n "${PROJECT_START_BRIDGE}"; then
        source "${PROJECT_START_BRIDGE}" "${AI_CODING_BUILTIN_PACKAGES_DIR}/node_modules/.bin/project_start" "${WORKSPACE_PATH}"
    fi
fi
CLI_BIN="${WORKSPACE_PATH}/node_modules/.bin/vibecoding"

if [[ ! -x "${CLI_BIN}" ]]; then
    # A restored sandbox has no CLI yet. Persist bootstrap output before the
    # CLI supervisor exists, so the platform cannot mistake old logs for this run.
    if [[ "$(uname -s)" == "Linux" ]]; then
        DEFAULT_RUNTIME_ROOT="/workspace/tmp"
    else
        DEFAULT_RUNTIME_ROOT="${WORKSPACE_PATH}/.tmp/microapp-dev"
    fi
    BOOTSTRAP_RUNTIME_ROOT="${VIBECODING_RUNTIME_ROOT:-${DEFAULT_RUNTIME_ROOT}}"
    BOOTSTRAP_SCRIPT_PID_FILE="${BOOTSTRAP_RUNTIME_ROOT}/microapp-dev-script.pid"
    BOOTSTRAP_LOG_FILE="${LOG_FILE:-${BOOTSTRAP_RUNTIME_ROOT}/microapp-logs/dev.log}"
    lock_bootstrap_pid() {
        local -a lock_command
        case "$(uname -s)" in
            Linux) lock_command=(flock -n) ;;
            Darwin) lock_command=(lockf -s -t 0) ;;
            *) return 1 ;;
        esac
        exec 9>> "${BOOTSTRAP_RUNTIME_ROOT}/microapp-dev.lock" || return 1
        if ! "${lock_command[@]}" 9; then
            exec 9>&-
            return 1
        fi
    }
    cleanup_bootstrap_pid() {
        local recorded_pid=""
        lock_bootstrap_pid || return 0
        if [[ -f "${BOOTSTRAP_SCRIPT_PID_FILE}" ]]; then
            IFS= read -r recorded_pid < "${BOOTSTRAP_SCRIPT_PID_FILE}" || true
        fi
        if [[ "${recorded_pid}" == "$$" ]]; then
            rm -f "${BOOTSTRAP_SCRIPT_PID_FILE}"
        fi
        exec 9>&-
    }

    mkdir -p "${BOOTSTRAP_RUNTIME_ROOT}" "$(dirname "${BOOTSTRAP_LOG_FILE}")"
    if ! lock_bootstrap_pid; then
        echo "[vibecoding:bootstrap] cannot acquire runtime lock in ${BOOTSTRAP_RUNTIME_ROOT}" >&2
        exit 75
    fi
    # The CLI is missing, so this path cannot verify a previous process's identity.
    for PID_FILE in "${BOOTSTRAP_SCRIPT_PID_FILE}" "${BOOTSTRAP_RUNTIME_ROOT}/microapp-dev-run.pid"; do
        if [[ ! -f "${PID_FILE}" ]]; then continue; fi
        PREVIOUS_PID="$(tr -d '[:space:]' < "${PID_FILE}")"
        if [[ "${PREVIOUS_PID}" =~ ^[1-9][0-9]*$ ]] &&
            { kill -0 "${PREVIOUS_PID}" 2>/dev/null || ps -p "${PREVIOUS_PID}" -o pid= >/dev/null 2>&1; }; then
            echo "[vibecoding:bootstrap] refusing to replace PID ${PREVIOUS_PID} from ${PID_FILE}" >&2
            exit 75
        fi
    done
    printf '%s\n' "$$" > "${BOOTSTRAP_SCRIPT_PID_FILE}"
    exec 9>&-
    # exec preserves this PID for the supervisor, which takes over cleanup.
    trap cleanup_bootstrap_pid EXIT
    trap 'exit 130' INT
    trap 'exit 143' TERM
    trap 'exit 129' HUP
    printf '\n--- DEV_RUN_START ---\n' | tee -a "${BOOTSTRAP_LOG_FILE}"

    set +e
    (
        set -e
        echo "[vibecoding:bootstrap] CLI not installed; installing root dependencies"
        # Respect the project's .npmrc instead of sandbox-injected registries.
        unset npm_config_registry NPM_CONFIG_REGISTRY yarn_registry YARN_REGISTRY
        pnpm --dir "${WORKSPACE_PATH}" install --config.confirm-modules-purge=false
    ) 2>&1 | tee -a "${BOOTSTRAP_LOG_FILE}"
    BOOTSTRAP_STATUS=$?
    set -e
    if [[ "${BOOTSTRAP_STATUS}" -ne 0 ]]; then
        echo "[error] [vibecoding:bootstrap] Dependency installation failed (exit ${BOOTSTRAP_STATUS})" | tee -a "${BOOTSTRAP_LOG_FILE}" >&2
        exit "${BOOTSTRAP_STATUS}"
    fi
    if [[ ! -x "${CLI_BIN}" ]]; then
        echo "[error] [vibecoding:bootstrap] CLI installation did not create ${CLI_BIN}" | tee -a "${BOOTSTRAP_LOG_FILE}" >&2
        exit 1
    fi
    exec "${CLI_BIN}" dev --target taro --cwd "${WORKSPACE_PATH}" --skip-root-install
fi

exec "${CLI_BIN}" dev --target taro --cwd "${WORKSPACE_PATH}"
