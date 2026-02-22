import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ask Unnie ✨ - K-뷰티 정보 플랫폼",
  description: "언니처럼 솔직하게, 전문가처럼 정확하게. 수천 가지 K-뷰티 제품 중 당신에게 맞는 것을 찾아보세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
