import { AXES, QUESTIONS, type Axis, type LikertValue, type Pole, type Question } from "@/data/questions";
import type { TypeCode } from "@/data/types";

/** QUESTIONS と同じ順番の回答配列。未回答は null */
export type Answers = (LikertValue | null)[];

export interface AxisScore {
  axis: Axis;
  /** -16〜+16。プラスなら前の文字（E/S/T/J）寄り */
  sum: number;
  /** 前の文字側の割合（0〜100の整数） */
  leftPercent: number;
  winner: Pole;
  /** 合計がちょうど0（50%）だったか */
  tie: boolean;
}

export interface DiagnosisResult {
  type: TypeCode;
  axes: AxisScore[];
}

const MAX_PER_QUESTION = 2;

function oppositeOf(axis: Axis, pole: Pole): Pole {
  const info = AXES.find((a) => a.id === axis)!;
  return info.left.pole === pole ? info.right.pole : info.left.pole;
}

/** 回答が指している側の文字（「どちらでもない」なら null） */
function favoredPole(q: Question, value: LikertValue): Pole | null {
  if (value === 0) return null;
  return value > 0 ? q.agreePole : oppositeOf(q.axis, q.agreePole);
}

/**
 * 50%ちょうどのときの判定
 * 1. 「とても〜」(±2) の強い回答がどちらに多いか
 * 2. それも同数なら、指標ごとの決め手の質問の回答
 * 3. それも「どちらでもない」なら後ろの文字（I/N/F/P）
 */
function breakTie(axis: Axis, items: { q: Question; v: LikertValue }[]): Pole {
  const info = AXES.find((a) => a.id === axis)!;
  let strongLeft = 0;
  let strongRight = 0;
  for (const { q, v } of items) {
    if (Math.abs(v) !== MAX_PER_QUESTION) continue;
    if (favoredPole(q, v) === info.left.pole) strongLeft++;
    else strongRight++;
  }
  if (strongLeft !== strongRight) return strongLeft > strongRight ? info.left.pole : info.right.pole;

  const decider = items.find(({ q }) => q.tiebreaker);
  if (decider) {
    const pole = favoredPole(decider.q, decider.v);
    if (pole) return pole;
  }
  return info.right.pole;
}

export function scoreAxis(axis: Axis, answers: Answers, questions: Question[] = QUESTIONS): AxisScore {
  const info = AXES.find((a) => a.id === axis)!;
  const items: { q: Question; v: LikertValue }[] = [];
  questions.forEach((q, i) => {
    const v = answers[i];
    if (q.axis === axis && v !== null && v !== undefined) items.push({ q, v });
  });

  // 逆転項目（後ろの文字側の質問）は符号を反転して足す
  const sum = items.reduce((acc, { q, v }) => acc + (q.agreePole === info.left.pole ? v : -v), 0);
  const max = items.length * MAX_PER_QUESTION;
  const leftPercent = max === 0 ? 50 : Math.round(((sum + max) / (2 * max)) * 100);
  const tie = sum === 0;
  const winner = tie ? breakTie(axis, items) : sum > 0 ? info.left.pole : info.right.pole;

  return { axis, sum, leftPercent, winner, tie };
}

export function diagnose(answers: Answers, questions: Question[] = QUESTIONS): DiagnosisResult {
  const axes = AXES.map((a) => scoreAxis(a.id, answers, questions));
  const type = axes.map((a) => a.winner).join("") as TypeCode;
  return { type, axes };
}

/** URLクエリ用：前の文字側の％を "38-72-55-61" の形にする */
export function encodePercents(axes: AxisScore[]): string {
  return axes.map((a) => a.leftPercent).join("-");
}

/** URLクエリから％を復元。type と矛盾する値は捨てる */
export function decodePercents(value: string | null | undefined, type: TypeCode): number[] | null {
  if (!value) return null;
  const parts = value.split("-").map((s) => Number(s));
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 100)) return null;
  const consistent = AXES.every((axis, i) => {
    const p = parts[i];
    if (p === 50) return true;
    return (p > 50 ? axis.left.pole : axis.right.pole) === type[i];
  });
  return consistent ? parts : null;
}
