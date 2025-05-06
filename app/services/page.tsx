import Choose from "@/components/choose";
import Cta from "@/components/cta";
import Guide from "@/components/guide";
import OurServices from "@/components/our-services";
import ServiceRequestForm from "@/components/service-request-form";
import Image from "next/image";

const services = [
  {
    title: "Comprehensive Multidisciplinary Evaluations (CMDE)",
    description:
      "These in-depth assessments help determine eligibility for waivered services, offering clarity and direction for your next steps.",
    bg: "/services-bg-2.jpg",
  },
  {
    title: "Diagnosis Assessment",
    description:
      "We assist with planning and documentation so you or your loved one can connect with the right support services, without the overwhelm.",
    bg: "/services-bg-3.jpg",
  },
  {
    title: "Mental Health Professional Services",
    description:
      "We assist with planning and documentation so you or your loved one can connect with the right support services, without the overwhelm.",
    bg: "/services-bg-1.jpg",
  },
];

const services2 = [
  {
    title: "QSP Support",
    description:
      "We help you access waivered ABA services by guiding you through the process.",
  },
  {
    title: "Consulting",
    description:
      "We offer expert advice on neuro developmental disorders care.",
  },
  {
    title: "Telehealth Support",
    description:
      "We guide on how to confidently use telehealth tools for remote care.",
  },
];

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
          {/* {services.map(({ title, description, bg }, index) => (
            <div
              key={index}
              className="relative w-full h-96 md:min-h-[500px] p-1 bg-cover bg-center rounded-xl flex flex-col justify-end"
              style={{ backgroundImage: `url(${bg})` }}
            >
              <div className="bg-white w-full p-4 flex flex-col gap-2 rounded-xl text-center sm:text-left">
                <h3 className="capitalize font-sans font-bold text-lg sm:text-xl">
                  {title}
                </h3>
                <p className="text-black/80 font-inter text-sm sm:text-base">
                  {description}
                </p>

                {index === 2 && (
                  <div className="mt-2 flex justify-center sm:justify-start -space-x-3">
                    {services2.map(({ title: t2, description: d2 }, i2) => (
                      <div
                        key={i2}
                        className="bg-[#F8D3F6] border border-black rounded-xl p-2"
                      >
                        <p className="font-inter text-xs">
                          <span className="font-medium">{t2}</span> – {d2}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))} */}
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
