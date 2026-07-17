"use client";

import { motion } from "framer-motion";
import SectionTitle from "../ui/SectionTitle";
import SafeImage from "../ui/SafeImage";

const photos = [
  { src: "/images/facilities/facility-01.jpg", alt: "대기실" },
  { src: "/images/facilities/facility-02.jpg", alt: "상담실" },
  { src: "/images/facilities/facility-03.jpg", alt: "진료실" },
  { src: "/images/facilities/facility-04.jpg", alt: "구강 스캔실" },
  { src: "/images/facilities/facility-05.jpg", alt: "엑스레이 촬영실" },
  { src: "/images/facilities/facility-06.jpg", alt: "원장실" },
];

export default function FacilityGallery() {
  return (
    <section className="py-20 md:py-32 px-6 bg-canvas">
      <div className="max-w-6xl mx-auto">
        <SectionTitle en="OUR SPACE" ko="편안하고 정밀한 진료 공간" center />

        <div className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-3">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: (i % 6) * 0.06 }}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-rule"
            >
              <SafeImage
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/60 to-transparent px-4 py-3">
                <span className="font-sans-ko text-canvas text-xs tracking-wide">
                  {photo.alt}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
