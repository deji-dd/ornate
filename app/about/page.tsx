import Choose from "@/components/choose";
import Cta from "@/components/cta";
import WhatWeDo from "@/components/what-we-do";
import Image from "next/image";

export default function About() {
  return (
    <div className="w-full">
      <section className="p-16 flex flex-col leading- items-center justify-center gap-12">
        <div className="flex flex-12 gap-28">
          <p className="font-sans font-medium text-[#22495F] leading-10 text-xl">
            At Ornate Mental Health Services, we believe every child deserves to
            be seen, understood, and supported—especially those with
            neurodevelopmental disorders such as autism, cerebral palsy, ADHD,
            and other motor and intellectual disabilities. That’s why we provide
            families and agencies with the tools, evaluations, and expert
            guidance they need to access essential services with clarity and
            confidence.
          </p>
          <Image
            alt="Image"
            src="/guide-bg.jpg"
            width={485}
            height={274}
            className="rounded-xl"
          />
        </div>
        <div className="grid grid-cols-2 gap-16">
          <div className="bg-[#F8D3F6] p-10 flex flex-col gap-3 rounded-xl">
            <h1 className="uppercase text-[#22495F] font-sans font-semibold text-xl">
              Our Mission
            </h1>
            <p className="font-inter leading-8 text-[#1E2D3B]">
              To provide compassionate, personalized evaluations and support
              services that empower children with neurodevelopmental disorders
              and their families to access the care they deserve.
              <br />
              We aim to simplify the process of getting waivered services
              through clear guidance, expert assessments, and ongoing provider
              support.
            </p>
          </div>
          <div className="bg-[#F8D3F6] p-10 flex flex-col gap-3 rounded-xl">
            <h1 className="uppercase text-[#22495F] font-sans font-semibold text-xl">
              Our Vision
            </h1>
            <p className="font-inter leading-8 text-[#1E2D3B]">
              A world where every child receives early, meaningful, and
              accessible care regardless of background or circumstance. We
              envision a future where families feel seen, supported, and never
              alone on their care journey. We strive to be a trusted partner for
              families and clinics navigating the path to support.
            </p>
          </div>
        </div>
      </section>
      <Choose />
      <WhatWeDo />

      <Cta />
    </div>
  );
}
