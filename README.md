# ココロタイプ診断

8問の質問で16タイプを判定する性格診断アプリ（Next.js App Router / TypeScript / Tailwind CSS v4）。
DBなし・すべてクライアント側で完結します。

**🌐 公開URL：https://kokoro-type.vercel.app**

`main` ブランチへの push で Vercel に自動デプロイされます。

## 開発

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # 採点ロジックのテスト（Vitest）
npm run build
```

## 構成

| パス | 内容 |
|---|---|
| `data/questions.ts` | 指標の定義・8問・5段階の選択肢（そう思う〜そう思わない） |
| `data/types.ts` | 16タイプの説明（名前・特徴・強み・弱み・仕事・相性） |
| `data/groups.ts` | 4グループの名前とテーマカラー |
| `lib/scoring.ts` | 採点ロジック（逆転項目・％計算・50%時の判定） |
| `lib/storage.ts` | localStorage（回答の途中経過・前回の結果） |
| `lib/og.tsx` | OGP画像の共通レイアウト（ビルド時に生成） |
| `proxy.ts` | `/result/[type]` の検証（小文字→大文字リダイレクト、不正なタイプは404） |

## 採点ルール

- 回答は +2〜−2 で採点（そう思う +2 / どちらかといえばそう思う +1 / どちらでもない 0 / どちらかといえばそう思わない −1 / そう思わない −2）。
- 各指標2問のうち1問は後ろの文字（I/N/F/P）側の逆転項目で、符号を反転して合計します。
- 合計（−4〜+4）を `(sum + 4) / 8` で前の文字側の％に変換します（13%刻み程度）。
- 合計がちょうど0（50%）のときは「決め手の質問の回答」→「後ろの文字」の順に決め、画面には「バランス型」と表示します。

## Vercel へのデプロイ

1. GitHub にリポジトリを作って push する
2. Vercel で「Add New → Project」からリポジトリをインポート（設定はデフォルトのままでOK）
3. 独自ドメインを使う場合は、環境変数 `NEXT_PUBLIC_SITE_URL`（例：`https://example.com`）を設定する。
   未設定なら Vercel の本番URL（`VERCEL_PROJECT_PRODUCTION_URL`）がOGP・シェアURLに使われます。

OGP画像のフォント（Zen Maru Gothic）はビルド時に Google Fonts から必要な文字だけ取得します。
