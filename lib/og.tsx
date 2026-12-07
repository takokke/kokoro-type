import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import { SITE_NAME } from "./site";

export const OG_SIZE = { width: 1200, height: 630 };

/**
 * Google Fonts から、使う文字だけを含む Zen Maru Gothic（TTF）を取得する。
 * 画像はビルド時に生成されるので、実行時のリクエストは発生しない。
 */
async function loadFont(text: string): Promise<ArrayBuffer | null> {
  "use cache";
  cacheLife("max");
  try {
    const url = `https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@700&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url)).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    if (!src) return null;
    const res = await fetch(src[1]);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

interface OgContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  caption: string;
  colors: { soft: string; main: string; deep: string };
}

export async function renderOgImage({ eyebrow, title, subtitle, caption, colors }: OgContent) {
  const text = [eyebrow, title, subtitle, caption, SITE_NAME].join("");
  const font = await loadFont(text);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: `linear-gradient(135deg, ${colors.soft} 0%, ${colors.main} 100%)`,
          fontFamily: font ? "Zen Maru Gothic" : undefined,
          color: "#3d3950",
        }}
      >
        {/* 背景の丸 */}
        <div style={{ position: "absolute", top: -120, right: -80, width: 360, height: 360, borderRadius: 9999, background: "rgba(255,255,255,0.45)" }} />
        <div style={{ position: "absolute", bottom: -140, left: -100, width: 420, height: 420, borderRadius: 9999, background: "rgba(255,255,255,0.35)" }} />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            width: 1040,
            height: 500,
            justifyContent: "center",
            borderRadius: 48,
            background: "rgba(255,255,255,0.85)",
            boxShadow: "0 12px 40px rgba(61,57,80,0.12)",
          }}
        >
          <div style={{ fontSize: 32, color: colors.deep, padding: "8px 28px", borderRadius: 9999, background: colors.soft }}>
            {eyebrow}
          </div>
          <div style={{ marginTop: 20, fontSize: 132, letterSpacing: 16, color: colors.deep, lineHeight: 1 }}>{title}</div>
          <div style={{ marginTop: 20, fontSize: 60 }}>{subtitle}</div>
          <div style={{ marginTop: 20, fontSize: 32, color: "#6e6a80" }}>{caption}</div>
        </div>

        <div style={{ position: "absolute", bottom: 26, right: 48, fontSize: 28, color: colors.deep }}>{SITE_NAME}</div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: font ? [{ name: "Zen Maru Gothic", data: font, weight: 700, style: "normal" }] : undefined,
    },
  );
}
