import Image from "next/image";
import { Button } from "@/components/ui/button";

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
    <section className="flex p-16 gap-3">
      <div
        className="w-xl h-[620px] bg-center bg-cover bg-[#000000] p-5 flex flex-col justify-between"
        style={{ backgroundImage: "url('/home-bg-3.jpg')" }}
      >
        <Image
          alt="Play Button"
          src={"/play-button.svg"}
          width={64}
          height={64}
          className="self-end"
        />
        <div className="flex gap-5">
          <Button variant={"white"}>Book Now</Button>
          <Button variant={"white-outline"}>Check Availability</Button>
        </div>
      </div>
      <div className="flex flex-col gap-16 w-3xl p-9">
        <h1 className="font-sans font-medium text-4xl">
          Whether {"you're"} a caregiver, individual, or clinic, {"we're"} here
          to guide you every step of the way.
        </h1>
        <Button variant={"black"} className="capitalize w-fit">
          Get Started{" "}
          <Image
            src={"/arrow-right.svg"}
            alt="Arrow Right"
            width={40}
            height={1}
          />
        </Button>
        <div className="grid grid-cols-3 gap-3">
          {solutions.map(({ title, description, icon }, index) => {
            return (
              <div
                key={index}
                className="bg-[#FCE8FA] flex flex-col border border-[#FDC9FD] gap-5 p-5 rounded-xl"
              >
                <Image alt={title} src={icon} width={40} height={40} />
                <h2 className="font-inter font-bold text-base">{title}</h2>
                <p className="font-inter font-normal text-base">
                  {description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
