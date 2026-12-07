import { GROUPS } from "@/data/groups";
import { isTypeCode, TYPE_CODES, TYPES } from "@/data/types";
import { OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "性格タイプの診断結果";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return TYPE_CODES.map((type) => ({ type }));
}

export default async function Image({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  const code = isTypeCode(type) ? type : "INFP";
  const t = TYPES[code];
  const g = GROUPS[t.group];
  return renderOgImage({
    eyebrow: `${g.name}グループ`,
    title: code,
    subtitle: t.name,
    caption: `「${t.catchphrase}」`,
    colors: g.colors,
  });
}
