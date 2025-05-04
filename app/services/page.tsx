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

const chooseUs = [
  {
    index: "01",
    title: "Expert Evaluations & Guidance",
    description:
      "Our team provides thorough, compassionate assessments (CMDE) and walks you through every step of the process with clarity.",
  },
  {
    index: "02",
    title: "Support That Feels Personal",
    description:
      "We see every family and agency as a partner. You’re not just a case file — you're part of our community.",
  },
  {
    index: "03",
    title: "Flexible Booking Options",
    description:
      "Choose in-person or telehealth sessions at times that work best for you, with secure Zoom links and clear confirmations.",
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
      <section className="p-16 bg-[#F8D3F6] flex flex-col gap-10 items-center justify-center">
        <div className="flex flex-col gap-5 items-center justify-center">
          <h2 className="text-4xl font-semibold font-sans">Why choose us?</h2>
          <p className="text-base text-[#1E2D3B] font-inter px-16">
            We’re more than a service — we’re a support system.
          </p>
        </div>
        <div className="flex gap-5">
          {chooseUs.map(({ title, description, index }) => {
            return (
              <div
                key={index}
                className="flex flex-col gap-3 text-center items-center justify-center"
              >
                <h1 className="font-bold text-3xl">{index}</h1>
                <h1 className="font-sans font-medium text-2xl">{title}</h1>
                <p className="font-inter text-black/50">{description}</p>
              </div>
            );
          })}
        </div>
      </section>
      <Guide />
      <Ready />
      <Cta />
    </div>
  );
}
