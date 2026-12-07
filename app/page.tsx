import { StartButtons } from "@/components/StartButtons";
import { GROUP_ORDER, GROUPS } from "@/data/groups";
import { AXES, QUESTIONS } from "@/data/questions";
import { LineShareButton } from "@/components/ShareButtons";
import { groupStyle, SITE_NAME, SITE_URL } from "@/lib/site";

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="text-center">
        <p className="text-sm font-bold tracking-widest text-accent-deep">8問・約1分</p>
        <h1 className="mt-3 text-3xl leading-snug font-bold sm:text-4xl">
          あなたのココロは
          <br />
          どのタイプ？
        </h1>
        <p className="mx-auto mt-4 max-w-md leading-relaxed text-ink-soft">
          日常のちょっとした場面についての質問に、直感で答えるだけ。
          16タイプの中から、あなたらしさを見つけましょう。
        </p>
        <div className="mt-8">
          <StartButtons />
        </div>
      </section>

      <section className="rounded-3xl bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold">4つの指標で診断します</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {AXES.map((a) => (
            <li key={a.id} className="rounded-2xl bg-cream p-4">
              <p className="text-xs text-ink-soft">{a.title}</p>
              <p className="mt-1 font-bold">
                {a.left.label}（{a.left.pole}） / {a.right.label}（{a.right.pole}）
              </p>
              <p className="mt-1 text-sm text-ink-soft">
                {a.left.hint}か、{a.right.hint}か
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="text-center text-lg font-bold">4つのグループ</h2>
        <ul className="mt-4 grid grid-cols-2 gap-3">
          {GROUP_ORDER.map((id) => {
            const g = GROUPS[id];
            return (
              <li key={id} style={groupStyle(id)} className="rounded-3xl bg-(--g-soft) p-4">
                <p className="text-2xl" aria-hidden>
                  {g.emoji}
                </p>
                <p className="mt-1 font-bold text-(--g-deep)">{g.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-soft">{g.description}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="rounded-3xl bg-white p-6 text-sm leading-relaxed text-ink-soft shadow-sm">
        <h2 className="text-base font-bold text-ink">診断のコツ</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>「こうありたい」ではなく、ふだんの自分に近いほうを選んでください。</li>
          <li>迷ったら直感で。「わからない」はなるべく少なめがおすすめです。</li>
          <li>全{QUESTIONS.length}問。途中でページを閉じても、続きから再開できます。</li>
        </ul>
      </section>

      <section className="rounded-3xl bg-[#eefaf2] p-6 text-center">
        <h2 className="font-bold">友だちにも教えよう</h2>
        <p className="mt-1 text-sm text-ink-soft">見せ合うと、意外な一面が見つかるかも。</p>
        <div className="mx-auto mt-4 flex max-w-xs">
          <LineShareButton
            url={`${SITE_URL}/`}
            text={`${QUESTIONS.length}問・約1分でわかる性格診断「${SITE_NAME}」。あなたは16タイプのどれ？`}
            label="LINEで友だちに教える"
          />
        </div>
      </section>
    </div>
  );
}
