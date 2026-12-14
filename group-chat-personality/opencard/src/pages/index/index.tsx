import { useCallback, useEffect, useRef, useState } from "react";
import { View, Text } from "@tarojs/components";
import { useLoad, useCardTaro } from "@tarojs/taro";
import {
  extractOpenCardLoadData,
  resolveCardData,
  type CardData,
  type OpenCardLoadData,
  type QuizOption,
} from "@/services/card-data";
import "./index.css";

type Stage = "loading" | "quiz" | "result" | "empty";

const OPTION_KEYS = ["A", "B", "C"];

export default function IndexPage() {
  const taroRef = useRef<openCardTaro>();
  const mountedRef = useRef(true);
  const bootstrappedRef = useRef(false);
  const loadDataRef = useRef<OpenCardLoadData>();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [cardData, setCardData] = useState<CardData | null>(null);
  const [stage, setStage] = useState<Stage>("loading");
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [scores, setScores] = useState({ out: 0, cre: 0, den: 0 });

  useEffect(() => {
    return () => {
      mountedRef.current = false;
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const bootstrapCardData = useCallback(async () => {
    const taro = taroRef.current;
    if (!taro) {
      return;
    }

    const data = await resolveCardData(taro, loadDataRef.current);
    if (!mountedRef.current) {
      return;
    }
    setCardData(data ?? null);
    setStage(data && data.quiz.questions.length > 0 ? "quiz" : "empty");
  }, []);

  const tryBootstrapCardData = useCallback(() => {
    if (bootstrappedRef.current || !taroRef.current) {
      return;
    }
    bootstrappedRef.current = true;
    void bootstrapCardData();
  }, [bootstrapCardData]);

  useLoad((...args: unknown[]) => {
    const query = args[0] as Record<string, unknown> | undefined;
    const data = args[1] as OpenCardLoadData | undefined;
    loadDataRef.current = extractOpenCardLoadData(query, data);
    tryBootstrapCardData();
  });

  useCardTaro((taro) => {
    taroRef.current = taro;
    tryBootstrapCardData();
  });

  const questions = cardData?.quiz.questions ?? [];
  const total = questions.length;
  const question = total > 0 ? questions[Math.min(index, total - 1)] : null;

  const pickOption = (option: QuizOption) => {
    if (picked !== null || !question) {
      return;
    }
    setPicked(option.id);
    const next = {
      out: scores.out + option.v[0],
      cre: scores.cre + option.v[1],
      den: scores.den + option.v[2],
    };
    setScores(next);
    timerRef.current = setTimeout(() => {
      if (!mountedRef.current) {
        return;
      }
      setPicked(null);
      if (index + 1 >= total) {
        setStage("result");
        return;
      }
      setIndex(index + 1);
    }, 180);
  };

  const restart = () => {
    setScores({ out: 0, cre: 0, den: 0 });
    setIndex(0);
    setPicked(null);
    setStage("quiz");
  };

  const resultKey =
    (scores.out > 0 ? "f" : "q") + (scores.cre > 0 ? "o" : "r") + (scores.den > 0 ? "n" : "d");
  const persona =
    cardData?.personas.find((item) => item.key === resultKey) ?? cardData?.personas[0] ?? null;

  const progress = total > 0 ? Math.round(((index + (stage === "result" ? 1 : 0)) / total) * 100) : 0;

  return (
    <View className="widget-root">
      <View
        className="widget-body ggc-body"
        __lynx_timing_flag="__lynx_timing_actual_fmp"
      >
        {stage === "loading" ? (
          <View className="ggc-state">
            <Text className="ggc-state-text">正在进入群聊观察室…</Text>
          </View>
        ) : null}

        {stage === "empty" ? (
          <View className="ggc-state">
            <Text className="ggc-state-text">暂无内容</Text>
          </View>
        ) : null}

        {stage === "quiz" && question ? (
          <View className="ggc-stage" key={question.id}>
            <View className="ggc-progress">
              <Text className="ggc-progress-title">群聊人格</Text>
              <View className="ggc-progress-track">
                <View className="ggc-progress-fill" style={{ width: `${progress}%` }} />
              </View>
              <Text className="ggc-progress-count">{`${index + 1}/${total}`}</Text>
            </View>

            <Text className="ggc-question">{question.title}</Text>

            <View className="ggc-options">
              {question.options.map((option, optionIndex) => (
                <View
                  key={option.id}
                  className={
                    picked === option.id ? "ggc-option ggc-option-selected" : "ggc-option"
                  }
                  onClick={() => pickOption(option)}
                >
                  <Text className="ggc-option-key">{OPTION_KEYS[optionIndex] ?? ""}</Text>
                  <Text className="ggc-option-text">{option.label}</Text>
                </View>
              ))}
            </View>
          </View>
        ) : null}

        {stage === "result" && persona ? (
          <View className="ggc-result">
            <Text className="ggc-result-eyebrow">你的群聊人格</Text>
            <Text className="ggc-result-name">{persona.name}</Text>
            <View className="ggc-code-pill">
              <Text className="ggc-code-text">{persona.code}</Text>
            </View>
            <Text className="ggc-result-tag">{`「${persona.tag}」`}</Text>

            <View className="ggc-token">
              <View className="ggc-token-head">
                <Text className="ggc-token-label">你的 token 余额</Text>
                <Text className="ggc-token-value">{`${persona.token}%`}</Text>
              </View>
              <View className="ggc-token-track">
                <View className="ggc-token-fill" style={{ width: `${persona.token}%` }} />
              </View>
            </View>

            <View className="ggc-result-foot">
              <Text className="ggc-result-hint">完整解析在落地页</Text>
              <View className="ggc-retry" onClick={restart}>
                <Text className="ggc-retry-text">再测一次</Text>
              </View>
            </View>
          </View>
        ) : null}
      </View>
    </View>
  );
}
