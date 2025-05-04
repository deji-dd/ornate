import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function Cta() {
  return (
    <>
      <section className="mx-auto grid grid-cols-2 gap-10 p-16">
        <div className="flex flex-col gap-5">
          <h1 className="font-sans font-medium text-5xl">
            Let’s Make the First Move Together
          </h1>
          <p className="font-inter font-normal text-lg">
            Whether you’re a caregiver, clinic, or provider, we’re ready when
            you are. Book a session, ask a question, or just reach out. We’re
            here to support you every step of the way.
          </p>
          <Button className="w-fit mt-10" variant={"default"}>
            Get Started
            <Image
              src={"/arrow-right.svg"}
              alt="Arrow Right"
              width={40}
              height={1}
            />
          </Button>
        </div>
        <Image src="/home-bg-6.svg" alt="Image" width={595} height={274} />
      </section>
      <section className="p-28 py-10">
        <div className="rounded-xl bg-[#E139D6] flex py-10 px-16">
          <div className="text-white max-w-3xl flex flex-col gap-5">
            <h1 className="font-sans font-medium text-5xl">
              Want to work with us?
            </h1>
            <p className="font-inter font-normal text-lg">
              We’re always open to passionate professionals who care about
              mental health and supporting children with neurodevelopmental
              disorders. Send your resume to email@ornate.com — we’d love to
              hear from you.
            </p>
            <Button className="w-fit mt-5 text-[#E139D6]" variant={"white"}>
              Shoot us an email
            </Button>
          </div>
          <Image
            src={"/suitcase.svg"}
            alt="Suitcase"
            width={200}
            height={161}
            className="mx-auto"
          />
        </div>
      </section>
    </>
  );
}
