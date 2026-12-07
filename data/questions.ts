export type Axis = "EI" | "SN" | "TF" | "JP";
export type Pole = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";

export interface AxisInfo {
  id: Axis;
  /** 前の文字（％の基準になる側） */
  left: { pole: Pole; label: string; hint: string };
  /** 後ろの文字 */
  right: { pole: Pole; label: string; hint: string };
  title: string;
}

export const AXES: AxisInfo[] = [
  {
    id: "EI",
    title: "エネルギーの向き",
    left: { pole: "E", label: "外向", hint: "人と過ごして充電する" },
    right: { pole: "I", label: "内向", hint: "ひとりの時間で充電する" },
  },
  {
    id: "SN",
    title: "ものの見かた",
    left: { pole: "S", label: "現実", hint: "具体的な事実を重視" },
    right: { pole: "N", label: "直感", hint: "可能性やアイデアを重視" },
  },
  {
    id: "TF",
    title: "決めかた",
    left: { pole: "T", label: "思考", hint: "筋道と公平さで決める" },
    right: { pole: "F", label: "感情", hint: "気持ちと調和で決める" },
  },
  {
    id: "JP",
    title: "過ごしかた",
    left: { pole: "J", label: "計画", hint: "決めてから動きたい" },
    right: { pole: "P", label: "柔軟", hint: "動きながら決めたい" },
  },
];

export interface Question {
  id: number;
  axis: Axis;
  text: string;
  /** 「そう思う」と答えたときに加点される側。後ろの文字側の質問が逆転項目になる */
  agreePole: Pole;
  /** 50%ちょうどになったときの決め手に使う質問（各指標1問） */
  tiebreaker?: true;
}

/**
 * 8問（各指標2問：前の文字側1問＋後ろの文字側1問）。
 * 後ろの文字側の質問が逆転項目。出題順は指標が交互になるよう固定している。
 */
export const QUESTIONS: Question[] = [
  { id: 1, axis: "EI", agreePole: "E", tiebreaker: true, text: "初対面の人が多い集まりでも、気づけば自分から話しかけている。" },
  { id: 2, axis: "SN", agreePole: "S", text: "新しい家電を買ったら、まず説明書どおりに一通り試してみる。" },
  { id: 3, axis: "TF", agreePole: "F", text: "正しいことでも、相手が傷つきそうなら言い方をかなり工夫する。" },
  { id: 4, axis: "JP", agreePole: "P", text: "休日の予定は、当日の気分で決めるのがいちばん楽しい。" },
  { id: 5, axis: "EI", agreePole: "I", text: "大人数の飲み会のあとは、楽しくても家でぐったりしてしまう。" },
  { id: 6, axis: "SN", agreePole: "N", tiebreaker: true, text: "ぼんやりしていると「もし〜だったら」という空想がどんどん広がる。" },
  { id: 7, axis: "TF", agreePole: "T", tiebreaker: true, text: "友だちの相談には、共感よりも先に「どうすれば解決するか」を考えてしまう。" },
  { id: 8, axis: "JP", agreePole: "J", tiebreaker: true, text: "旅行に行くときは、だいたいの行程を事前に決めておきたい。" },
];

export const LIKERT_OPTIONS = [
  { value: 2, label: "そう思う" },
  { value: 1, label: "どちらかといえばそう思う" },
  { value: 0, label: "どちらでもない" },
  { value: -1, label: "どちらかといえばそう思わない" },
  { value: -2, label: "そう思わない" },
] as const;

export type LikertValue = (typeof LIKERT_OPTIONS)[number]["value"];
