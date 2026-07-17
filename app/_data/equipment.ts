export interface EquipmentItem {
  name: string;
  description: string;
}

export interface EquipmentCategory {
  key: string;
  label: string;
  icon: "scan" | "aligner" | "sterilize";
  items: EquipmentItem[];
}

export const equipmentCategories: EquipmentCategory[] = [
  {
    key: "diagnosis",
    label: "디지털 진단 장비",
    icon: "scan",
    items: [
      {
        name: "파노라마 · 세팔로 촬영기",
        description: "치아 전체와 턱뼈 골격을 한 번에 촬영해 교정 진단의 기초 자료로 활용합니다.",
      },
      {
        name: "3D 구강 스캐너",
        description: "본뜨기 없이 구강 전체를 스캔해 정밀한 디지털 모델을 즉시 확인합니다.",
      },
      {
        name: "안모 분석 시스템",
        description: "옆모습 라인과 골격 균형을 데이터로 분석해 치료 방향을 설계합니다.",
      },
    ],
  },
  {
    key: "orthodontic",
    label: "교정 전용 장비",
    icon: "aligner",
    items: [
      {
        name: "치아 이동 시뮬레이터",
        description: "치료 전 과정을 3D로 시각화해 예상되는 이동 경로를 미리 보여드립니다.",
      },
      {
        name: "투명교정 장치 제작 시스템",
        description: "스캔 데이터를 기반으로 맞춤 투명교정 장치를 정밀하게 설계·제작합니다.",
      },
      {
        name: "스트레이트와이어 시스템",
        description: "치아 배열 오차를 최소화하는 정밀 브라켓·와이어 시스템을 사용합니다.",
      },
    ],
  },
  {
    key: "hygiene",
    label: "멸균 · 위생 장비",
    icon: "sterilize",
    items: [
      {
        name: "고압증기 멸균기",
        description: "모든 진료 기구를 국제 기준에 맞춰 고온·고압으로 완전 멸균 처리합니다.",
      },
      {
        name: "초음파 세척기",
        description: "멸균 전 기구 표면의 미세 오염물까지 초음파로 세척합니다.",
      },
      {
        name: "1회용 진료 키트",
        description: "환자마다 새 키트를 사용해 교차 감염을 원천적으로 차단합니다.",
      },
    ],
  },
];
