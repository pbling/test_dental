"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import SectionTitle from "../ui/SectionTitle";
import { equipmentCategories, type EquipmentCategory } from "../../_data/equipment";

const icons: Record<EquipmentCategory["icon"], ReactNode> = {
  scan: (
    <>
      <rect x="4" y="4" width="16" height="12" rx="2" />
      <path d="M9 20h6M12 16v4" />
    </>
  ),
  aligner: (
    <>
      <path d="M8 5c-1.8 0-3 1.3-3 3v8c0 1.7 1.2 3 3 3h8c1.8 0 3-1.3 3-3V8c0-1.7-1.2-3-3-3H8z" />
      <path d="M5 10.5h14M5 14h14" />
    </>
  ),
  sterilize: (
    <>
      <path d="M5 8h14l-1 11a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 8z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </>
  ),
};

export default function EquipmentSection() {
  return (
    <section className="py-20 md:py-32 px-6 bg-sand/40">
      <div className="max-w-6xl mx-auto">
        <SectionTitle en="OUR EQUIPMENT" ko="정밀 진단을 위한 첨단 장비" center />

        <div className="mt-16 flex flex-col gap-16">
          {equipmentCategories.map((category, ci) => (
            <div key={category.key}>
              <div className="flex items-center gap-3 mb-6">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-6 h-6 text-primary"
                >
                  {icons[category.icon]}
                </svg>
                <h3 className="font-serif-ko text-ink text-xl font-bold">
                  {category.label}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {category.items.map((item, i) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.6,
                      ease: [0.25, 0.1, 0.25, 1],
                      delay: ci * 0.05 + i * 0.06,
                    }}
                    className="bg-canvas rounded-2xl p-6"
                  >
                    <p className="font-serif-ko text-ink text-sm font-bold mb-2">
                      {item.name}
                    </p>
                    <p className="font-sans-ko text-dim text-xs leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
