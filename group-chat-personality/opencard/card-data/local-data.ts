import type { CardData } from './types'

/**
 * 随包内容：7 道题 + 8 种人格。
 * 计分在卡内完成，无需业务服务端（card-routing.serviceDomain = none）。
 * 题库与计分规则需与落地页 src/data/quiz.ts 保持一致。
 */
export const localCardData: CardData = {
  contractVersion: '1.0.0',
  displayMode: 'quiz',
  views: {
    initial: {
      title: '你在群里，是哪种人？',
      subtitle: '7 道题，8 种群聊人格，用 token 结算你的社交电量。',
      highlight: '开始测评',
    },
  },
  quiz: {
    title: '你在群里，是哪种人？',
    subtitle: '7 道题，8 种人格',
    questions: [
      {
        id: 'q1',
        title: '早上醒来，群里有 213 条未读',
        options: [
          { id: 'a', label: '从第一条开始爬楼，一条不落', v: [0, 1, 1] },
          { id: 'b', label: '直接滑到底，看最后三句就懂了', v: [1, -1, -1] },
          { id: 'c', label: '小红点留着，晚上再说', v: [-1, 0, -1] },
        ],
      },
      {
        id: 'q2',
        title: '群里有人发了一条很丧的话',
        options: [
          { id: 'a', label: '第一个「抱抱」「怎么了」', v: [1, -1, 1] },
          { id: 'b', label: '打了三行，全删了，最后没发', v: [-1, 1, 1] },
          { id: 'c', label: '回了个「？」', v: [-1, 1, -1] },
        ],
      },
      {
        id: 'q3',
        title: '群里两个人吵起来了',
        options: [
          { id: 'a', label: '全程围观，一句不说', v: [-1, -1, 1] },
          { id: 'b', label: '忍不住下场，逐条给他反驳', v: [1, 1, -1] },
          { id: 'c', label: '发一句「别吵了」，然后静音', v: [1, 0, -1] },
        ],
      },
      {
        id: 'q4',
        title: '领导在群里发通知，收到请回复',
        options: [
          { id: 'a', label: '秒回「收到」，然后继续摸鱼', v: [1, -1, -1] },
          { id: 'b', label: '认真读完，发现问题，私聊去问', v: [-1, 1, 1] },
          { id: 'c', label: '等别人先回，自己复制一个', v: [0, -1, 0] },
        ],
      },
      {
        id: 'q5',
        title: '凌晨两点你还醒着',
        options: [
          { id: 'a', label: '往群里扔一句没头没尾的话', v: [1, 1, 1] },
          { id: 'b', label: '翻聊天记录，翻到三个月前', v: [-1, 0, 1] },
          { id: 'c', label: '早睡了，这个点群里从没见过你', v: [0, 0, -1] },
        ],
      },
      {
        id: 'q6',
        title: '有人发了一个你不认同的观点',
        options: [
          { id: 'a', label: '直接开杠，逐字逐句', v: [1, 1, -1] },
          { id: 'b', label: '划过去了，不评论', v: [-1, 0, -1] },
          { id: 'c', label: '回「哈哈哈哈」，然后截图发小群', v: [1, -1, 1] },
        ],
      },
      {
        id: 'q7',
        title: '这个群已经三个月没说话了',
        options: [
          { id: 'a', label: '你早就退了', v: [-1, -1, -1] },
          { id: 'b', label: '还在，偶尔点进去看看有没有人', v: [-1, 0, 1] },
          { id: 'c', label: '你发了一条，把群救活了', v: [1, 1, 1] },
        ],
      },
    ],
  },
  personas: [
    { key: 'qrd', name: '命缩力', code: '电量 12% · 待机中', tag: '在线，但已经死了。不想死，但也没那么想活。', token: 12 },
    { key: 'qrn', name: '白日梦哥布林', code: '脑内拍片 · 全年无休', tag: '群里一句话不说，脑内已经演完一部剧。', token: 58 },
    { key: 'qod', name: '淡人', code: '情绪 12% · 稳定输出', tag: '好的。收到。嗯。', token: 74 },
    { key: 'qon', name: '发疯文学', code: '夜间档 · 峰值 03:47', tag: '白天是哑巴，凌晨三点是作家。', token: 40 },
    { key: 'frd', name: '人机评论入侵', code: '响应 0.8 秒 · 全自动', tag: '收到。收到。收到收到收到。', token: 20 },
    { key: 'frn', name: '预制发言', code: '模板 96% · 库存充足', tag: '每句话都准备好了，包括哈哈哈哈。', token: 45 },
    { key: 'fod', name: 'ETC 抬杠机', code: '见车就嘀 · 从不刹车', tag: '不抬杠，但我忍不住。', token: 66 },
    { key: 'fon', name: '舒嫩甩鞭', code: '已确诊 · 相当舒骚', tag: '相当舒骚了。', token: 8 },
  ],
  meta: {
    source: 'local',
  },
}
