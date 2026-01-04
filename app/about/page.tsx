import Choose from "@/components/choose";
import Cta from "@/components/cta";
import WhatWeDo from "@/components/what-we-do";
import Image from "next/image";

export default function About() {
  return (
    <div className="w-full">
      <section className="px-4 sm:px-8 lg:px-16 py-12 flex flex-col gap-12">
        {/* Intro text + image */}
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <p className="flex-1 font-sans font-medium text-base sm:text-lg text-[#22495F] leading-relaxed">
            At Ornate Mental Health Services, we believe every child deserves to
            be seen, understood, and supported—especially those with
            neurodevelopmental disorders such as autism, cerebral palsy, ADHD,
            and other motor and intellectual disabilities. That’s why we provide
            families and agencies with the tools, evaluations, and expert
            guidance they need to access essential services with clarity and
            confidence.
          </p>
          <div className="flex-1 w-full lg:w-auto">
            <Image
              alt="Illustration"
              src="/guide-bg.webp"
              width={485}
              height={274}
              className="w-full h-auto rounded-xl"
            />
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#F8D3F6] p-6 sm:p-8 lg:p-10 flex flex-col gap-3 rounded-xl">
            <h3 className="uppercase text-[#22495F] font-sans font-semibold text-lg sm:text-xl">
              Our Mission
            </h3>
            <p className="font-inter text-sm sm:text-base leading-relaxed text-[#1E2D3B]">
              To provide compassionate, personalized evaluations and support
              services that empower children with neurodevelopmental disorders
              and their families to access the care they deserve.
              <br />
              We aim to simplify the process of getting waivered services
              through clear guidance, expert assessments, and ongoing provider
              support.
            </p>
          </div>
          <div className="bg-[#F8D3F6] p-6 sm:p-8 lg:p-10 flex flex-col gap-3 rounded-xl">
            <h3 className="uppercase text-[#22495F] font-sans font-semibold text-lg sm:text-xl">
              Our Vision
            </h3>
            <p className="font-inter text-sm sm:text-base leading-relaxed text-[#1E2D3B]">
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
