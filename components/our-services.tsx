import SectionTitle from "@/components/section-title";
import { Button } from "@/components/ui/button";
import Image from "next/image";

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
    <section className="px-4 sm:px-8 lg:px-16 py-24 flex flex-col gap-16">
      <div className="flex flex-col sm:flex-row gap-9 justify-between items-center">
        <SectionTitle
          section="our services"
          title="Some Of Our Holistic Care Solutions"
        />
        <Button variant={"secondary"}>Book an Appointment</Button>
      </div>
      <div className="grid grid-cols-3 gap-12">
        {solutions.map(({ title, description }, index) => (
          <div
            key={index}
            className="bg-[#F8F8F8] flex flex-col rounded-md p-10 hover:bg-[#F8D3F6] hover:border hover:border-[#F2B7EE] cursor-pointer gap-7"
          >
            <Image src={"/pink-star.svg"} alt="Star" width={40} height={40} />
            <div className="flex flex-col gap-3">
              <h1 className="capitalize font-sans font-bold text-xl">
                {title}
              </h1>
              <p className="text-black/80 font-inter font-normal text-sm">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
