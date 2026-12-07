import Link from "next/link";
import { TYPES, type TypeCode } from "@/data/types";
import { groupStyle } from "@/lib/site";

export function TypeCard({ code }: { code: TypeCode }) {
  const t = TYPES[code];
  return (
    <Link
      href={`/result/${code}`}
      style={groupStyle(t.group)}
      className="group flex flex-col rounded-3xl border-2 border-(--g-main) bg-(--g-soft) p-4 transition hover:-translate-y-0.5 hover:shadow-md"
    >
      <span className="text-3xl" aria-hidden>
        {t.emoji}
      </span>
      <span className="mt-2 text-xs font-bold tracking-widest text-(--g-deep)">{code}</span>
      <span className="font-bold">{t.name}</span>
      <span className="mt-1 text-xs leading-relaxed text-ink-soft">{t.catchphrase}</span>
    </Link>
  );
}
