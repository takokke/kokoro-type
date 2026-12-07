import { NextResponse, type NextRequest } from "next/server";
import { isTypeCode } from "@/data/types";

export const config = {
  matcher: "/result/:type",
};

/**
 * 結果ページはストリーミングされるため、ページ内の notFound() ではステータスが200のままになる。
 * 送信前にここでタイプを検証し、小文字は大文字のURLへ、存在しないタイプは404にする。
 */
export function proxy(request: NextRequest) {
  const type = request.nextUrl.pathname.split("/")[2] ?? "";
  if (isTypeCode(type)) return;

  const upper = type.toUpperCase();
  if (isTypeCode(upper)) {
    const url = request.nextUrl.clone();
    url.pathname = `/result/${upper}`;
    return NextResponse.redirect(url, 308);
  }

  // どのルートにも一致しないパスへ書き換えて、静的な not-found ページを404で返す
  return NextResponse.rewrite(new URL("/__not-found", request.url));
}
