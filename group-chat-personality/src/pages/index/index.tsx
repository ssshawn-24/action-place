/**
 * 兴趣卡落地页：群聊人格测评。
 * 视觉与布局以工程根目录 DESIGN.md 为准；题库与计分规则见 src/data/quiz.ts。
 */
import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'
import { CustomNavSpace } from '@/components/custom-nav-space'
import {
  AXES,
  PERSONAS,
  QUESTIONS,
  scoreToKey,
  scoreToPercents,
  type Persona,
  type Scores,
} from '@/data/quiz'

type Mode = 'intro' | 'quiz' | 'result' | 'type'

const EMPTY_SCORES: Scores = { out: 0, cre: 0, den: 0 }
const OPTION_KEYS = ['A', 'B', 'C']

function PersonaDetail({ persona, showAxes, scores }: { persona: Persona; showAxes: boolean; scores: Scores }) {
  const percents = scoreToPercents(scores)
  return (
    <View>
      <Text className="block text-xs text-lime-300/70">你的群聊人格</Text>
      <Text className="mt-2 block text-3xl font-extrabold leading-10 text-white">{persona.name}</Text>
      <View className="mt-2 flex flex-row items-center gap-2">
        <View className="rounded bg-lime-300 px-2 py-1">
          <Text className="block text-xs font-semibold leading-4 text-neutral-950">{persona.code}</Text>
        </View>
        <Text className="block text-xs leading-4 text-neutral-500">{persona.src}</Text>
      </View>
      <Text className="mt-3 block text-sm leading-6 text-neutral-300">{`「${persona.tag}」`}</Text>

      <View className="mt-4 rounded-2xl border border-emerald-400/20 bg-emerald-950/40 p-4">
        <View className="flex flex-row items-baseline justify-between">
          <Text className="block text-xs leading-4 text-neutral-400">{`token 余额 · 群昵称「${persona.nick}」`}</Text>
          <Text className="block text-2xl font-bold leading-7 text-emerald-300">{`${persona.token}%`}</Text>
        </View>
        <View className="mt-2 h-2 w-full overflow-hidden rounded-full bg-black/50">
          <View className="h-2 rounded-full bg-gradient-to-r from-emerald-400 to-lime-300" style={{ width: `${persona.token}%` }} />
        </View>
        <Text className="mt-2 block text-xs leading-4 text-neutral-500">token 是大模型的计费单位，这里指你的精力额度</Text>
      </View>

      {showAxes ? (
        <View className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4">
          <Text className="block text-xs leading-4 text-neutral-500">你的三个坐标</Text>
          {AXES.map((axis, i) => (
            <View key={axis.label} className="mt-3">
              <View className="flex flex-row items-center justify-between">
                <Text className="block text-xs leading-4 text-neutral-500">{axis.low}</Text>
                <Text className="block text-xs font-semibold leading-4 text-neutral-300">{axis.label}</Text>
                <Text className="block text-xs leading-4 text-neutral-500">{axis.high}</Text>
              </View>
              <View className="relative mt-2 h-1.5 w-full rounded-full bg-white/10">
                <View className="absolute left-0 top-0 h-1.5 rounded-full bg-gradient-to-r from-emerald-400/40 to-emerald-300" style={{ width: `${percents[i]}%` }} />
                <View className="absolute top-1/2 h-3 w-3 rounded-full border-2 border-emerald-300 bg-neutral-950" style={{ left: `${percents[i]}%`, transform: 'translate(-50%, -50%)' }} />
              </View>
            </View>
          ))}
        </View>
      ) : null}

      <View className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <Text className="block text-xs leading-4 text-neutral-500">群聊体检数据</Text>
        {persona.stats.map(([label, value]) => (
          <View key={label} className="mt-3 flex flex-row items-center justify-between border-b border-white/5 pb-2">
            <Text className="block text-sm leading-5 text-neutral-400">{label}</Text>
            <Text className="block text-sm font-semibold leading-5 text-neutral-200">{value}</Text>
          </View>
        ))}
      </View>

      <View className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <Text className="block text-xs leading-4 text-neutral-500">群聊画像</Text>
        {persona.portrait.map((line, i) => (
          <View key={line} className="mt-3 flex flex-row">
            <Text className="mr-2 block text-xs leading-5 text-emerald-300">{`0${i + 1}`}</Text>
            <Text className="block flex-1 text-sm leading-6 text-neutral-300">{line}</Text>
          </View>
        ))}
      </View>

      <View className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-4">
        <Text className="block text-xs leading-4 text-neutral-500">技能与雷点</Text>
        <View className="mt-3 flex flex-row">
          <Text className="mr-2 block text-xs leading-5 text-emerald-300">＋</Text>
          <Text className="block flex-1 text-sm leading-6 text-neutral-300">{`最强技能：${persona.skill}`}</Text>
        </View>
        <View className="mt-2 flex flex-row">
          <Text className="mr-2 block text-xs leading-5 text-rose-300">－</Text>
          <Text className="block flex-1 text-sm leading-6 text-neutral-300">{`最大雷点：${persona.pain}`}</Text>
        </View>
      </View>

      <View className="mt-3 flex flex-row gap-2">
        <View className="flex-1 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-3">
          <Text className="block text-xs leading-4 text-emerald-300">最佳搭子</Text>
          <Text className="mt-1 block text-base font-bold leading-6 text-white">{persona.best[0]}</Text>
          <Text className="mt-1 block text-xs leading-5 text-neutral-400">{persona.best[1]}</Text>
        </View>
        <View className="flex-1 rounded-xl border border-rose-400/20 bg-rose-400/5 p-3">
          <Text className="block text-xs leading-4 text-rose-300">地狱搭子</Text>
          <Text className="mt-1 block text-base font-bold leading-6 text-white">{persona.worst[0]}</Text>
          <Text className="mt-1 block text-xs leading-5 text-neutral-400">{persona.worst[1]}</Text>
        </View>
      </View>

      <View className="mt-3 rounded-2xl border border-emerald-400/20 bg-emerald-950/30 px-4 py-5">
        <Text className="block text-center text-xs leading-4 text-neutral-500">你的群聊经典语录</Text>
        <Text className="mt-2 block text-center text-lg font-semibold leading-7 text-emerald-50">{persona.quote}</Text>
        <Text className="mt-1 block text-center text-xs leading-4 text-neutral-500">{persona.quoteSub}</Text>
      </View>
    </View>
  )
}

