import Choose from "@/components/choose";
import Cta from "@/components/cta";
import Guide from "@/components/guide";
import OurServices from "@/components/our-services";
import ServiceRequestForm from "@/components/service-request-form";

export default function Services() {
  return (
    <div className="w-full pt-9">
      <OurServices />
      <Choose />
      <Guide />
      <ServiceRequestForm />
      <Cta />
    </div>
  );
}
