import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const services = [
  {
    title: "Comprehensive Multidisciplinary Evaluations (CMDE)",
    description:
      "These in-depth assessments help determine eligibility for waivered services, offering clarity and direction for your next steps.",
    bg: "/services-bg-2.webp",
  },
  {
    title: "Diagnosis Assessment",
    description:
      "We assist with planning and documentation so you or your loved one can connect with the right support services, without the overwhelm.",
    bg: "/services-bg-3.webp",
  },
  {
    title: "Mental Health Professional Services",
    description:
      "We assist with planning and documentation so you or your loved one can connect with the right support services, without the overwhelm.",
    bg: "/services-bg-1.webp",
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

export default function WhatWeDo() {
  return (
    <section
      style={{ backgroundImage: "url('/home-services-bg.png')" }}
      className="w-full px-4 sm:px-8 lg:px-16 sm:gap-36 pt-4 min-h-72 sm:pt-16 bg-cover bg-no-repeat bg-center grid grid-cols-1 sm:grid-cols-2 gap-5 py-24 my-24"
    >
      <div className="flex flex-col sm:gap-64 gap-5">
        <Button variant={"black"} className="w-fit">
          # Services
        </Button>
        <div className="flex flex-col gap-5">
          <h1 className="font-sans text-5xl sm:text-6xl font-medium">
            What we do
          </h1>
          <p className="font-inter font-normal text-lg sm:text-xl">
            At Ornate, we bridge the gap between families, individuals, and the
            services they need most. We specialize in:
          </p>
        </div>
      </div>
      <div>
        <Accordion defaultValue="item-1" type="single">
          {services.map(({ title, description, bg }, index) => (
            <AccordionItem value={`item-${index + 1}`} key={index}>
              <AccordionTrigger>{title}</AccordionTrigger>
              <AccordionContent>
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
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