export default function Index() {
  const [mode, setMode] = useState<Mode>('intro')
  const [index, setIndex] = useState(0)
  const [scores, setScores] = useState<Scores>(EMPTY_SCORES)
  const [picked, setPicked] = useState<string | null>(null)
  const [viewKey, setViewKey] = useState<string>(PERSONAS[0].key)

  const total = QUESTIONS.length
  const question = QUESTIONS[index]
  const resultPersona = PERSONAS.find((item) => item.key === scoreToKey(scores)) ?? PERSONAS[0]
  const typePersona = PERSONAS.find((item) => item.key === viewKey) ?? PERSONAS[0]

  const scrollTop = () => {
    Taro.pageScrollTo({ scrollTop: 0, duration: 200 })
  }

  const start = () => {
    setScores(EMPTY_SCORES)
    setIndex(0)
    setPicked(null)
    setMode('quiz')
    scrollTop()
  }

  const pick = (optionId: string, vector: [number, number, number]) => {
    if (picked !== null) {
      return
    }
    setPicked(optionId)
    const next: Scores = {
      out: scores.out + vector[0],
      cre: scores.cre + vector[1],
      den: scores.den + vector[2],
    }
    setScores(next)
    setTimeout(() => {
      setPicked(null)
      if (index + 1 >= total) {
        setMode('result')
        scrollTop()
        return
      }
      setIndex(index + 1)
    }, 220)
  }

  const openType = (key: string) => {
    setViewKey(key)
    setMode('type')
    scrollTop()
  }

  const progress = Math.round(((index + (mode === 'result' ? 1 : 0)) / total) * 100)

  return (
    <View className="min-h-screen bg-neutral-950">
      <CustomNavSpace />

      <View className="px-5 pb-4 pt-2">
        <Text className="block text-xs leading-4 text-lime-300/70">群聊观察室 · 趣味测评</Text>
        <Text className="mt-2 block text-2xl font-bold leading-8 text-white">你在群里，是哪种人？</Text>
        <Text className="mt-2 block text-sm leading-6 text-neutral-400">
          7 道题，8 种人格，用 token 结算你的社交电量。
        </Text>
      </View>

      <View className="mx-5">
        {mode === 'intro' ? (
          <View className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <Text className="block text-sm leading-6 text-neutral-300">
              有人一天说三句，有人一晚上发二十条。有人每条都看了，有人一个字没看。你是哪一种？
            </Text>
            <View className="mt-3 flex flex-row flex-wrap gap-2">
              {PERSONAS.map((persona) => (
                <View key={persona.key} className="rounded border border-white/10 bg-white/5 px-2 py-1">
                  <Text className="block text-xs leading-4 text-neutral-400">{persona.name}</Text>
                </View>
              ))}
            </View>
            <View className="mt-4 flex flex-row items-center gap-3">
              <View className="flex-1 rounded-xl bg-lime-300 px-4 py-3" onClick={start}>
                <Text className="block text-center text-base font-bold leading-6 text-neutral-950">开始测评</Text>
              </View>
            </View>
            <Text className="mt-3 block text-xs leading-4 text-neutral-500">7 道题 · 约 30 秒 · 结果只在本地计算</Text>
          </View>
        ) : null}

        {mode === 'quiz' ? (
          <View className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <View className="flex flex-row items-center">
              <Text className="block text-xs leading-4 text-neutral-500">群聊人格</Text>
              <View className="mx-2 h-1 flex-1 overflow-hidden rounded-full bg-white/10">
                <View className="h-1 rounded-full bg-gradient-to-r from-emerald-400 to-lime-300" style={{ width: `${progress}%` }} />
              </View>
              <Text className="block text-xs leading-4 text-lime-300">{`${index + 1}/${total}`}</Text>
            </View>

            <Text className="mt-4 block text-lg font-semibold leading-7 text-white">{question.title}</Text>

            <View className="mt-4">
              {question.options.map((option, optionIndex) => (
                <View
                  key={option.id}
                  className={
                    picked === option.id
                      ? 'mb-2 flex flex-row items-center rounded-xl border border-emerald-300 bg-emerald-400/15 px-3 py-3'
                      : 'mb-2 flex flex-row items-center rounded-xl border border-white/10 bg-white/5 px-3 py-3'
                  }
                  onClick={() => pick(option.id, option.v)}
                >
                  <View className="mr-3 flex h-6 w-6 items-center justify-center rounded bg-emerald-400/15">
                    <Text className="block text-xs font-semibold leading-4 text-emerald-300">{OPTION_KEYS[optionIndex]}</Text>
                  </View>
                  <Text className="block flex-1 text-sm leading-6 text-neutral-200">{option.label}</Text>
                </View>
              ))}
            </View>

            <View className="mt-2 flex flex-row items-center justify-between">
              <View
                className="px-1 py-2"
                onClick={() => {
                  if (index > 0 && picked === null) {
                    setIndex(index - 1)
                  }
                }}
              >
                <Text className="block text-xs leading-4 text-neutral-400">{index > 0 ? '上一题' : '选最像你的那个'}</Text>
              </View>
              <Text className="block text-xs leading-4 text-neutral-600">选完自动下一题</Text>
            </View>
          </View>
        ) : null}

        {mode === 'result' ? (
          <View className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <PersonaDetail persona={resultPersona} showAxes scores={scores} />
            <View className="mt-4 flex flex-row gap-2">
              <View className="flex-1 rounded-xl bg-lime-300 px-4 py-3" onClick={start}>
                <Text className="block text-center text-sm font-bold leading-5 text-neutral-950">再测一次</Text>
              </View>
              <View className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3" onClick={() => openType(resultPersona.key)}>
                <Text className="block text-center text-sm font-semibold leading-5 text-neutral-200">看完整图鉴</Text>
              </View>
            </View>
          </View>
        ) : null}

        {mode === 'type' ? (
          <View className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <PersonaDetail persona={typePersona} showAxes={false} scores={EMPTY_SCORES} />
            <View className="mt-4 flex flex-row gap-2">
              <View className="flex-1 rounded-xl bg-lime-300 px-4 py-3" onClick={start}>
                <Text className="block text-center text-sm font-bold leading-5 text-neutral-950">测测我是哪一种</Text>
              </View>
              <View className="flex-1 rounded-xl border border-white/10 bg-white/5 px-4 py-3" onClick={() => setMode('intro')}>
                <Text className="block text-center text-sm font-semibold leading-5 text-neutral-200">返回</Text>
              </View>
            </View>
          </View>
        ) : null}
      </View>

      <View className="mx-5 mt-6">
        <Text className="block text-xs leading-4 text-neutral-500">八种人格图鉴</Text>
        <View className="mt-3 grid grid-cols-2 gap-2">
          {PERSONAS.map((persona) => (
            <View
              key={persona.key}
              className={
                mode === 'type' && viewKey === persona.key
                  ? 'rounded-xl border border-emerald-300/60 bg-emerald-400/10 p-3'
                  : 'rounded-xl border border-white/10 bg-white/5 p-3'
              }
              onClick={() => openType(persona.key)}
            >
              <Text className="block text-sm font-bold leading-5 text-neutral-100">{persona.name}</Text>
              <Text className="mt-1 block text-xs leading-4 text-neutral-500">{persona.code}</Text>
            </View>
          ))}
        </View>
      </View>

      <View className="px-5 pb-10 pt-6">
        <Text className="block text-center text-xs leading-5 text-neutral-600">
          结果仅供娱乐。真正好的搭子，是那个愿意在你发完十七行之后，还认真回一句的人。
        </Text>
      </View>
    </View>
  )
}
