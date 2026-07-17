export interface SubTreatment {
  category: "clear" | "growth" | "adult" | "malocclusion";
  categoryHref: string;
  categoryEn: string;
  title: string;
  slug: string;
  description: string;
  points: string[];
}

export const subTreatments: SubTreatment[] = [
  {
    category: "clear",
    categoryHref: "/clear-aligner",
    categoryEn: "CLEAR ALIGNER",
    title: "성인 투명교정",
    slug: "adult-clear",
    description:
      "3D 구강 스캔으로 치아 이동 과정을 미리 시뮬레이션하고, 투명한 장치로 일상생활 제약 없이 진행하는 성인 맞춤 교정입니다.",
    points: [
      "착탈이 자유로워 식사·양치가 편합니다",
      "3D 스캔으로 치아 이동을 미리 시뮬레이션합니다",
      "내원 간격이 길어 통원 부담이 적습니다",
    ],
  },
  {
    category: "clear",
    categoryHref: "/clear-aligner",
    categoryEn: "CLEAR ALIGNER",
    title: "청소년 투명교정",
    slug: "teen-clear",
    description:
      "성장기 청소년의 치아 배열과 구강 위생을 함께 고려해, 학업·활동에 지장이 적은 방식으로 진행합니다.",
    points: [
      "교정장치가 잘 보이지 않아 심리적 부담이 적습니다",
      "탈부착이 가능해 관악기 연주·운동 활동과 병행하기 좋습니다",
      "성장 단계에 맞춰 장치를 단계적으로 교체합니다",
    ],
  },
  {
    category: "growth",
    categoryHref: "/growth",
    categoryEn: "GROWTH ORTHODONTICS",
    title: "성장기 턱교정",
    slug: "jaw-growth",
    description:
      "골격 성장이 남아있는 시기에 위·아래 턱뼈의 균형을 함께 잡아주어, 성인 교정보다 적은 부담으로 근본적인 개선을 도모합니다.",
    points: [
      "정기 검진으로 골격 성장 시기를 놓치지 않습니다",
      "턱뼈 균형을 먼저 잡아 발치 가능성을 낮춥니다",
      "치아뿐 아니라 얼굴 전체 균형을 함께 살핍니다",
    ],
  },
  {
    category: "growth",
    categoryHref: "/growth",
    categoryEn: "GROWTH ORTHODONTICS",
    title: "골격성 부정교합 조기치료",
    slug: "early-treatment",
    description:
      "반대교합·과성장 등 골격 문제가 의심되는 경우, 적기에 개입해 이후 치료 부담을 줄이는 조기 치료 프로그램입니다.",
    points: [
      "만 7~9세 전후 첫 교정 검진을 권장합니다",
      "간단한 장치로 골격 방향을 유도합니다",
      "이후 본교정 필요 여부를 함께 계획합니다",
    ],
  },
  {
    category: "adult",
    categoryHref: "/adult",
    categoryEn: "ADULT ORTHODONTICS",
    title: "성인교정",
    slug: "general-adult",
    description:
      "치아 이동뿐 아니라 잇몸 건강과 생활 패턴까지 고려해, 완료 이후까지 안정적으로 유지되는 성인 맞춤 교정을 설계합니다.",
    points: [
      "정밀 검사로 치아·잇몸 상태를 먼저 확인합니다",
      "생활 패턴에 맞는 장치 종류를 함께 선택합니다",
      "종료 후 유지장치 관리까지 안내합니다",
    ],
  },
  {
    category: "adult",
    categoryHref: "/adult",
    categoryEn: "ADULT ORTHODONTICS",
    title: "재교정 (교정 재치료)",
    slug: "re-treatment",
    description:
      "이전 교정 후 재발했거나 만족스럽지 않았던 경우, 원인을 다시 분석해 재설계하는 재교정 프로그램입니다.",
    points: [
      "이전 치료 기록과 현재 상태를 함께 비교합니다",
      "재발 원인을 파악해 유지 계획을 다시 세웁니다",
      "필요한 범위만 최소한으로 다시 진행합니다",
    ],
  },
  {
    category: "malocclusion",
    categoryHref: "/malocclusion",
    categoryEn: "MALOCCLUSION CARE",
    title: "돌출입 교정",
    slug: "protrusion",
    description:
      "입 주변 돌출로 인한 옆모습 라인 고민을 치아 이동 중심으로 개선하는 돌출입 교정입니다.",
    points: [
      "옆모습 라인 변화를 시뮬레이션으로 미리 확인합니다",
      "발치 여부는 검사 결과에 따라 신중히 결정합니다",
      "입술 다물림과 호흡 습관까지 함께 살핍니다",
    ],
  },
  {
    category: "malocclusion",
    categoryHref: "/malocclusion",
    categoryEn: "MALOCCLUSION CARE",
    title: "무발치 덧니교정",
    slug: "non-extraction",
    description:
      "치아 배열 공간을 정밀하게 분석해, 가능한 범위 안에서 발치 없이 덧니를 정돈하는 방법을 우선 제안합니다.",
    points: [
      "치열궁 확장 등으로 공간 확보를 먼저 시도합니다",
      "무리한 무발치보다 안정적인 결과를 우선합니다",
      "검사 결과에 따라 발치 필요 여부를 솔직하게 안내합니다",
    ],
  },
];
