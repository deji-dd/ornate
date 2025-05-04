import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function WhatWeDo() {
  return (
    <section
      style={{ backgroundImage: "url('/home-services-bg.png')" }}
      className="w-full px-4 sm:px-8 lg:px-16 sm:gap-36 pt-4 sm:pt-16 bg-cover bg-no-repeat bg-center flex flex-col sm:flex-row gap-24 my-24"
    >
      <div className="flex flex-col sm:gap-64 gap-24">
        <Button variant={"black"} className="w-fit">
          # Services
        </Button>
        <div className="flex flex-col gap-5">
          <h1 className="font-sans text-6xl font-medium">What we do</h1>
          <p className="font-inter font-normal text-xl">
            At Ornate, we bridge the gap between families, individuals, and the
            services they need most. We specialize in:
          </p>
        </div>
      </div>
      <div>
        <div
          className="bg-cover bg-no-repeat bg-center flex flex-col justify-end p-5  sm:w-[650px] sm:h-[418px] rounded-xl"
          style={{ backgroundImage: "url('/home-services-bg-2.jpg')" }}
        >
          <div className="bg-white/70 w-full flex flex-col rounded-md p-5 gap-3 items-center sm:items-start text-center sm:text-left">
            <h1 className="capitalize font-sans font-bold text-xl">
              Comprehensive Multidisciplinary Evaluations (CMDE)
            </h1>
            <p className="text-black/80 font-inter font-normal text-sm">
              These in-depth assessments help determine eligibility for waivered
              services, offering clarity and direction for your next steps.
            </p>
            <Button className="w-fit" variant={"default"}>
              Get Started
              <Image
                src={"/arrow-right.svg"}
                alt="Arrow Right"
                width={40}
                height={1}
              />
            </Button>
          </div>
        </div>
        <div className="flex flex-col py-4 divide-y divide-black font-sans font-bold">
          <div className="flex justify-between py-4">
            <p className="capitalize">Diagnostic Assessment</p>
            <Image
              src={"/arrow-black-right.svg"}
              alt="Arrow Right"
              width={48}
              height={1}
            />
          </div>
          <div className="flex justify-between py-4">
            <p className="capitalize">Mental Health Professional Services</p>
            <Image
              src={"/arrow-black-right.svg"}
              alt="Arrow Right"
              width={48}
              height={1}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
