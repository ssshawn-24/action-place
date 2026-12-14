/**
 * 题库与八种人格定义（落地页侧）。
 * 与兴趣卡 opencard/card-data/local-data.ts 的题目和分值保持一致。
 */

export type AxisVector = [number, number, number];

export interface QuizOption {
  id: string;
  label: string;
  v: AxisVector;
}

export interface QuizQuestion {
  id: string;
  title: string;
  options: QuizOption[];
}

export interface Persona {
  key: string;
  name: string;
  code: string;
  src: string;
  nick: string;
  tag: string;
  stats: [string, string][];
  portrait: string[];
  skill: string;
  pain: string;
  token: number;
  quote: string;
  quoteSub: string;
  best: [string, string];
  worst: [string, string];
}

export const QUESTIONS: QuizQuestion[] = [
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
];

export const PERSONAS: Persona[] = [
  {
    key: 'qrd',
    name: '命缩力',
    code: '电量 12% · 待机中',
    src: '梗源：打工人「活着微死」状态',
    nick: '已读不回',
    tag: '在线，但已经死了。不想死，但也没那么想活。',
    stats: [
      ['本周已读', '2,417 条'],
      ['本周发言', '3 条'],
      ['平均回复', '6 小时'],
    ],
    portrait: [
      '头像亮着，绿点从早挂到晚。今天群里 137 条消息，你一句没说。',
      '有人 @ 你。你盯着那条消息看了两分钟，最后回了个「嗯」。',
      '你不是不在意，你是真的没有力气把想说的话打出来。',
    ],
    skill: '能在每天 500 条消息的群里完全隐身，还不会被人觉得你失联。',
    pain: '被连续 @ 三次。第三次你会直接退群，而且不解释。',
    token: 12,
    quote: '我看完了。我没说话。',
    quoteSub: '发送时间 · 从未',
    best: ['舒嫩甩鞭', '你负责在，他负责说。他一个人就能把群撑起来，你只需要在年终总结时出现一次。'],
    worst: ['ETC 抬杠机', '他每句话都在等你回应，而你连「嗯」都懒得打。'],
  },
  {
    key: 'qrn',
    name: '白日梦哥布林',
    code: '脑内拍片 · 全年无休',
    src: '梗源：Goblin mode 自嘲文化',
    nick: '草稿箱 47 条',
    tag: '群里一句话不说，脑内已经演完一部剧。',
    stats: [
      ['群内发言占比', '0.7%'],
      ['脑内发言', '47 条/天'],
      ['草稿箱', '47 条'],
    ],
    portrait: [
      '你在这个群待了两年，发言总数不超过 40 条。',
      '但每条你都看了。而且你在心里接了一整套话：反驳、补充、还有一个特别好笑的梗。',
      '那些话一次都没发出来。你只是想了想，然后觉得算了。',
    ],
    skill: '能完整复述群里上周那场争论，包括谁跟谁不对付。',
    pain: '被当众点名「你怎么看」。你会瞬间失语，然后打一行字删掉，再打一行又删掉。',
    token: 58,
    quote: '我有一整套反驳，但我没发。',
    quoteSub: '草稿箱 · 47 条',
    best: ['淡人', '两个不需要互相回应的人，一天说三句话也不尴尬。'],
    worst: ['预制发言', '他每句话都在等你接，而你只想在旁边看着。'],
  },
  {
    key: 'qod',
    name: '淡人',
    code: '情绪 12% · 稳定输出',
    src: '梗源：淡人 / 浓人人格分类',
    nick: '好的收到',
    tag: '好的。收到。嗯。',
    stats: [
      ['平均字数', '1.8 字'],
      ['情绪波动', '±3%'],
      ['「都行」使用率', '62%'],
    ],
    portrait: [
      '你在群里的发言长度，中位数是两个字。',
      '群里吵架你不站队，群里发红包你抢了不说话，群里有人结婚你发「恭喜」。',
      '不是冷漠。你只是真的觉得，都行。',
    ],
    skill: '情绪永远不会失控。你是这个群的地板线。',
    pain: '被追问「你到底什么态度」。',
    token: 74,
    quote: '都行。',
    quoteSub: '平均回复时长 · 4 小时',
    best: ['白日梦哥布林', '他不说话，你不追问，你们共享同一片安静。'],
    worst: ['舒嫩甩鞭', '他一次发二十条，你要花一整天读完，而且还得回。'],
  },
  {
    key: 'qon',
    name: '发疯文学',
    code: '夜间档 · 峰值 03:47',
    src: '梗源：发疯文学',
    nick: '凌晨三点作家',
    tag: '白天是哑巴，凌晨三点是作家。',
    stats: [
      ['夜间发言', '82%'],
      ['最长单条', '486 字'],
      ['次日删除率', '61%'],
    ],
    portrait: [
      '你一天不说话。凌晨三点突然连发 17 条。',
      '内容从工作骂到前任，从房租骂到宇宙，最后一句是「算了，睡了」。',
      '第二天早上你翻记录，脚趾抠出一套三居室。',
    ],
    skill: '一条消息能让整个群活过来，也能让整个群安静。',
    pain: '有人截图。尤其是截到第二天。',
    token: 40,
    quote: '算了，睡了。',
    quoteSub: '发送时间 · 03:47',
    best: ['ETC 抬杠机', '你发十七行，他逐条回。你们能聊到天亮，而且都不过瘾。'],
    worst: ['人机评论入侵', '你写了一千字，他回「收到」。这比没人回还伤。'],
  },
  {
    key: 'frd',
    name: '人机评论入侵',
    code: '响应 0.8 秒 · 全自动',
    src: '梗源：评论区被机器人式刷屏',
    nick: '「1」',
    tag: '收到。收到。收到收到收到。',
    stats: [
      ['平均响应', '0.8 秒'],
      ['「收到」', '213 次/周'],
      ['消息阅读率', '4%'],
    ],
    portrait: [
      '你在群里的全部发言，能被三个词概括：收到、1、好。',
      '领导发通知你第一个「收到」，有人问问题你第一个「1」。',
      '你从没读过那些通知。你只是手快。',
    ],
    skill: '响应速度全群第一，平均 0.8 秒。',
    pain: '有人追问「那你具体说说」。你会当场卡住。',
    token: 20,
    quote: '收到',
    quoteSub: '今日已发送 · 213 次',
    best: ['预制发言', '他负责内容，你负责刷屏，配合得严丝合缝。'],
    worst: ['发疯文学', '他深夜发长文找你共鸣，你回了个「收到」。'],
  },
  {
    key: 'frn',
    name: '预制发言',
    code: '模板 96% · 库存充足',
    src: '梗源：预制朋友圈（预制 + 名词）',
    nick: '哈哈哈哈太对了',
    tag: '每句话都准备好了，包括哈哈哈哈。',
    stats: [
      ['模板库存', '96 条'],
      ['复用率', '88%'],
      ['真实回复', '2 条/月'],
    ],
    portrait: [
      '你有一整套库存：大笑、震惊、共情、恭喜、加油。',
      '每个场合你都能立刻调用合适的那个，快得像条件反射。',
      '但你从来不记得自己昨天在群里说过什么。',
    ],
    skill: '能让任何人觉得被回应了，而且不用动一点脑。',
    pain: '遇到真事。有人真的难过的时候，你不知道该发哪一个。',
    token: 45,
    quote: '哈哈哈哈太对了',
    quoteSub: '模板库 · 还剩 34 条',
    best: ['人机评论入侵', '他铺场，你收尾，两个人就能撑起一个群的气氛。'],
    worst: ['白日梦哥布林', '你在热闹，他在旁边看着，全程一言不发，你会怀疑自己是不是很吵。'],
  },
  {
    key: 'fod',
    name: 'ETC 抬杠机',
    code: '见车就嘀 · 从不刹车',
    src: '梗源：ETC 歌手，见车就嘀',
    nick: '不是，我觉得吧',
    tag: '不抬杠，但我忍不住。',
    stats: [
      ['纠正他人', '17 次/周'],
      ['被静音', '2 次/周'],
      ['事后后悔率', '100%'],
    ],
    portrait: [
      '群里说「今天好热」，你会回「不热啊，昨天更热」。',
      '你不是讨厌谁，你只是能精确看见每句话里那个可以被反驳的点。',
      '抬完之后你会后悔。但下次还是会。',
    ],
    skill: '你是这个群唯一的纠错机制，虽然没人想要。',
    pain: '被人说「你能不能别杠」。',
    token: 66,
    quote: '不是，我觉得吧——',
    quoteSub: '今日已被静音 · 2 次',
    best: ['发疯文学', '他需要有人认真读完他的长文，你需要有人陪你抬到底。'],
    worst: ['命缩力', '你抬了十句，他一句没回。你会开始怀疑自己在跟空气说话。'],
  },
  {
    key: 'fon',
    name: '舒嫩甩鞭',
    code: '已确诊 · 相当舒骚',
    src: '梗源：2026 激情农杯抽象热梗',
    nick: '相当舒骚',
    tag: '相当舒骚了。',
    stats: [
      ['日均发言', '46 条'],
      ['表情包占比', '52%'],
      ['群活跃贡献', '71%'],
    ],
    portrait: [
      '群里任何风吹草动，你都是第一个跳出来的。',
      '一个表情包你能回三个，一句话你能接成一整段。',
      '你是这个群的发动机，也是这个群的社死源头。',
    ],
    skill: '只要你在，这个群永远不会冷场。',
    pain: '没人回你。你会开始怀疑自己是不是发多了，然后删掉那条消息。',
    token: 8,
    quote: '相当舒骚了',
    quoteSub: '今晚已发送 · 46 条',
    best: ['命缩力', '你负责说，他负责在。你们刚好互补，谁也不用改。'],
    worst: ['淡人', '你发二十条，他回「嗯」。你会当场碎掉。'],
  },
];

export const AXES: { label: string; low: string; high: string }[] = [
  { label: '输出频率', low: '潜水', high: '刷屏' },
  { label: '内容原创度', low: '套话', high: '即兴' },
  { label: '情绪浓度', low: '淡', high: '浓' },
];

export interface Scores {
  out: number;
  cre: number;
  den: number;
}

export function scoreToKey(scores: Scores): string {
  return (
    (scores.out > 0 ? 'f' : 'q') +
    (scores.cre > 0 ? 'o' : 'r') +
    (scores.den > 0 ? 'n' : 'd')
  );
}

export function scoreToPercents(scores: Scores): [number, number, number] {
  const ranges: [number, number][] = [
    [-7, 6],
    [-6, 7],
    [-7, 7],
  ];
  const values = [scores.out, scores.cre, scores.den];
  return ranges.map(([lo, hi], i) => {
    const ratio = (values[i] - lo) / (hi - lo);
    return Math.round(Math.max(0, Math.min(1, ratio)) * 100);
  }) as [number, number, number];
}
