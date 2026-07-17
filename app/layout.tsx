import type { Metadata } from "next";
import { Cormorant_Garamond, Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";
import "./globals.css";
import Header from "./_components/layout/Header";
import Footer from "./_components/layout/Footer";
import EventBanner from "./_components/home/EventBanner";
import PopupBanner from "./_components/layout/PopupBanner";
import SideIconBar from "./_components/layout/SideIconBar";
import { popups } from "./_data/popup";
import { sideIcons } from "./_data/sideIcons";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const notoSerifKr = Noto_Serif_KR({
  variable: "--font-noto-serif-kr",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
});

const notoSansKr = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "서울교정치과 | 정밀 진단과 1:1 맞춤 교정",
  description:
    "서울교정치과는 성장기 아동부터 성인까지, 원장이 처음 상담부터 치료 종료까지 직접 진료하는 교정 전문 치과입니다.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${cormorant.variable} ${notoSerifKr.variable} ${notoSansKr.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans-ko">
        <PopupBanner popups={popups} />
        <div className="fixed top-0 inset-x-0 z-50">
          <EventBanner />
          <Header />
        </div>
        <SideIconBar items={sideIcons} />
        <main className="flex-1 pt-[6.5rem]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
