# 海岸通り美容室 提案用サンプルサイト

海岸通り美容室様へホームページ制作を提案するための、Next.js製サンプルサイトです。

目的はポートフォリオ提示ではなく、オーナー様が見たときに「これ、うちのホームページやん」と感じられる実店舗寄せの提案サイトにすることです。

## 制作意図

- 御浜町の地域密着型美容室として、子どもから高齢の方まで通いやすい印象をファーストビューで伝える
- 「お手入れ簡単カット」「生活に合わせたスタイル提案」「丁寧なカウンセリング」を前面に出す
- 成人式、前撮り、後撮り、着付け、ヘアメイクの相談導線を独立させる
- 高齢者にも優しいバリアフリー対応、広い駐車場、車で来店しやすい点を明確に掲載する
- Instagramの投稿内容を転載せず、DM相談と雰囲気確認の導線として自然に使う
- 検索結果で公式サイトと誤認されないよう `noindex, nofollow` を設定する

## 確認できた情報

- 店舗名：海岸通り美容室
- 所在地：三重県南牟婁郡御浜町下市木4649-26
- 電話番号：05979-2-0477
- 補助電話：0120-204-774
- 営業時間：8:30〜18:00
- 定休日：毎週月曜、第2・第3火曜
- Instagram：[@kaigan_hair](https://www.instagram.com/kaigan_hair/)
- 海の近くの美容室であること
- バリアフリー対応で、お子様からお年寄りまで気軽に来られる店舗コンセプト
- 丁寧なカウンセリング
- 成人式の前撮り、着付け、ヘアメイク対応
- 駐車場あり、広い駐車場あり
- メニュー文脈：カット、カラー、縮毛矯正、ヘッドスパ、マツエク、着付け、成人式前撮り、ヘナ、ハイライト

参考URL:

- https://kaigandori1987.amebaownd.com/
- https://kiicard.jp/kameiten/562/
- https://furimo-app.com/store/ZJSz6igLFHf6nKkoBN1A
- https://ameblo.jp/mayumi-22020429/entry-12704100782.html

## 未確認情報

- 現在の正確な料金表
- 予約受付方法の正式ルール
- 成人式プランの最新料金と受付条件
- スタッフ名、人数、指名可否
- 支払い方法
- 駐車可能台数
- Googleビジネスプロフィールの公式管理状況
- 店舗公式写真の使用許可
- Instagram投稿画像のサイト転載許可

## 差し替え推奨箇所

- 店舗外観、店内、成人式、施術風景の公式写真
- 正式な料金表
- 最新の営業時間、臨時休業、受付終了時間
- 成人式、着付け、前撮りの正式案内文
- スタッフ紹介
- 予約方法の正式導線
- Googleマップ埋め込み位置の最終確認

## 画像方針

Instagram画像、公式サイト画像、第三者サイト画像は使用していません。

公開情報から読み取れる「海の近く」「淡いブルー」「地域密着」「バリアフリー」「成人式・着付け」「ヘナ・ハイライト」の雰囲気をもとに、オリジナルAI画像を生成して使用しています。

### 使用画像一覧

| ファイル名 | alt属性 | 使用箇所 |
| --- | --- | --- |
| `public/images/kaigan-hero-salon.png` | 海の近くにあるバリアフリー対応美容室の外観イメージ | ファーストビュー |
| `public/images/kaigan-salon-interior.png` | 淡いブルーとベージュを基調にした美容室店内イメージ | 地域密着紹介 |
| `public/images/kaigan-kitsuke-seijinshiki.png` | 成人式の着付けとヘアメイク相談をイメージした美容室写真 | 成人式・着付け |
| `public/images/kaigan-hair-menu-tools.png` | ヘナカラーやハイライトなど美容室メニューの道具イメージ | Instagram紹介 |

### AI生成画像プロンプト

#### `kaigan-hero-salon.png`

Photorealistic website hero image of a small coastal-town Japanese hair salon near the sea, with soft daylight, pale blue and beige interior accents, wide accessible entrance, low step-free doorway, and visible parking space outside. No real business name, no readable signage, no logos, no text, no watermark.

#### `kaigan-salon-interior.png`

Photorealistic horizontal website image, cozy Japanese hair salon interior, pale blue and beige palette, warm wood mirrors, shampoo area, accessible open walkway, tidy haircut tools, soft daylight, local coastal town feeling. No people, no text, no logo, no watermark.

#### `kaigan-kitsuke-seijinshiki.png`

Photorealistic horizontal website image for a Japanese hair salon adult ceremony service: elegant furisode kimono on a mannequin or hanger, hair ornaments, makeup brushes, and a salon styling chair prepared for coming-of-age day hair and dressing. Pale blue, white, beige, natural wood. Warm daylight, refined but local and friendly. No people, no text, no logos, no watermark.

#### `kaigan-hair-menu-tools.png`

Photorealistic horizontal website image for a Japanese hair salon menu section: close-up salon workstation with haircut scissors, combs, hair color swatches, natural henna bowl, highlight foil, and head spa shampoo items arranged neatly on a warm wood counter. Pale blue and beige accents, soft coastal daylight. No people, no readable labels, no text, no logo, no watermark.

## 使用技術

- Next.js
- TypeScript
- Tailwind CSS
- App Router
- Static Export
- Lucide React

SSR、API Routes、Server Actions、Cloudflare Workers、Pages Functions、`next-on-pages` は使用していません。

## ローカル起動

```bash
npm install
npm run dev
```

## 品質確認

```bash
npm run typecheck
npm run build
```

`npm run build` 実行後、静的ファイルは `out/` に生成されます。

## Cloudflare Pages設定

| 項目 | 設定値 |
| --- | --- |
| Framework preset | Next.js (Static HTML Export) |
| Build command | `npm run build` |
| Output directory | `out` |
| Root directory | `/` |
| Node.js version | 20.9以上 |

環境変数、Pages Functions、Cloudflare Workers、`nodejs_compat` は不要です。

`wrangler.toml`:

```toml
name = "kaigandori-hair-demo-site"
compatibility_date = "2026-06-08"
pages_build_output_dir = "./out"
```

## 注意事項

- このサイトは海岸通り美容室様向け提案用サンプルサイトです
- 正式公開前に、店舗オーナー様へ掲載内容、画像、料金、予約導線の確認が必要です
- 現時点では公式画像を使用していないため、正式受注後は店舗写真へ差し替えることを推奨します
- 提案用のため `noindex, nofollow` を設定しています
