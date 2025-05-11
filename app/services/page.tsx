import Choose from "@/components/choose";
import Cta from "@/components/cta";
import Guide from "@/components/guide";
import OurServices from "@/components/our-services";
import ServiceRequestForm from "@/components/service-request-form";
import Image from "next/image";

export default function Services() {
  return (
    <div className="w-full">
      <section className="px-4 sm:px-8 lg:px-16 py-12 flex flex-col text-center gap-8">
        {/* Heading */}
        <div className="flex flex-col gap-3 items-center px-2 sm:px-0 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold font-sans">
            Services
          </h2>
          <p className="text-sm sm:text-base text-[#1E2D3B] font-inter px-4 sm:px-5">
            Ready to take the next step in your career and join the Integrated
            Care Service family? We’re excited to hear from you! To apply for a
            job with us, please follow these simple steps:
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0">
          <Image
            src="/services-1.svg"
            alt="Service 1"
            width={500}
            height={500}
            className="w-full h-full object-cover"
          />
          <Image
            src="/services-2.svg"
            alt="Service 2"
            width={500}
            height={500}
            className="w-full h-full object-cover"
          />
          <Image
            src="/services-3.svg"
            alt="Service 3"
            width={500}
            height={500}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      <OurServices />
      <Choose />
      <Guide />
      <ServiceRequestForm />
      <Cta />
    </div>
  );
}
