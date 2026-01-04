import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Cta() {
  return (
    <>
      {/* First CTA */}
      <section className="container mx-auto px-4 sm:px-8 lg:px-16 py-0 sm:py-5 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
        {/* Text */}
        <div className="flex flex-col gap-5 text-center sm:text-left">
          <h1 className="font-sans font-medium text-3xl sm:text-4xl lg:text-5xl">
            Let’s Make the First Move Together
          </h1>
          <p className="font-inter text-base sm:text-lg">
            Whether you’re a caregiver, clinic, or provider, we’re ready when
            you are. Book a session, ask a question, or just reach out. We’re
            here to support you every step of the way.
          </p>
          <Link href={"/service-request"}>
            <Button className="w-fit mt-6 sm:mt-8" variant="default">
              Get Started
              <Image
                src="/arrow-right.svg"
                alt="Arrow Right"
                width={24}
                height={24}
                className="inline-block ml-2"
              />
            </Button>
          </Link>
        </div>

        {/* Image */}
        <div className="w-full flex justify-center lg:justify-end">
          <Image
            src="/home-bg-6.webp"
            alt="Illustration"
            width={595}
            height={274}
            className="w-full max-w-sm sm:max-w-md lg:max-w-none"
          />
        </div>
      </section>

      {/* Hiring CTA */}
      <section className="px-4 sm:px-8 lg:px-16 py-12 sm:py-16">
        <div className="bg-[#E139D6] rounded-xl flex flex-col-reverse lg:flex-row items-center gap-8 lg:gap-16 p-6 sm:p-10 lg:p-16">
          {/* Text */}
          <div className="text-white flex-1 flex flex-col gap-4 text-center sm:text-left">
            <h2 className="font-sans font-medium text-2xl sm:text-3xl lg:text-5xl">
              Want to work with us?
            </h2>
            <p className="font-inter text-base sm:text-lg">
              We’re always open to passionate professionals who care about
              mental health and supporting children with neurodevelopmental
              disorders. Send your resume to email@ornate.com — we’d love to
              hear from you.
            </p>
            <Link href="/contact">
              <Button className="w-fit mt-4" variant="white">
                Shoot us an email
              </Button>
            </Link>
          </div>

          {/* Illustration */}
          <div className="flex justify-center lg:justify-end flex-1">
            <Image
              src="/suitcase.svg"
              alt="Suitcase"
              width={200}
              height={161}
              className="w-20 sm:w-24 md:w-32 lg:w-auto"
            />
          </div>
        </div>
      </section>
    </>
  );
}
