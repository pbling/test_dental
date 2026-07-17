import { subTreatments } from "../../_data/subTreatments";
import { categories } from "../../_data/categories";

export const mainNav = [
  { label: "이벤트", href: "/event" },
] as const;

export const aboutNav = [
  { label: "병원소개", href: "/about" },
  { label: "의료진 소개", href: "/about/doctors" },
  { label: "시설 및 장비", href: "/about/facilities" },
  { label: "오시는 길", href: "/about/location" },
  { label: "비급여 안내", href: "/about/fees" },
] as const;

interface TreatmentNavGroup {
  label: string;
  href: string;
  sub: { label: string; href: string }[];
}

export const treatmentNav: TreatmentNavGroup[] = categories.map((cat) => {
  const items = subTreatments.filter((t) => t.category === cat.key);
  return {
    label: cat.label,
    href: cat.href,
    sub: [
      { label: `${cat.label} 소개`, href: cat.href },
      ...items.map((t) => ({
        label: t.title,
        href: `${t.categoryHref}/${t.slug}`,
      })),
    ],
  };
});
