import PageHero from "../../_components/ui/PageHero";
import FacilityGallery from "../../_components/sub/FacilityGallery";
import EquipmentSection from "../../_components/sub/EquipmentSection";
import ConsultCTA from "../../_components/ui/ConsultCTA";

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        en="FACILITIES & EQUIPMENT"
        title="시설 및 장비 안내"
        description="정밀한 진단과 편안한 진료를 위해 최적화된 공간과 장비를 갖추었습니다."
      />

      <FacilityGallery />

      <EquipmentSection />

      <ConsultCTA
        title="궁금한 점이 있으신가요?"
        subtitle={"진료 공간과 장비에 대해 더 궁금하신 점은\n상담을 통해 편하게 문의해 주세요."}
      />
    </>
  );
}
