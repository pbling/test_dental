"use client";

import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import type { Swiper as SwiperClass } from "swiper/types";
import { motion, AnimatePresence } from "framer-motion";
import { iconByKey } from "@/app/_data/categoryIcons";
import "swiper/css";
import "swiper/css/effect-fade";

const slides = [
  {
    sub: "SEOUL ORTHODONTIC CLINIC",
    title: "자신 있는 미소를\n만드는 교정",
    desc: "정밀 진단부터 유지관리까지, 원장이 처음부터 끝까지 함께합니다",
    tint: "bg-sky",
    icon: "malocclusion",
  },
  {
    sub: "CLEAR ALIGNER",
    title: "티 나지 않게,\n편안하게 교정하다",
    desc: "3D 스캔 시뮬레이션으로 미리 확인하는 투명교정",
    tint: "bg-blush",
    icon: "clear",
  },
  {
    sub: "ONE DOCTOR, ONE PATIENT",
    title: "상담부터 마무리까지\n원장 직접 진료",
    desc: "대진 없이 처음 상담한 원장이 치료 끝까지 함께합니다",
    tint: "bg-sand",
    icon: "adult",
  },
  {
    sub: "GROWTH ORTHODONTICS",
    title: "성장기,\n턱교정의 골든타임",
    desc: "골격 성장이 남아있을 때 균형을 함께 잡아드립니다",
    tint: "bg-rule",
    icon: "growth",
  },
];

export default function HeroSlider() {
  const swiperRef = useRef<SwiperClass | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progressWidth, setProgressWidth] = useState(0);

  return (
    <section className="relative h-[480px] sm:h-[560px] md:h-[620px] overflow-hidden bg-sand">
      {/* Swiper — 배경 틴트 */}
      <Swiper
        onSwiper={(s) => { swiperRef.current = s; }}
        modules={[Autoplay, EffectFade]}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        speed={1000}
        onSlideChange={(s) => {
          setActiveIndex(s.realIndex);
          setProgressWidth(0);
        }}
        onAutoplayTimeLeft={(_s, _t, pct) => {
          // pct: 1→0 (time remaining ratio). We want 0→1 for fill.
          setProgressWidth((1 - pct) * 100);
        }}
        className="absolute inset-0 w-full h-full"
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            <div className={`relative w-full h-full ${slide.tint} overflow-hidden`}>
              <div className="absolute -top-24 -right-24 w-[60vw] h-[60vw] max-w-[560px] max-h-[560px] rounded-full bg-canvas/40 blur-3xl" />
              <div className="absolute -bottom-32 -left-16 w-[45vw] h-[45vw] max-w-[420px] max-h-[420px] rounded-full bg-primary/10 blur-3xl" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* 콘텐츠 — 좌: 텍스트 / 우: 아이콘 그래픽 */}
      <div className="absolute inset-0 z-10">
        <div className="max-w-[1440px] mx-auto h-full px-6 md:px-12 flex items-center justify-between gap-8 pointer-events-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="text-left max-w-xl"
              style={{ transformOrigin: "center" }}
            >
              <p className="font-serif text-primary text-xs tracking-[0.4em] mb-5">
                {slides[activeIndex].sub}
              </p>
              <h1 className="font-serif-ko text-ink font-bold leading-tight tracking-tight whitespace-pre-line"
                style={{ fontSize: "clamp(1.5rem, 5vw, 3.75rem)" }}
              >
                {slides[activeIndex].title}
              </h1>
              <div className="w-10 h-px bg-primary my-6" />
              <p className="font-sans-ko text-ink/70 text-sm md:text-base leading-relaxed">
                {slides[activeIndex].desc}
              </p>
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="hidden md:flex shrink-0 items-center justify-center w-64 h-64 lg:w-80 lg:h-80 rounded-full bg-canvas/60 backdrop-blur-sm border border-ink/10"
              style={{ transformOrigin: "center" }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.6" className="w-32 h-32 lg:w-44 lg:h-44 text-primary">
                {iconByKey[slides[activeIndex].icon]}
              </svg>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* 좌하단 슬라이드 컨트롤 */}
      <div className="absolute left-6 md:left-12 bottom-6 md:bottom-8 z-20 flex items-center gap-3">
        <span className="font-serif text-ink text-lg leading-none">
          {String(activeIndex + 1).padStart(2, "0")}
        </span>
        <button
          onClick={() => swiperRef.current?.slidePrev()}
          aria-label="이전 슬라이드"
          className="w-8 h-8 rounded-full border border-ink/20 bg-canvas/60 backdrop-blur-sm flex items-center justify-center text-ink hover:border-primary hover:text-primary transition-colors duration-300"
        >
          <svg width="14" height="14" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1">
            <polyline points="12,2 5,9 12,16" />
          </svg>
        </button>
        <span className="w-px h-3 bg-ink/30" />
        <button
          onClick={() => swiperRef.current?.slideNext()}
          aria-label="다음 슬라이드"
          className="w-8 h-8 rounded-full border border-ink/20 bg-canvas/60 backdrop-blur-sm flex items-center justify-center text-ink hover:border-primary hover:text-primary transition-colors duration-300"
        >
          <svg width="14" height="14" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1">
            <polyline points="6,2 13,9 6,16" />
          </svg>
        </button>
        <span className="font-serif text-ink/40 text-sm leading-none">
          {String(slides.length).padStart(2, "0")}
        </span>
      </div>

      {/* 하단 프로그레스바 */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-ink/10 z-20">
        <div
          className="h-full bg-primary"
          style={{ width: `${progressWidth}%`, transition: "width 100ms linear" }}
        />
      </div>
    </section>
  );
}
