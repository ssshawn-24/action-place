/**
 * CardData 类型定义（SSOT）。
 * 如果后续接入服务端，本文件的类型需同步到对应服务域的 card-data.types.ts。
 */

/** 选项三轴分值：[输出 out, 原创 cre, 浓度 den]，取值 -1 / 0 / 1 */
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

export interface PersonaSummary {
  key: string;
  name: string;
  code: string;
  tag: string;
  token: number;
}

export interface InitialViewPayload {
  title: string;
  subtitle: string;
  highlight: string;
}

/** 模板示例 views；保留 initial 供模板解析器识别为有效 CardData */
export interface CardDataViews {
  initial: InitialViewPayload;
}

export interface CardData {
  contractVersion: string;
  displayMode: string;
  views: CardDataViews;
  quiz: {
    title: string;
    subtitle: string;
    questions: QuizQuestion[];
  };
  personas: PersonaSummary[];
  meta?: {
    source?: string;
  };
}

/** 平台 dy_card/data 外层响应壳（固定） */
export interface DyCardApiResponse {
  success: boolean;
  data: string;
}
