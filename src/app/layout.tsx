import type { Metadata, Viewport } from "next";
import "./globals.css";
import { photos } from "@/lib/site";

const title = "海岸通り美容室｜御浜町の通いやすい地域密着美容室";
const description =
  "三重県南牟婁郡御浜町下市木にある海岸通り美容室の提案用サンプルサイト。お手入れ簡単カット、着付け、成人式相談、駐車場、バリアフリー対応を分かりやすく掲載します。";

export const metadata: Metadata = {
  metadataBase: new URL("https://kaigandori-hair-demo-site.pages.dev"),
  title,
  description,
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: `${title}（提案用サンプル）`,
    description: `${description} ※海岸通り美容室様向け提案用サンプルサイトです。`,
    type: "website",
    locale: "ja_JP",
    images: [
      {
        url: photos.hero,
        width: 1200,
        height: 630,
        alt: "海の近くにある美容室外観のAI生成イメージ",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title}（提案用サンプル）`,
    description,
    images: [photos.hero],
  },
};

export const viewport: Viewport = {
  themeColor: "#F6F1E8",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
