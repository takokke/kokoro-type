import type { CSSProperties } from "react";
import { GROUPS, type GroupId } from "@/data/groups";

export const SITE_NAME = "ココロタイプ診断";
export const SITE_DESCRIPTION =
  "32の質問に答えるだけで、あなたの性格を16タイプから診断。強み・弱み・向いている仕事・相性の良いタイプまでわかる無料の性格診断です。";

function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();

/** グループのテーマカラーを CSS 変数として渡す */
export function groupStyle(group: GroupId): CSSProperties {
  const c = GROUPS[group].colors;
  return { "--g-soft": c.soft, "--g-main": c.main, "--g-deep": c.deep } as CSSProperties;
}
