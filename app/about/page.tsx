import PageHero from "../_components/ui/PageHero";
import ProcessSection from "../_components/sub/ProcessSection";
import KnowhowSection from "../_components/sub/KnowhowSection";
import HospitalGallery from "../_components/home/HospitalGallery";
import ConsultCTA from "../_components/ui/ConsultCTA";
import type { ProcessStep } from "../_data/process";

const diagnosisSteps: ProcessStep[] = [
  {
    step: "01",
    title: "1:1 교정 전문 상담",
    description:
      "원장이 직접 문진부터 상담까지 함께하며 치아·턱뼈 상태와 고민을 살핍니다.",
  },
  {
    step: "02",
    title: "정밀 디지털 검사",
    description:
      "파노라마·세팔로 촬영, 3D 구강 스캔 등 객관적인 데이터로 현재 상태를 확인합니다.",
  },
  {
    step: "03",
    title: "환자 맞춤형 치료 설계",
    description:
      "장치 종류·발치 여부·치료 기간을 증상과 생활 패턴에 맞게 설계합니다.",
  },
];

const knowhowItems = [
  {
    icon: "掃",
    title: "체계적인 위생 관리",
    description:
      "교정장치 부착 후에도 충치·잇몸 관리를 함께 챙겨, 안전하게 치료를 마칠 수 있도록 돕습니다.",
  },
  {
    icon: "図",
    title: "치료 전 과정 시각화",
    description:
      "3D 시뮬레이션으로 치아 이동 계획을 미리 보여드리고, 진행 상황을 단계마다 공유합니다.",
  },
  {
    icon: "診",
    title: "원장 직접 진료",
    description: "상담부터 치료까지 대진 없이 원장이 처음부터 끝까지 함께합니다.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        en="ABOUT SEOUL ORTHODONTIC CLINIC"
        title="정확한 진단, 편안한 교정, 서울교정치과"
        description="안녕하세요, 서울교정치과입니다. 환자분 한 분 한 분의 미소를 진심과 정성을 다해 책임지겠습니다."
      />

      <ProcessSection
        title="진단 및 치료 프로세스"
        subtitle="PROCESS"
        steps={diagnosisSteps}
      />

      <KnowhowSection
        title="믿을 수 있는 진료 원칙"
        subtitle="OUR PROMISE"
        items={knowhowItems}
      />

      <HospitalGallery />

      <ConsultCTA
        title="서울교정치과가 함께하겠습니다"
        subtitle={"치아와 턱뼈의 근본을 살피는 정직한 진료,\n지금 상담을 통해 확인해보세요."}
      />
    </>
  );
}
