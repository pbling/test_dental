"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import SectionTitle from "../ui/SectionTitle";
import { categories } from "../../_data/categories";
import { iconByKey, bgByKey } from "../../_data/categoryIcons";

const treatments = categories.map((cat) => ({
  label: cat.label,
  en: cat.en,
  href: cat.href,
  desc: cat.description,
  bg: bgByKey[cat.key],
  icon: iconByKey[cat.key],
}));

export default function TreatmentCards() {
  return (
    <section className="py-24 px-6 bg-canvas">
      <div className="max-w-6xl mx-auto">
        <SectionTitle en="TREATMENTS" ko="진료분야" center />

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-5">
          {treatments.map((item, i) => (
            <motion.div
              key={item.href}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: i * 0.1 }}
            >
              <Link
                href={item.href}
                className={`group relative flex items-center gap-4 overflow-hidden rounded-[28px] border border-ink/5 ${item.bg} aspect-[2/1] p-7 shadow-[0_1px_2px_rgba(20,35,57,0.04)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_20px_40px_-12px_rgba(20,35,57,0.18)] hover:border-primary/20`}
              >
                {/* 배경 장식 — 블러 원 + 워터마크 인덱스 */}
                <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-canvas/40 blur-2xl transition-transform duration-700 group-hover:scale-125" />
                <span className="absolute -top-2 left-5 font-serif text-ink/[0.06] text-[5rem] leading-none select-none">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div className="relative flex-1 min-w-0">
                  <p className="font-serif text-ink/45 text-[10px] tracking-[0.25em] mb-2">
                    {item.en}
                  </p>
                  <h3 className="font-serif-ko text-ink text-lg md:text-xl font-bold leading-snug">
                    {item.label}
                  </h3>
                  <p className="font-sans-ko text-ink/55 text-xs mt-1.5 leading-relaxed">
                    {item.desc}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-ink/45 group-hover:text-primary transition-colors duration-300">
                    <span className="text-[10px] tracking-widest">자세히</span>
                    <span className="flex items-center justify-center w-6 h-6 rounded-full border border-current">
                      <svg
                        width="10"
                        height="8"
                        viewBox="0 0 14 10"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        className="translate-x-0 group-hover:translate-x-0.5 transition-transform duration-300"
                      >
                        <line x1="0" y1="5" x2="12" y2="5" />
                        <polyline points="8,1 12,5 8,9" />
                      </svg>
                    </span>
                  </div>
                </div>

                <div className="relative w-[34%] shrink-0 aspect-square rounded-full bg-canvas shadow-[0_8px_24px_-8px_rgba(20,35,57,0.15)] ring-1 ring-ink/5 flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:shadow-[0_12px_28px_-8px_rgba(37,99,235,0.3)]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-[52%] h-[52%] text-ink/60 transition-colors duration-500 group-hover:text-primary"
                  >
                    {item.icon}
                  </svg>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
