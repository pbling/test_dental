"use client";

import { motion } from "framer-motion";
import SectionTitle from "../ui/SectionTitle";

const rooms = [
  {
    label: "상담실",
    desc: "편안한 분위기의 1:1 상담 공간",
    bg: "bg-sky",
    icon: (
      <>
        <path d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4H6.5A2.5 2.5 0 0 1 4 14.5v-8z" />
      </>
    ),
  },
  {
    label: "구강 스캔실",
    desc: "3D 스캔으로 치아 이동을 미리 시뮬레이션",
    bg: "bg-blush",
    icon: (
      <>
        <rect x="4" y="4" width="16" height="12" rx="2" />
        <path d="M9 20h6M12 16v4" />
      </>
    ),
  },
  {
    label: "진료실",
    desc: "정밀 장비를 갖춘 쾌적한 진료 공간",
    bg: "bg-sand",
    icon: (
      <>
        <path d="M8 5c-1.8 0-3 1.3-3 3v8c0 1.7 1.2 3 3 3h8c1.8 0 3-1.3 3-3V8c0-1.7-1.2-3-3-3H8z" />
        <path d="M5 10.5h14M5 14h14" />
      </>
    ),
  },
  {
    label: "엑스레이 촬영실",
    desc: "파노라마·세팔로 촬영 장비",
    bg: "bg-rule",
    icon: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="M12 4v16M4 12h16" />
      </>
    ),
  },
  {
    label: "대기실",
    desc: "여유롭게 기다릴 수 있는 대기 공간",
    bg: "bg-rule",
    icon: (
      <>
        <path d="M4 18v-5a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v5" />
        <path d="M4 18h16M6 14v-1a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1" />
      </>
    ),
  },
  {
    label: "재료 보관실",
    desc: "위생적으로 관리되는 교정 재료 보관 공간",
    bg: "bg-sand",
    icon: (
      <>
        <path d="M5 8h14l-1 11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 8z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </>
    ),
  },
  {
    label: "원장실",
    desc: "치료 계획을 함께 검토하는 공간",
    bg: "bg-sky",
    icon: (
      <>
        <path d="M9 4.5c0-1 .8-1.8 1.8-1.8h2.4c1 0 1.8.8 1.8 1.8V6c0 .8.6 1.5 1.4 1.5h1.1c1.1 0 2 .9 2 2v6c0 1.1-.9 2-2 2h-1.1c-.8 0-1.4.7-1.4 1.5v1.5c0 1-.8 1.8-1.8 1.8h-2.4c-1 0-1.8-.8-1.8-1.8V19c0-.8-.6-1.5-1.4-1.5H6.5c-1.1 0-2-.9-2-2v-6c0-1.1.9-2 2-2h1.1c.8 0 1.4-.7 1.4-1.5V4.5z" />
      </>
    ),
  },
  {
    label: "유지장치실",
    desc: "치료 후 유지장치 제작·관리",
    bg: "bg-blush",
    icon: (
      <>
        <path d="M5 8c0-2 1.5-3.5 3.5-3.5S12 6 12 8s1.5 3.5 3.5 3.5S19 10 19 8" />
        <path d="M5 16c0 2 1.5 3.5 3.5 3.5S12 18 12 16s1.5-3.5 3.5-3.5S19 14 19 16" />
      </>
    ),
  },
];

export default function HospitalGallery() {
  return (
    <section className="py-24 px-6 bg-canvas">
      <div className="max-w-6xl mx-auto">
        <SectionTitle en="OUR FACILITY" ko="진료 공간 안내" center />

        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-3">
          {rooms.map((room, i) => (
            <motion.div
              key={room.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: i * 0.06 }}
              className={`group relative aspect-[4/3] overflow-hidden rounded-2xl ${room.bg} flex flex-col items-center justify-center gap-3 p-4 text-center`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-8 h-8 text-ink/60 transition-transform duration-300 group-hover:scale-110"
              >
                {room.icon}
              </svg>
              <div>
                <p className="font-serif-ko text-ink text-sm font-bold">{room.label}</p>
                <p className="font-sans-ko text-ink/55 text-[11px] mt-1 leading-snug">
                  {room.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
