import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ResultScores, ScoresSkeleton } from "@/components/ResultScores";
import { ShareButtons } from "@/components/ShareButtons";
import { RetryButton } from "@/components/StartButtons";
import { GROUPS } from "@/data/groups";
import { isTypeCode, TYPE_CODES, TYPES } from "@/data/types";
import { groupStyle, SITE_NAME, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return TYPE_CODES.map((type) => ({ type }));
}

export async function generateMetadata({ params }: PageProps<"/result/[type]">): Promise<Metadata> {
  const { type } = await params;
  if (!isTypeCode(type)) return {};
  const t = TYPES[type];
  const title = `${type}「${t.name}」`;
  const description = `${t.catchphrase} ${t.summary}`;
  return {
    title,
    description,
    alternates: { canonical: `/result/${type}` },
    openGraph: {
      title: `${title}｜${SITE_NAME}`,
      description,
      url: `/result/${type}`,
      siteName: SITE_NAME,
      locale: "ja_JP",
      type: "article",
    },
  };
}

function Section({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl bg-white p-6 shadow-sm">
      <h2 className="flex items-center gap-2 text-lg font-bold">
        <span aria-hidden>{icon}</span>
        {title}
      </h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 leading-relaxed">
          <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-(--g-deep)" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function ResultPage({ params }: PageProps<"/result/[type]">) {
  const { type } = await params;
  if (!isTypeCode(type)) notFound();

  const t = TYPES[type];
  const group = GROUPS[t.group];
  const shareUrl = `${SITE_URL}/result/${type}`;
  const shareText = `私の性格タイプは【${type}｜${t.name}】でした！\n「${t.catchphrase}」\n#${SITE_NAME}`;

  return (
    <div style={groupStyle(t.group)} className="space-y-6">
      {/* ヒーロー */}
      <section className="rounded-3xl bg-(--g-soft) px-6 py-10 text-center">
        <p className="text-sm font-bold text-(--g-deep)">
          {group.emoji} {group.name}グループ
        </p>
        <p className="mt-4 text-6xl" aria-hidden>
          {t.emoji}
        </p>
        <h1 className="mt-4">
          <span className="block text-4xl font-bold tracking-[0.2em] text-(--g-deep)">{type}</span>
          <span className="mt-1 block text-2xl font-bold">{t.name}</span>
        </h1>
        <p className="mt-4 inline-block rounded-full bg-white px-4 py-2 text-sm font-bold">「{t.catchphrase}」</p>
        <p className="mx-auto mt-6 max-w-lg text-left leading-relaxed">{t.summary}</p>
      </section>

      <Section title="あなたの傾向" icon="📊">
        <Suspense fallback={<ScoresSkeleton />}>
          <ResultScores type={type} />
        </Suspense>
      </Section>

      <Section title="性格の特徴・あるある" icon="💭">
        <BulletList items={t.traits} />
      </Section>

      <div className="grid gap-6 sm:grid-cols-2">
        <Section title="強み" icon="✨">
          <BulletList items={t.strengths} />
        </Section>
        <Section title="弱み・気をつけたいこと" icon="🌧️">
          <BulletList items={t.weaknesses} />
        </Section>
      </div>

      <Section title="向いている仕事" icon="💼">
        <ul className="flex flex-wrap gap-2">
          {t.careers.map((c) => (
            <li key={c} className="rounded-full bg-(--g-soft) px-3 py-1.5 text-sm font-bold text-(--g-deep)">
              {c}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="相性の良いタイプ" icon="🤝">
        <ul className="grid gap-3 sm:grid-cols-2">
          {t.goodMatches.map((m) => {
            const mt = TYPES[m.code];
            return (
              <li key={m.code}>
                <Link
                  href={`/result/${m.code}`}
                  style={groupStyle(mt.group)}
                  className="flex h-full gap-3 rounded-2xl border-2 border-(--g-main) bg-(--g-soft) p-4 transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span className="text-3xl" aria-hidden>
                    {mt.emoji}
                  </span>
                  <span>
                    <span className="block text-xs font-bold tracking-widest text-(--g-deep)">{m.code}</span>
                    <span className="block font-bold">{mt.name}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink-soft">{m.reason}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <section className="space-y-4 rounded-3xl bg-(--g-soft) p-6 text-center">
        <p className="font-bold">結果をシェアしよう</p>
        <ShareButtons url={shareUrl} text={shareText} />
        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:justify-center">
          <RetryButton />
          <Link
            href="/types"
            className="inline-flex items-center justify-center rounded-full px-6 py-3 font-bold text-ink-soft transition hover:bg-white hover:text-ink"
          >
            16タイプ一覧を見る
          </Link>
        </div>
      </section>
    </div>
  );
}
