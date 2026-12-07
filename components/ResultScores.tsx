"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AXES, type AxisInfo } from "@/data/questions";
import type { TypeCode } from "@/data/types";
import { decodePercents } from "@/lib/scoring";
import { useLastResult } from "@/lib/storage";

function AxisBar({ axis, leftPercent, winnerLetter }: { axis: AxisInfo; leftPercent: number; winnerLetter: string }) {
  const rightPercent = 100 - leftPercent;
  const leftWins = winnerLetter === axis.left.pole;
  const balanced = leftPercent === 50;

  return (
    <li>
      <div className="mb-1.5 flex items-center justify-between text-xs text-ink-soft">
        <span>{axis.title}</span>
        {balanced && (
          <span className="rounded-full bg-(--g-soft) px-2 py-0.5 font-bold text-(--g-deep)">バランス型</span>
        )}
      </div>
      <div className="flex items-end justify-between text-sm">
        <span className={leftWins ? "font-bold text-(--g-deep)" : "text-ink-soft"}>
          {axis.left.label}（{axis.left.pole}） <span className="text-base">{leftPercent}%</span>
        </span>
        <span className={!leftWins ? "font-bold text-(--g-deep)" : "text-ink-soft"}>
          <span className="text-base">{rightPercent}%</span> {axis.right.label}（{axis.right.pole}）
        </span>
      </div>
      <div
        className="mt-1.5 flex h-3.5 overflow-hidden rounded-full bg-line"
        role="img"
        aria-label={`${axis.left.label} ${leftPercent}%、${axis.right.label} ${rightPercent}%`}
      >
        <div
          className={`h-full ${leftWins ? "bg-(--g-deep)/70" : "bg-(--g-main)"}`}
          style={{ width: `${leftPercent}%` }}
        />
        <div className={`h-full flex-1 ${!leftWins ? "bg-(--g-deep)/70" : "bg-(--g-main)"}`} />
      </div>
    </li>
  );
}

/** 4指標の％バー。URLの ?s= → 前回の結果（同じタイプのとき）の順に参照する */
export function ResultScores({ type }: { type: TypeCode }) {
  const searchParams = useSearchParams();
  const last = useLastResult();

  const fromQuery = decodePercents(searchParams.get("s"), type);
  const fromStorage = last && last.type === type ? decodePercents(last.percents.join("-"), type) : null;
  const percents = fromQuery ?? fromStorage;

  if (!percents) {
    if (last === undefined) return <ScoresSkeleton />;
    return (
      <div className="text-center text-sm leading-relaxed text-ink-soft">
        <p>診断を受けると、4つの指標それぞれの傾向が表示されます。</p>
        <Link href="/quiz" className="mt-2 inline-block font-bold text-(--g-deep) underline underline-offset-4">
          自分のタイプを診断してみる →
        </Link>
      </div>
    );
  }

  return (
    <ul className="space-y-5">
      {AXES.map((axis, i) => (
        <AxisBar key={axis.id} axis={axis} leftPercent={percents[i]} winnerLetter={type[i]} />
      ))}
    </ul>
  );
}

export function ScoresSkeleton() {
  return (
    <ul className="space-y-5" aria-hidden>
      {AXES.map((a) => (
        <li key={a.id} className="h-12 animate-pulse rounded-xl bg-line/60" />
      ))}
    </ul>
  );
}
