import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://password-generator-tool.vercel.app";

export const metadata: Metadata = {
  title: "パスワード生成ツール - 安全なパスワードを自動生成",
  description:
    "無料のパスワード生成ツール。大文字・小文字・数字・記号を組み合わせた安全なパスワードを自動生成。パスワード強度チェック機能付き。エントロピー表示対応。",
  keywords: [
    "パスワード 生成",
    "パスワード 自動生成",
    "パスワード生成ツール",
    "パスワード作成",
    "安全なパスワード",
    "パスワード強度チェック",
    "ランダムパスワード",
  ],
  authors: [{ name: "パスワード生成ツール" }],
  openGraph: {
    title: "パスワード生成ツール - 安全なパスワードを自動生成",
    description:
      "無料のパスワード生成ツール。強度チェック付きで安全なパスワードをワンクリックで自動生成。",
    url: siteUrl,
    siteName: "パスワード生成ツール",
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "パスワード生成ツール - 安全なパスワードを自動生成",
    description:
      "無料のパスワード生成ツール。強度チェック付きで安全なパスワードをワンクリックで自動生成。",
  },
  alternates: {
    canonical: siteUrl,
  },
  verification: {
    google: "uRTAz7j8N8jDW5BzJaGn-wzrFY5C7KNStVLMKlGzo_4",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "パスワード生成ツール",
              description:
                "安全なパスワードを自動生成する無料ツール。強度チェック・エントロピー表示機能付き。",
              url: siteUrl,
              applicationCategory: "UtilityApplication",
              operatingSystem: "All",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "JPY",
              },
              inLanguage: "ja",
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
