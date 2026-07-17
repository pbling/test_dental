"use client";

import { motion } from "framer-motion";
import SectionTitle from "../ui/SectionTitle";

export default function VideoSection() {
  return (
    <section className="py-24 px-6 bg-canvas">
      <div className="max-w-5xl mx-auto">
        <SectionTitle en="OUR CLINIC" ko="서울교정치과를 소개합니다" center />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="mt-14 mx-auto max-w-3xl aspect-video overflow-hidden rounded-2xl bg-night shadow-xl"
        >
          <video
            className="w-full h-full object-cover"
            controls
            playsInline
            preload="metadata"
          >
            <source src="/videos/hospital-intro.mp4" type="video/mp4" />
            브라우저가 video 태그를 지원하지 않습니다.
          </video>
        </motion.div>
      </div>
    </section>
  );
}
