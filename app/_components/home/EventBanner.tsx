"use client";

export default function EventBanner() {
  return (
    <div className="relative w-full h-10 bg-sand border-b border-rule flex items-center justify-center overflow-hidden">
      {/* 배경 광택 효과 */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/10 to-transparent pointer-events-none" />

      <p className="shimmer-text font-sans-ko font-medium text-[10px] sm:text-sm tracking-[0.05em] sm:tracking-[0.2em] select-none whitespace-nowrap px-4 truncate max-w-full">
서울교정치과 홈페이지 오픈 기념&nbsp;&nbsp;·&nbsp;&nbsp;교정 첫 상담·구강 검사 무료 진행 중
      </p>
    </div>
  );
}
