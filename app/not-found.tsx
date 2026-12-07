import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <p className="text-5xl" aria-hidden>
        🫧
      </p>
      <h1 className="mt-4 text-xl font-bold">ページが見つかりませんでした</h1>
      <p className="mt-2 text-sm text-ink-soft">URLが正しいか、もう一度ご確認ください。</p>
      <div className="mt-6 flex justify-center gap-3">
        <Link href="/" className="rounded-full bg-accent-deep px-6 py-3 font-bold text-white">
          トップへ
        </Link>
        <Link href="/types" className="rounded-full border-2 border-line bg-white px-6 py-3 font-bold text-ink-soft">
          16タイプ一覧
        </Link>
      </div>
    </div>
  );
}
