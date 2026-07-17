export interface CategoryMeta {
  key: "clear" | "growth" | "adult" | "malocclusion";
  label: string;
  en: string;
  href: string;
  description: string;
}

export const categories: CategoryMeta[] = [
  {
    key: "clear",
    label: "투명교정",
    en: "CLEAR ALIGNER",
    href: "/clear-aligner",
    description:
      "눈에 띄지 않는 투명 장치로, 일상생활의 제약 없이 치아를 자연스럽게 이동시킵니다.",
  },
  {
    key: "growth",
    label: "성장기 턱교정",
    en: "GROWTH ORTHODONTICS",
    href: "/growth",
    description:
      "골격 성장이 남아있는 시기에 턱뼈의 균형을 함께 잡아, 발치 없이 마무리할 가능성을 높입니다.",
  },
  {
    key: "adult",
    label: "성인교정",
    en: "ADULT ORTHODONTICS",
    href: "/adult",
    description:
      "치아 이동뿐 아니라 잇몸 건강과 생활 패턴까지 고려한 성인 맞춤 교정 설계입니다.",
  },
  {
    key: "malocclusion",
    label: "부정교합·무발치교정",
    en: "MALOCCLUSION CARE",
    href: "/malocclusion",
    description:
      "돌출입·덧니 등 부정교합의 원인을 분석해, 가능한 범위에서 무발치로 접근합니다.",
  },
];
