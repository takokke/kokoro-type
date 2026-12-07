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
 * 32問（各指標8問：前の文字側4問＋後ろの文字側4問）。
 * 出題順は指標が交互になるよう固定している。
 */
export const QUESTIONS: Question[] = [
  { id: 1, axis: "EI", agreePole: "E", tiebreaker: true, text: "初対面の人が多い集まりでも、気づけば自分から話しかけている。" },
  { id: 2, axis: "SN", agreePole: "S", text: "新しい家電を買ったら、まず説明書どおりに一通り試してみる。" },
  { id: 3, axis: "TF", agreePole: "T", tiebreaker: true, text: "友だちの相談には、共感よりも先に「どうすれば解決するか」を考えてしまう。" },
  { id: 4, axis: "JP", agreePole: "J", tiebreaker: true, text: "旅行に行くときは、だいたいの行程を事前に決めておきたい。" },
  { id: 5, axis: "EI", agreePole: "I", text: "予定のない休日は、誰にも会わずに過ごせるとほっとする。" },
  { id: 6, axis: "SN", agreePole: "N", tiebreaker: true, text: "ぼんやりしていると「もし〜だったら」という空想がどんどん広がる。" },
  { id: 7, axis: "TF", agreePole: "F", text: "映画やドラマで、登場人物の気持ちに入り込んで泣いてしまうことがよくある。" },
  { id: 8, axis: "JP", agreePole: "P", text: "締め切りが近づいてからのほうが、むしろ集中できる。" },
  { id: 9, axis: "EI", agreePole: "E", text: "考えごとは、誰かに話しているうちに整理されていくことが多い。" },
  { id: 10, axis: "SN", agreePole: "S", text: "話をするときは、たとえ話より具体的な数字や事実を挙げるほうが得意だ。" },
  { id: 11, axis: "TF", agreePole: "T", text: "多少気まずくなっても、間違っていることは指摘したほうがいいと思う。" },
  { id: 12, axis: "JP", agreePole: "J", text: "やることリストに線を引いて消していく瞬間が好きだ。" },
  { id: 13, axis: "EI", agreePole: "I", text: "大人数の飲み会のあとは、楽しくても家でぐったりしてしまう。" },
  { id: 14, axis: "SN", agreePole: "N", text: "本や映画は、ストーリーそのものより「何を伝えたいのか」が気になる。" },
  { id: 15, axis: "TF", agreePole: "F", text: "お店選びでは、評価の高さより一緒に行く人が喜びそうかを優先する。" },
  { id: 16, axis: "JP", agreePole: "P", text: "休日の予定は、当日の気分で決めるのがいちばん楽しい。" },
  { id: 17, axis: "EI", agreePole: "E", text: "グループの会話が途切れると、つい何か話題をふりたくなる。" },
  { id: 18, axis: "SN", agreePole: "S", text: "料理はレシピの分量をきちんと量って作るほうが安心する。" },
  { id: 19, axis: "TF", agreePole: "T", text: "何かを決めるときは、メリットとデメリットを並べて比べることが多い。" },
  { id: 20, axis: "JP", agreePole: "J", text: "待ち合わせには、少し早めに着いていないと落ち着かない。" },
  { id: 21, axis: "EI", agreePole: "I", text: "電話よりも、考えてから返せるメッセージのほうが気が楽だ。" },
  { id: 22, axis: "SN", agreePole: "N", text: "いつもと同じ道より、知らない道を通ってみたくなる。" },
  { id: 23, axis: "TF", agreePole: "F", text: "正しいことでも、相手が傷つきそうなら言い方をかなり工夫する。" },
  { id: 24, axis: "JP", agreePole: "P", text: "部屋の片づけは、「そろそろ限界」と感じてから一気にやるタイプだ。" },
  { id: 25, axis: "EI", agreePole: "E", text: "週末に誰とも会わないと、なんだか物足りなく感じる。" },
  { id: 26, axis: "SN", agreePole: "S", text: "新しいやり方より、実績のあるやり方を選ぶほうが多い。" },
  { id: 27, axis: "TF", agreePole: "T", text: "褒めるときも、どこがどう良かったのか理由をつけて伝えたい。" },
  { id: 28, axis: "JP", agreePole: "J", text: "買い物は、買うものを決めてからお店に行くことが多い。" },
  { id: 29, axis: "EI", agreePole: "I", text: "人の輪の中心にいるより、少し外側から眺めているほうが落ち着く。" },
  { id: 30, axis: "SN", agreePole: "N", text: "説明を聞くと、細かい手順より全体のイメージを先につかみたくなる。" },
  { id: 31, axis: "TF", agreePole: "F", text: "チームで何かを決めるとき、全員が納得しているかどうかがいちばん気になる。" },
  { id: 32, axis: "JP", agreePole: "P", text: "計画どおりに進むより、途中で予定が変わるほうがワクワクする。" },
];

export const LIKERT_OPTIONS = [
  { value: 2, label: "とてもそう思う" },
  { value: 1, label: "そう思う" },
  { value: 0, label: "どちらでもない" },
  { value: -1, label: "そう思わない" },
  { value: -2, label: "まったくそう思わない" },
] as const;

export type LikertValue = (typeof LIKERT_OPTIONS)[number]["value"];
