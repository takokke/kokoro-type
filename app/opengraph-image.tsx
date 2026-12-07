import { OG_SIZE, renderOgImage } from "@/lib/og";
import { SITE_NAME } from "@/lib/site";

export const alt = SITE_NAME;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return renderOgImage({
    eyebrow: "32問・約5分",
    title: "16 TYPES",
    subtitle: "あなたのココロはどのタイプ？",
    caption: "強み・弱み・向いている仕事・相性までわかる性格診断",
    colors: { soft: "#FFF4F6", main: "#F9CDD7", deep: "#C95C78" },
  });
}
