import SectionTitle from "@/components/section-title";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

const solutions = [
  {
    title: "Autism Spectrum Evaluations",
    description:
      "We conduct thorough evaluations to determine if a child is on the autism spectrum and identify their needs.",
  },
  {
    title: "Behavioral Health Support",
    description:
      "We offer practical strategies to support children with behavioral, sensory, and anxiety-related challenges.",
  },
  {
    title: "Therapy & Counseling",
    description:
      "We provide therapy for children with  neurodevelopmental issues to support emotional regulation, communication, and social skills.",
  },
  {
    title: "Parent/Caregiver Coaching",
    description:
      "One-on-one or group sessions that equip caregivers with tools to support their child’s growth and mental health.",
  },
  {
    title: "Crisis Intervention",
    description:
      "Same-day or next-day virtual sessions for families facing urgent mental health or support concerns.",
  },
  {
    title: "Telehealth Sessions",
    description:
      "Access expert care from the comfort of your home with secure, child-friendly virtual sessions.",
  },
];

export default function OurServices() {
  return (
    <section className="px-4 sm:px-8 lg:px-16 py-16 sm:py-20 lg:py-0 flex flex-col gap-12 sm:gap-16">
      {/* Header: stacks on xs, row on sm+ */}
      <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-6 sm:gap-9">
        <SectionTitle
          section="our services"
          title="Some Of Our Holistic Care Solutions"
        />
        <Link href="/service-request" className="hidden sm:block">
          <Button variant="secondary">Book an Appointment</Button>
        </Link>
      </div>

      {/* Cards grid: 1 col on xs, 2 on md, 3 on lg */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
        {solutions.map(({ title, description }, index) => (
          <div
            key={index}
            className="bg-[#F8F8F8] flex flex-col rounded-md p-6 sm:p-8 lg:p-10 hover:bg-[#F8D3F6] hover:border hover:border-[#F2B7EE] cursor-pointer gap-4 sm:gap-6 lg:gap-7"
          >
            <Image src="/pink-star.svg" alt="Star" width={40} height={40} />
            <div className="flex flex-col gap-2 sm:gap-3">
              <h3 className="capitalize font-sans font-bold text-lg sm:text-xl">
                {title}
              </h3>
              <p className="text-black/80 font-inter font-normal text-sm sm:text-base">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
