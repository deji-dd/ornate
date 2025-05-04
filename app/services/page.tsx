import Choose from "@/components/choose";
import Cta from "@/components/cta";
import Guide from "@/components/guide";
import OurServices from "@/components/our-services";
import Ready from "@/components/ready";

const services = [
  {
    title: "Comprehensive Multidisciplinary Evaluations (CMDE)",
    description:
      "These in-depth assessments help determine eligibility for waivered services, offering clarity and direction for your next steps.",
    bg: "/services-bg-1.jpg",
  },
  {
    title: "Diagnosis Assessment",
    description:
      "We assist with planning and documentation so you or your loved one can connect with the right support services, without the overwhelm.",
    bg: "/services-bg-2.jpg",
  },
  {
    title: "Mental Health Professional Services",
    description:
      "We assist with planning and documentation so you or your loved one can connect with the right support services, without the overwhelm.",
    bg: "/services-bg-3.jpg",
  },
];

export default function Services() {
  return (
    <div className="w-full">
      <section className="flex flex-col text-center gap-9 p-16">
        <div className="flex flex-col gap-3 items-center">
          <h2 className="text-4xl font-semibold font-sans">Services</h2>
          <p className="text-base text-[#1E2D3B] font-inter px-16">
            Ready to take the next step in your career and join the Integrated
            Care Service family? We’re excited to hear from you! To apply for a
            job with us, please follow these simple steps:
          </p>
        </div>
        <div className="flex gap-5">
          {services.map(({ title, description, bg }, index) => {
            return (
              <div
                key={index}
                className="bg-cover bg-no-repeat bg-center flex flex-col justify-end p-5  sm:w-[419px] sm:h-[418px] rounded-xl"
                style={{ backgroundImage: `url(${bg})` }}
              >
                <div className="bg-white w-full flex flex-col rounded-md p-5 gap-3 items-center sm:items-start text-center sm:text-left">
                  <h1 className="capitalize font-sans font-bold text-xl">
                    {title}
                  </h1>
                  <p className="text-black/80 font-inter font-normal text-sm">
                    {description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
      <OurServices />
      <Choose />
      <Guide />
      <Ready />
      <Cta />
    </div>
  );
}
