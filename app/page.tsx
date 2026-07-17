import HeroSlider from "./_components/home/HeroSlider";
import VideoSection from "./_components/home/VideoSection";
import TreatmentCards from "./_components/home/TreatmentCards";
import HospitalGallery from "./_components/home/HospitalGallery";
import LocationSection from "./_components/home/LocationSection";
import ConsultCTA from "./_components/ui/ConsultCTA";
import KnowhowSection from "./_components/sub/KnowhowSection";

const knowhowItems = [
  {
    icon: "齒",
    title: "정밀 디지털 진단",
    description:
      "파노라마·세팔로, 3D 구강 스캔으로 치아와 턱뼈 상태를 정확히 파악한 뒤 치료를 설계합니다.",
  },
  {
    icon: "診",
    title: "원장 직접 진료",
    description: "상담부터 치료 마무리까지 대진 없이 원장이 처음부터 끝까지 함께합니다.",
  },
  {
    icon: "笑",
    title: "기능과 심미의 균형",
    description: "치아 배열뿐 아니라 씹는 기능과 옆모습 라인까지 함께 고려해 설계합니다.",
  },
  {
    icon: "守",
    title: "꾸준한 사후관리",
    description: "교정 종료 후에도 유지장치 관리와 정기 검진으로 결과를 지켜드립니다.",
  },
];

export default function Home() {
  return (
    <>
      <HeroSlider />
      <VideoSection />
      <TreatmentCards />
      <KnowhowSection
        title="왜 서울교정치과인가"
        subtitle="WHY US"
        items={knowhowItems}
      />
      <HospitalGallery />
      <LocationSection />
      <ConsultCTA />
    </>
  );
}
