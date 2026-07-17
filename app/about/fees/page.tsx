import PageHero from "../../_components/ui/PageHero";
import PriceTable from "../../_components/sub/PriceTable";
import ConsultCTA from "../../_components/ui/ConsultCTA";

const feeGroups = [
  {
    category: "기본 진료",
    items: [
      { name: "교정 상담·구강 검사", price: "무료" },
      { name: "파노라마·세팔로 촬영", price: "30,000원~" },
      { name: "3D 구강 스캔", price: "50,000원~" },
    ],
  },
  {
    category: "투명교정",
    items: [
      { name: "성인 투명교정 (전체 과정)", price: "3,000,000원~" },
      { name: "청소년 투명교정 (전체 과정)", price: "2,800,000원~" },
    ],
  },
  {
    category: "성장기 턱교정",
    items: [
      { name: "성장기 턱교정 장치", price: "800,000원~" },
      { name: "골격성 부정교합 조기치료", price: "600,000원~" },
    ],
  },
  {
    category: "성인교정",
    items: [
      { name: "성인교정 (전체 과정)", price: "3,500,000원~" },
      {
        name: "재교정 상담·치료",
        price: "별도 상담",
        note: "이전 치료 기록 확인 후 범위에 따라 안내해 드립니다.",
      },
    ],
  },
  {
    category: "부정교합·무발치교정",
    items: [
      { name: "돌출입 교정 (전체 과정)", price: "3,800,000원~" },
      { name: "무발치 덧니교정", price: "3,200,000원~" },
    ],
  },
  {
    category: "유지관리",
    items: [
      { name: "유지장치 제작 (상·하악)", price: "300,000원~" },
      { name: "정기 검진 (분기 1회)", price: "20,000원~" },
    ],
  },
];

export default function FeesPage() {
  return (
    <>
      <PageHero
        en="NON-COVERED FEES"
        title="비급여 안내"
        description="치료 항목별 비급여 진료비를 안내해 드립니다."
      />

      <PriceTable
        title="진료비 안내"
        subtitle="PRICE"
        groups={feeGroups}
        footnote={
          "위 비용은 예시이며, 체질과 증상에 따라 달라질 수 있습니다.\n정확한 비용은 진료 상담 후 안내해 드립니다."
        }
      />

      <ConsultCTA
        title="비용이 궁금하신가요?"
        subtitle={"상담을 통해 나에게 필요한 치료와\n정확한 비용을 안내해 드립니다."}
      />
    </>
  );
}
