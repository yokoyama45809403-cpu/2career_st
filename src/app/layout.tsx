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

export const metadata: Metadata = {
  title: "店選びで失敗したくない🍜キャストへ | しごと探しの🍜🌀さん",
  description:
    "メンエス業界特化のスカウト・サポート。未経験・移籍・出稼ぎ相談OK。LINEで無料相談どうぞ。",
  openGraph: {
    title: "店選びで失敗したくない🍜キャストへ",
    description: "メンエス業界特化のスカウト・サポート。LINEで無料相談どうぞ。",
    type: "website",
    locale: "ja_JP",
    siteName: "しごと探しの🍜🌀さん",
    images: [{ url: "/avatar.png", width: 400, height: 400 }],
  },
  twitter: {
    card: "summary",
    title: "店選びで失敗したくない🍜キャストへ",
    description: "メンエス業界特化のスカウト・サポート",
    images: ["/avatar.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
