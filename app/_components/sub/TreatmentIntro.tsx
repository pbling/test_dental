"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

interface TreatmentIntroProps {
  title: string;
  description: string;
  icon: ReactNode;
  tint: string;
  points: string[];
}

export default function TreatmentIntro({
  title,
  description,
  icon,
  tint,
  points,
}: TreatmentIntroProps) {
  return (
    <section className="py-20 md:py-32 px-6 bg-canvas">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          className="max-w-2xl"
        >
          <h1 className="font-serif-ko text-ink text-3xl md:text-4xl font-light tracking-tight leading-snug">
            {title}
          </h1>
          <p className="mt-5 text-dim text-sm md:text-base leading-relaxed">
            {description}
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            className={`relative aspect-[4/3] overflow-hidden rounded-2xl ${tint} flex items-center justify-center`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-[36%] h-[36%] text-ink/50"
            >
              {icon}
            </svg>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
          >
            <ul className="flex flex-col gap-5">
              {points.map((point, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="font-serif text-primary text-xs tracking-[0.2em] mt-1 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-sans-ko text-ink text-sm md:text-base leading-relaxed">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
