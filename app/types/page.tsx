import type { Metadata } from "next";
import { TypeCard } from "@/components/TypeCard";
import { GROUP_ORDER, GROUPS } from "@/data/groups";
import { TYPE_CODES, TYPES } from "@/data/types";
import { groupStyle } from "@/lib/site";

export const metadata: Metadata = {
  title: "16タイプ一覧",
  description: "分析家・外交官・番人・探検家の4グループ、16の性格タイプの特徴を一覧で紹介します。",
  alternates: { canonical: "/types" },
};

export default function TypesPage() {
  return (
    <div className="space-y-10">
      <header className="text-center">
        <h1 className="text-2xl font-bold sm:text-3xl">16タイプ一覧</h1>
        <p className="mt-2 text-sm text-ink-soft">気になるタイプをタップすると、詳しい説明が読めます。</p>
      </header>

      {GROUP_ORDER.map((id) => {
        const g = GROUPS[id];
        const codes = TYPE_CODES.filter((c) => TYPES[c].group === id);
        return (
          <section key={id} style={groupStyle(id)} aria-labelledby={`group-${id}`}>
            <div className="mb-3 flex items-baseline gap-2">
              <h2 id={`group-${id}`} className="text-lg font-bold text-(--g-deep)">
                {g.emoji} {g.name}
              </h2>
              <span className="text-xs text-ink-soft">{g.letters}</span>
            </div>
            <p className="mb-4 text-sm text-ink-soft">{g.description}</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {codes.map((c) => (
                <TypeCard key={c} code={c} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
