"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { QUESTIONS } from "@/data/questions";
import { clearProgress, useProgress } from "@/lib/storage";

const primary =
  "inline-flex w-full items-center justify-center rounded-full bg-accent-deep px-8 py-4 text-lg font-bold text-white shadow-md shadow-accent/40 transition hover:brightness-110 active:scale-[0.98] sm:w-auto";
const secondary =
  "inline-flex w-full items-center justify-center rounded-full border-2 border-line bg-white px-6 py-3 font-bold text-ink-soft transition hover:text-ink sm:w-auto";

/** トップの開始ボタン。途中の回答があれば「続きから」も出す */
export function StartButtons() {
  const progress = useProgress();
  const router = useRouter();
  const answered = progress?.answers.filter((v) => v !== null).length ?? 0;

  if (progress && answered > 0) {
    return (
      <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        <Link href="/quiz" className={primary}>
          続きから再開（{answered}/{QUESTIONS.length}問）
        </Link>
        <button
          type="button"
          className={secondary}
          onClick={() => {
            clearProgress();
            router.push("/quiz");
          }}
        >
          はじめからやり直す
        </button>
      </div>
    );
  }

  return (
    <Link href="/quiz" className={primary}>
      診断をはじめる
    </Link>
  );
}

/** 結果ページの「もう一度診断する」 */
export function RetryButton() {
  const router = useRouter();
  return (
    <button
      type="button"
      className={secondary}
      onClick={() => {
        clearProgress();
        router.push("/quiz");
      }}
    >
      もう一度診断する
    </button>
  );
}
