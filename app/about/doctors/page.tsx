import PageHero from "../../_components/ui/PageHero";
import DoctorGrid from "../../_components/sub/DoctorGrid";
import ConsultCTA from "../../_components/ui/ConsultCTA";

const doctors = [
  {
    name: "이도윤",
    title: "치의학박사 · 대한치과교정학회 정회원",
    specialty: "대표원장 · 교정 전문의",
    image: "/images/doctors/doctor-01.jpg",
    intro:
      "치아 하나가 아니라 턱뼈와 얼굴 전체의 균형을 먼저 살핍니다.\n한 분의 환자를 처음 상담부터 유지관리까지 책임지고 본다는 원칙으로 진료해왔습니다.",
    career: [
      "서울대학교 치의학대학원 치의학박사",
      "前 ○○대학교병원 치과교정과 임상강사",
      "前 ○○치과교정과의원 대표원장",
    ],
    societies: [
      "대한치과교정학회 정회원",
      "대한치과턱교정학회 정회원",
      "대한심미치과학회 정회원",
    ],
  },
];

export default function DoctorsPage() {
  return (
    <>
      <PageHero
        en="MEDICAL TEAM"
        title="의료진 소개"
        description="원장이 처음 상담부터 치료까지 함께합니다."
      />

      <DoctorGrid title="서울교정치과 의료진" subtitle="OUR DOCTOR" doctors={doctors} />

      <ConsultCTA
        title="믿을 수 있는 원장님께 진료받으세요"
        subtitle={"1:1 전문 상담을 통해\n나에게 맞는 교정 방향을 안내해 드립니다."}
      />
    </>
  );
}
