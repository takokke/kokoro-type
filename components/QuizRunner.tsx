"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { LIKERT_OPTIONS, QUESTIONS, type LikertValue } from "@/data/questions";
import { diagnose, encodePercents } from "@/lib/scoring";
import { clearProgress, emptyProgress, saveProgress, saveResult, useProgress } from "@/lib/storage";

const TOTAL = QUESTIONS.length;

/** 選択肢の丸の大きさ（両端ほど大きく） */
const DOT_SIZE: Record<LikertValue, string> = {
  2: "size-6",
  1: "size-5",
  0: "size-4",
  [-1]: "size-5",
  [-2]: "size-6",
};

export function QuizRunner() {
  const stored = useProgress();
  const router = useRouter();
  const [finishing, setFinishing] = useState(false);

  if (stored === undefined || finishing) {
    return (
      <p className="py-24 text-center text-ink-soft" role="status">
        {finishing ? "結果を計算しています…" : "読み込み中…"}
      </p>
    );
  }

  const progress = stored ?? emptyProgress();
  const { answers, index } = progress;
  const question = QUESTIONS[index];
  const current = answers[index];
  const answeredCount = answers.filter((v) => v !== null).length;

  const answer = (value: LikertValue) => {
    const next = answers.slice();
    next[index] = value;

    const firstUnanswered = next.findIndex((v) => v === null);
    if (firstUnanswered === -1) {
      const result = diagnose(next);
      const s = encodePercents(result.axes);
      saveResult({ type: result.type, percents: result.axes.map((a) => a.leftPercent) });
      setFinishing(true);
      clearProgress();
      router.push(`/result/${result.type}?s=${s}`);
      return;
    }
    // 基本は次の問題へ。最後の問題なのに未回答が残っていれば、そこへ戻る
    const nextIndex = index + 1 < TOTAL ? index + 1 : firstUnanswered;
    saveProgress({ answers: next, index: nextIndex });
  };

  const goTo = (i: number) => saveProgress({ answers, index: i });

  return (
    <div className="mx-auto max-w-xl">
      {/* 進捗 */}
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="font-bold">
            Q{index + 1}
            <span className="font-medium text-ink-soft"> / {TOTAL}</span>
          </span>
          <span className="text-ink-soft">回答済み {answeredCount}問</span>
        </div>
        <div
          className="h-3 overflow-hidden rounded-full bg-white shadow-inner"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={TOTAL}
          aria-valuenow={answeredCount}
          aria-label="回答の進捗"
        >
          <div
            className="h-full rounded-full bg-linear-to-r from-[#C9B8F0] via-[#B5E8D0] to-[#FFD3B0] transition-[width] duration-300"
            style={{ width: `${(answeredCount / TOTAL) * 100}%` }}
          />
        </div>
      </div>

      {/* 質問 */}
      <div key={index} className="animate-pop-in rounded-3xl bg-white p-5 shadow-sm sm:p-8">
        <h1 className="min-h-[4.5em] text-lg leading-relaxed font-bold sm:text-xl">{question.text}</h1>

        <fieldset className="mt-6">
          <legend className="sr-only">あてはまる度合いを選んでください</legend>
          <div className="flex flex-col gap-2.5">
            {LIKERT_OPTIONS.map((opt) => {
              const selected = current === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => answer(opt.value)}
                  className={`flex items-center gap-2.5 rounded-2xl border-2 px-3.5 py-3.5 text-left font-bold transition active:scale-[0.98] ${
                    selected
                      ? "border-accent-deep bg-[#fff0f3] text-accent-deep"
                      : "border-line bg-white hover:border-accent hover:bg-[#fff8fa]"
                  }`}
                >
                  <span className="flex w-6 justify-center" aria-hidden>
                    <span
                      className={`${DOT_SIZE[opt.value]} rounded-full border-2 ${
                        selected ? "border-accent-deep bg-accent-deep" : "border-accent"
                      }`}
                    />
                  </span>
                  {opt.label}
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      {/* ナビゲーション */}
      <div className="mt-6 flex items-center justify-between">
        {index > 0 ? (
          <button
            type="button"
            onClick={() => goTo(index - 1)}
            className="rounded-full px-4 py-2 font-bold text-ink-soft transition hover:bg-white hover:text-ink"
          >
            ← 前の質問
          </button>
        ) : (
          <Link href="/" className="rounded-full px-4 py-2 font-bold text-ink-soft transition hover:bg-white hover:text-ink">
            ← トップへ
          </Link>
        )}
        {current !== null && index + 1 < TOTAL && (
          <button
            type="button"
            onClick={() => goTo(index + 1)}
            className="rounded-full px-4 py-2 font-bold text-ink-soft transition hover:bg-white hover:text-ink"
          >
            次の質問 →
          </button>
        )}
      </div>
    </div>
  );
}
