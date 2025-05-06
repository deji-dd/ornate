import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const solutions = [
  {
    title: "Confidentiality",
    description:
      "Your privacy is sacred; we maintain the highest level of confidentiality.",
    icon: "/lock-icon.svg",
  },
  {
    title: "Accessibility",
    description:
      "Accessible mental health support to all background and areas.",
    icon: "/heart-icon.svg",
  },
  {
    title: "Community",
    description:
      "We foster a supportive community where you can connect and share.",
    icon: "/people-icon.svg",
  },
];

export default function Guide() {
  return (
    <section className="px-4 sm:px-8 lg:px-16 py-16 flex flex-col lg:flex-row gap-8 lg:gap-0">
      {/* Left hero/video panel */}
      <div
        className="w-full lg:w-3/7 h-64 sm:h-80 md:h-96 lg:h-[620px] bg-center bg-cover bg-[#000] p-4 sm:p-6 lg:p-8 flex flex-col justify-between rounded-xl"
        style={{ backgroundImage: "url('/guide-bg.jpg')" }}
      >
        <Image
          alt="Play Button"
          src="/play-button.svg"
          width={64}
          height={64}
          className="self-end"
        />
        <div className="flex gap-4">
          <Button variant="white">Book Now</Button>
          <Button variant="white-outline">Check Availability</Button>
        </div>
      </div>

      {/* Right content panel */}
      <div className="w-full lg:w-4/7 flex flex-col gap-8 sm:gap-12 p-4 sm:p-6 lg:p-9">
        <h2 className="font-sans font-medium text-2xl sm:text-3xl md:text-4xl">
          Whether {"you're"} a caregiver, or clinic, {"we're"} here to guide you
          every step of the way.
        </h2>
        <Link href="/service-request">
          <Button
            variant="black"
            className="capitalize w-fit flex items-center gap-2"
          >
            Get Started
            <Image
              src="/arrow-right.svg"
              alt="Arrow Right"
              width={24}
              height={24}
            />
          </Button>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {solutions.map(({ title, description, icon }, index) => (
            <div
              key={index}
              className="bg-[#FCE8FA] border border-[#FDC9FD] rounded-xl p-4 sm:p-5 flex flex-col gap-4"
            >
              <Image alt={title} src={icon} width={40} height={40} />
              <h3 className="font-inter font-bold text-base sm:text-lg">
                {title}
              </h3>
              <p className="font-inter font-normal text-sm sm:text-base">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
