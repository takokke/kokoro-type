import type { Metadata, Viewport } from "next";
import { Zen_Maru_Gothic } from "next/font/google";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const zenMaru = Zen_Maru_Gothic({
  variable: "--font-zen-maru",
  weight: ["500", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME}｜8問でわかる16タイプ性格診断`,
    template: `%s｜${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    siteName: SITE_NAME,
    locale: "ja_JP",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#fffaf5",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className={`${zenMaru.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <header className="sticky top-0 z-10 border-b border-line bg-cream/90 backdrop-blur">
          <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4">
            <Link href="/" className="font-bold tracking-wide">
              <span aria-hidden>🌈 </span>
              {SITE_NAME}
            </Link>
            <nav>
              <Link
                href="/types"
                className="rounded-full px-3 py-1.5 text-sm text-ink-soft transition hover:bg-white hover:text-ink"
              >
                16タイプ一覧
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8 sm:py-12">{children}</main>
        <footer className="border-t border-line px-4 py-6 text-center text-xs leading-relaxed text-ink-soft">
          <p>この診断はエンターテインメントを目的としたオリジナルの性格診断です。</p>
          <p className="mt-1">© 2026 {SITE_NAME}</p>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
