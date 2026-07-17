import Link from "next/link";
import { mainNav, aboutNav, treatmentNav } from "./nav";
import LogoMark from "../ui/Logo";

export default function Footer() {
  return (
    <footer className="bg-night text-canvas">
      {/* 메인 푸터 */}
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* 브랜드 */}
          <div>
            <Link
              href="/"
              className="flex items-center gap-2.5 text-canvas hover:text-primary transition-colors"
            >
              <LogoMark light className="w-8 h-8 shrink-0" />
              <span className="font-serif-ko text-2xl tracking-[0.1em]">서울교정치과</span>
            </Link>
            <p className="mt-4 text-dim text-sm leading-relaxed">
              정확한 진단, 편안한 교정,<br />
              한 분의 미소를 끝까지 책임집니다
            </p>
          </div>

          {/* 사이트맵 */}
          <div className="grid grid-cols-3 gap-6 sm:gap-8">
            <div>
              <p className="text-xs tracking-[0.2em] text-dim mb-4">MENU</p>
              <ul className="flex flex-col gap-2">
                <li>
                  <Link href="/" className="text-xs tracking-widest text-canvas/70 hover:text-primary transition-colors">
                    홈
                  </Link>
                </li>
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-xs tracking-widest text-canvas/70 hover:text-primary transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs tracking-[0.2em] text-dim mb-4">병원소개</p>
              <ul className="flex flex-col gap-2">
                {aboutNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-xs tracking-widest text-canvas/70 hover:text-primary transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs tracking-[0.2em] text-dim mb-4">진료안내</p>
              <ul className="flex flex-col gap-2">
                {treatmentNav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-xs tracking-widest text-canvas/70 hover:text-primary transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 연락처 */}
          <div>
            <p className="text-xs tracking-[0.2em] text-dim mb-4">CONTACT</p>
            <address className="not-italic flex flex-col gap-2 text-xs text-canvas/70 leading-relaxed">
              <a href="tel:02-0000-0000" className="tracking-widest hover:text-primary transition-colors">
                02-0000-0000
              </a>
              <p className="tracking-wide">서울특별시 ○○구 ○○로 000, 서울교정치과빌딩 3F</p>
              <div className="mt-2">
                <p className="tracking-wide">평일 10:00 – 19:00</p>
                <p className="tracking-wide">토요일 10:00 – 15:00</p>
                <p className="tracking-wide text-dim">일요일·공휴일 휴진</p>
              </div>
            </address>
          </div>
        </div>
      </div>

      {/* 하단 바 */}
      <div className="border-t border-canvas/10">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-dim tracking-wide">
            © 2026 Seoul Orthodontic Clinic. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-xs text-dim hover:text-canvas transition-colors tracking-wide">
              이용약관
            </Link>
            <Link href="#" className="text-xs text-dim hover:text-canvas transition-colors tracking-wide">
              개인정보처리방침
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
