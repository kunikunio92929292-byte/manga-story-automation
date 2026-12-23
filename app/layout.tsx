import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Manga Studio | 漫画解説動画 制作管理",
  description: "漫画解説・考察YouTube動画の制作管理ツール",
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
