"use client";

import SectionTitle from "@/components/section-title";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { usePathname } from "next/navigation";
import Link from "next/link";

const missions = [
  {
    title: "Simplifying Access to Services",
    description:
      "We aim to remove the confusion around mental health services by providing clear guidance every step of the way. Our goal is to make the process easy to understand and stress-free for families, individuals, and providers.",
  },
  {
    title: "Supporting Every Individual with Dignity",
    description:
      "We believe every person deserves to be heard, respected, and supported with care that fits their unique needs. Our team is committed to offering personalized attention in every session.",
  },
  {
    title: "Collaborating with Care",
    description:
      "We work closely with caregivers, clinics, and agencies to ensure consistent, high-quality support. Through collaboration, we help create better outcomes for those we serve.",
  },
];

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

const solutions2 = [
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

const reviews = [
  {
    review:
      "Id nisl lacus penatibus bibendum vitae lectus et a. Lorem nulla nulla nulla faucibus amet feugiat ultricies. Posuere arcu enim et a. Lorem nulla nulla nulla faucibus amet feugiat ultricies. Posuere arcu enim.",
    name: "Queen  D.",
    profile: "/profile-placeholder.svg",
  },
  {
    review:
      "Id nisl lacus penatibus bibendum vitae lectus et a. Lorem nulla nulla nulla faucibus amet feugiat ultricies. Posuere arcu enim et a. Lorem nulla nulla nulla faucibus amet feugiat ultricies. Posuere arcu enim.",
    name: "Queen  D.",
    profile: "/profile-placeholder.svg",
  },
  {
    review:
      "Id nisl lacus penatibus bibendum vitae lectus et a. Lorem nulla nulla nulla faucibus amet feugiat ultricies. Posuere arcu enim et a. Lorem nulla nulla nulla faucibus amet feugiat ultricies. Posuere arcu enim.",
    name: "Queen  D.",
    profile: "/profile-placeholder.svg",
  },
  {
    review:
      "Id nisl lacus penatibus bibendum vitae lectus et a. Lorem nulla nulla nulla faucibus amet feugiat ultricies. Posuere arcu enim et a. Lorem nulla nulla nulla faucibus amet feugiat ultricies. Posuere arcu enim.",
    name: "Queen  D.",
    profile: "/profile-placeholder.svg",
  },
  {
    review:
      "Id nisl lacus penatibus bibendum vitae lectus et a. Lorem nulla nulla nulla faucibus amet feugiat ultricies. Posuere arcu enim et a. Lorem nulla nulla nulla faucibus amet feugiat ultricies. Posuere arcu enim.",
    name: "Queen  D.",
    profile: "/profile-placeholder.svg",
  },
  {
    review:
      "Id nisl lacus penatibus bibendum vitae lectus et a. Lorem nulla nulla nulla faucibus amet feugiat ultricies. Posuere arcu enim et a. Lorem nulla nulla nulla faucibus amet feugiat ultricies. Posuere arcu enim.",
    name: "Queen  D.",
    profile: "/profile-placeholder.svg",
  },
  {
    review:
      "Id nisl lacus penatibus bibendum vitae lectus et a. Lorem nulla nulla nulla faucibus amet feugiat ultricies. Posuere arcu enim et a. Lorem nulla nulla nulla faucibus amet feugiat ultricies. Posuere arcu enim.",
    name: "Queen  D.",
    profile: "/profile-placeholder.svg",
  },
  {
    review:
      "Id nisl lacus penatibus bibendum vitae lectus et a. Lorem nulla nulla nulla faucibus amet feugiat ultricies. Posuere arcu enim et a. Lorem nulla nulla nulla faucibus amet feugiat ultricies. Posuere arcu enim.",
    name: "Queen  D.",
    profile: "/profile-placeholder.svg",
  },
];

const steps = [
  {
    title: "Submit a Service Request",
    description:
      "Start by filling out a quick form with your name, contact details, and the services you're interested in.",
  },
  {
    title: "We Review & Respond",
    description:
      "Our team will review your request and get back to you to confirm if we're the right fit to support your needs.",
  },
  {
    title: "Fill Out the Intake Form",
    description:
      "Once we agree to move forward, you'll complete an intake form that includes important details like insurance information.",
  },
  {
    title: "Book Your Session",
    description:
      "After everything’s confirmed, you’ll receive access to book your session—online or in-person—at a time that works for you.",
  },
  {
    title: "Connect with Our Team",
    description:
      "Meet with our warm, experienced professionals and get started on a supportive care journey.",
  },
];

const routes = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "About Us", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Home() {
  const pathname = usePathname();

  return (
    <div className="w-full">
      <section className="bg-[#FCECFC] font-sans flex flex-col items-center px-4 sm:px-8 lg:px-16 py-10 sm:py-14">
        {/* Hero row: text + image */}
        <div className="flex container flex-col-reverse lg:flex-row items-center gap-8 lg:gap-24 w-full max-w-7xl">
          {/* Text block */}
          <div className="flex flex-col gap-6 text-center lg:text-left lg:flex-1">
            <h1 className="font-extrabold text-4xl sm:text-5xl lg:text-7xl">
              Helping You Access the Care You Deserve
            </h1>
            <p className="font-normal font-lato text-lg sm:text-xl lg:text-2xl">
              We help your loved one get the support they need by providing
              expert evaluations and guidance. Our experts help your loved ones
              get the care they need without stress or confusion.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-7 justify-center items-center lg:justify-start">
              <Button
                variant="default"
                className="uppercase font-semibold w-fit"
              >
                get started
              </Button>
              <Button
                variant="outline"
                className="uppercase font-semibold text-[#4B546D] w-fit"
              >
                learn how it works
              </Button>
            </div>
          </div>

          {/* Hero image */}
          <div className="w-full lg:w-auto flex justify-center lg:flex-1">
            <Image
              src="/hero-img.svg"
              alt="Hero Image"
              width={539}
              height={596}
              className="w-full max-w-sm sm:max-w-md lg:max-w-none"
            />
          </div>
        </div>

        {/* Core services */}
        <div className="mt-12 w-full max-w-7xl">
          {/* Heading */}
          <div className="flex flex-col sm:flex-row items-center gap-3 mb-4">
            <Image alt="Star" src="/star.svg" width={40} height={40} />
            <h2 className="capitalize font-abril text-2xl sm:text-3xl text-[#222222]">
              our core services
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 sm:ps-10">
            <Image
              alt="Arrow"
              src="/arrow.svg"
              width={58}
              height={37}
              className="self-start hidden sm:block"
            />
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 flex-grow">
              <div className="text-center capitalize self-end bg-[#D2EAF4] rounded-xl [box-shadow:8px_8px_0px_0px_rgba(51,51,51,1)] border border-[#000] p-4">
                Comprehensive Multidisciplinary Evaluations
              </div>
              <div className="text-center capitalize self-end bg-[#EFC48F] rounded-xl [box-shadow:8px_8px_0px_0px_rgba(51,51,51,1)] border border-[#000] p-4 px-6">
                Diagnostic Assessment
              </div>
              <div className="text-center capitalize self-end bg-[#EECFCD] rounded-xl [box-shadow:8px_8px_0px_0px_rgba(51,51,51,1)] border border-[#000] p-4">
                Mental Health Professional Services
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sm:flex-row flex flex-col pb-14 pt-28 px-4 sm:px-8 lg:px-16 sm:gap-36 gap-24">
        <div className="flex flex-col container mt-9 gap-24">
          <SectionTitle
            section="about us"
            title="Transforming Lives Through Care"
          />
          <div className="border border-[#E2E2E2] flex-col flex sm:flex-row gap-7 rounded-2xl sm:w-xl">
            <Image
              alt="Placeholder"
              src="/home-about-placeholder.svg"
              width={232}
              height={285}
              className="self-center"
            />
            <div className="p-5 flex flex-col gap-5 text-center sm:text-left">
              <h1 className="capitalize font-sans font-medium text-xl text-[#222222]">
                Welcome Message from Our Founder
              </h1>
              <p className="font-inter font-normal text-sm text-[#909090]">
                Vulputate bibendum erat morbi interdum diam sit. Eu sit dolor
                vel sodales sed nibh ut. Ac fringilla fames eget a aliquet.
                Gravida placerat viverra purus sed ac ultricies sem nulla.
              </p>
              <div className="">
                <p className="capitalize">Hedwig Cho</p>
                <p className="capitalize text-[#E139D6]">CEO, Ornate</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-9">
          <div className="bg-[#F8D3F6] capitalize p-4 sm:w-md rounded-xl">
            Our Mission
          </div>
          <div className="grid grid-cols-1 gap-12 sm:ps-12">
            {missions.map(({ title, description }, index) => (
              <div key={index} className="flex flex-col gap-3 sm:gap-0">
                <div className="flex gap-3">
                  <Image
                    alt="Star"
                    src="/home-about-star.svg"
                    width={20}
                    height={20}
                  />
                  <p className="capitalize font-sans font-medium text-2xl">
                    {title}
                  </p>
                </div>
                <p className="font-inter font-normal text-lg ps-8 sm:ps-0 text-wrap text-[#222222]/80">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        style={{ backgroundImage: "url('/home-services-bg.png')" }}
        className="w-full px-4 sm:px-8 lg:px-16 sm:gap-36 pt-4 sm:pt-16 bg-cover bg-no-repeat bg-center flex flex-col sm:flex-row gap-24"
      >
        <div className="flex flex-col sm:gap-64 gap-24">
          <Button variant={"black"} className="w-fit">
            # Services
          </Button>
          <div className="flex flex-col gap-5">
            <h1 className="font-sans text-6xl font-medium">What we do</h1>
            <p className="font-inter font-normal text-xl">
              At Ornate, we bridge the gap between families, individuals, and
              the services they need most. We specialize in:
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
                These in-depth assessments help determine eligibility for
                waivered services, offering clarity and direction for your next
                steps.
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
      {/* not responsive yet */}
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
            Whether {"you're"} a caregiver, individual, or clinic, {"we're"}{" "}
            here to guide you every step of the way.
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
            {solutions2.map(({ title, description, icon }, index) => {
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
      <section className="flex flex-col p-16 gap-12 bg-[#F8F8F8]">
        <SectionTitle section="reviews" title="What Our Clients Say" />
        <Carousel
          plugins={[
            Autoplay({
              delay: 2000,
            }),
          ]}
          opts={{
            align: "center",
            loop: true,
          }}
          className="w-full max-w-7xl self-center"
        >
          <CarouselContent>
            {reviews.map(({ review, profile, name }, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/4">
                <div className="rounded-xl flex flex-col bg-white">
                  <div className="p-10 flex flex-col gap-5">
                    <Image
                      alt="Quotes"
                      src={"/quotes.svg"}
                      width={37.5}
                      height={37.5}
                    />
                    <p className="font-manrope font-normal text-sm">{review}</p>
                  </div>
                  <div className="w-full bg-[#F8D3F6] px-10 py-3 flex gap-3 items-center rounded-b-xl">
                    <Image alt="Profile" src={profile} width={40} height={40} />
                    <p className="font-inter font-medium text-xl">{name}</p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious variant={"black"} />
          <CarouselNext variant={"black"} />
        </Carousel>
      </section>
      <section className="flex flex-col p-16 gap-12 bg-white">
        <h1 className="font-sans font-bold text-4xl text-center">
          Get started in 4 easy steps
        </h1>
        <div className="flex">
          <div
            className="bg-center bg-cover bg-no-repeat w-xl p-12 flex flex-col justify-between rounded-xl"
            style={{ backgroundImage: "url('/home-bg-4.png')" }}
          >
            <Button className="w-fit" variant={"black"}>
              How It Works
            </Button>
            <h1 className="font-sans font-medium text-5xl">
              Flexible Booking, Your Way
            </h1>
          </div>
          <div className="grid w-2xl grid-cols-1 gap-16 -ms-7">
            {steps.map(({ title, description }, index) => {
              return (
                <div key={index} className="flex gap-9">
                  <Button variant={"black"} className="rounded-full size-14">
                    {index + 1}
                  </Button>
                  <div className="flex flex-col gap-1">
                    <h2 className="font-sans font-normal text-2xl">{title}</h2>
                    <p className="font-inter font-normal text-base">
                      {description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <p className="text-center max-w-2xl self-center font-sans text-lg">
          We respect your time and your journey. Our process is smooth, secure,
          and focused on making sure you feel confident every step of the way.
        </p>
      </section>
      <section className="p-16 flex flex-col gap-24">
        <div className="flex gap-12">
          <Image src={"/faq-bg.svg"} alt="FAQ" width={576} height={584} />
          <div className="flex flex-col gap-9">
            <SectionTitle section="FAQS" title="Your Questions Answered" />
            <Accordion type="single" collapsible className="max-w-xl gap-3">
              <AccordionItem value="item-1">
                <AccordionTrigger>
                  How can I schedule an appointment?
                </AccordionTrigger>
                <AccordionContent>
                  First, fill out our service request form. After we review it
                  and confirm we’re a good fit, we’ll guide you to complete an
                  intake form and book a session that works for you.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Do you accept insurance?</AccordionTrigger>
                <AccordionContent>
                  Yes, we accept insurance but it depends on the service you are
                  looking for. We’ll collect your insurance information in the
                  intake form and verify it before your session.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>
                  What types of payment do you accept?
                </AccordionTrigger>
                <AccordionContent>
                  We accept most major credit/debit cards and insurance
                  payments. Details will be shared after your service request is
                  approved.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger>
                  Are your services confidential?
                </AccordionTrigger>
                <AccordionContent>
                  Yes, all sessions and personal information are kept completely
                  private and secure in line with HIPAA regulations.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
        <div className="p-3 rounded-xl bg-[#F8D3F6] font-inter font-semibold text-lg max-w-xl self-center">
          Insurance we accept- MA, Ucare, BCBS, Health partners.
        </div>
      </section>
      <section className="p-16">
        <div
          className="bg-cover bg-center bg-no-repeat w-full h-[926px] gap-5 rounded-xl flex flex-col p-16"
          style={{ backgroundImage: "url('/home-bg-5.png')" }}
        >
          <div className="flex flex-col gap-5 text-center">
            <h1 className="text-5xl font-medium font-sans">
              Ready To Take The First Step Toward Better Care?
            </h1>
            <p className="text-lg text-center font-inter">
              Start by filling out our request form with your name, contact
              details, and the services you’re interested in.
            </p>
          </div>
          <div className="px-24 pt-5">
            <div className="bg-white grid gap-5 mx-auto p-7 rounded-xl">
              <div className="gap-8 grid grid-cols-2">
                <div className="grid w-full max-w-sm items-center gap-1.5">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    type="text"
                    id="fullName"
                    placeholder="Enter your full name..."
                  />
                </div>
                <div className="grid w-full max-w-sm items-center gap-1.5">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    type="email"
                    id="email"
                    placeholder="Enter your email address..."
                  />
                </div>
                <div className="grid w-full max-w-sm items-center gap-1.5">
                  <Label htmlFor="tel">Phone Number</Label>
                  <Input
                    type="tel"
                    id="tel"
                    placeholder="Enter your phone number..."
                  />
                </div>
                <div className="grid w-full max-w-sm items-center gap-1.5">
                  <Label htmlFor="requestFor">Who is this request for?</Label>
                  <Input
                    type="text"
                    id="requestFor"
                    placeholder="e.g “my son”, “my client”, “myself"
                  />
                </div>
                <div className="grid w-full max-w-sm items-center gap-1.5">
                  <Label htmlFor="service">Select service interested in</Label>
                  <RadioGroup id="service" defaultValue="comfortable">
                    {[
                      "Comprehensive Multidisciplinary Evaluations (CMDE)",
                      "Qualified Service Provider (QSP) Support",
                      "Diagnostic Assessment",
                      "Mental Health Professional Services",
                      "Consulting",
                    ].map((service, index) => (
                      <div
                        key={index}
                        className="flex items-center border border-[#E2E8F0] p-3 space-x-2"
                      >
                        <RadioGroupItem value={service} id={`r${index + 1}`} />
                        <Label
                          className="cursor-pointer w-full"
                          htmlFor={`r${index + 1}`}
                        >
                          {service}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
                <div className="flex flex-col w-full max-w-sm items-start gap-1.5">
                  <Label htmlFor="additionalDetails">
                    Additional Details (optional)
                  </Label>
                  <Textarea
                    placeholder="Tell us a little more about what you need or any concerns"
                    id="additionalDetails"
                  />
                </div>
              </div>
              <Button className="w-fit self-center mx-auto" variant={"default"}>
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </section>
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
      <footer className="p-16 py-9 text-white">
        <div className="bg-[#222222] grid p-9 gap-12 rounded-xl shadow-2xl">
          <div className="flex justify-between items-center">
            <div className="flex gap-3 items-center">
              <Image
                src="/logo.svg"
                alt="Logo"
                width={58.3}
                height={48.81}
                className="w-10 sm:w-[58.3px] h-auto" // Responsive logo
              />
              <h1 className="font-fascinate text-white text-sm sm:text-base">
                OHMS
              </h1>
            </div>
            <nav className="hidden md:flex gap-3 lg:gap-5 items-center">
              {routes.map(({ name, path }) => (
                <Link
                  className="font-medium text-white text-base"
                  key={path}
                  href={path}
                >
                  {name}
                </Link>
              ))}
            </nav>
            <div className="flex gap-5">
              <Link href={"#"}>
                <Image
                  alt="Facebook"
                  src="/facebook.svg"
                  width={24}
                  height={24}
                />
              </Link>
              <Link href={"#"}>
                <Image
                  alt="Instagram"
                  src="/instagram.svg"
                  width={24}
                  height={24}
                />
              </Link>
              <Link href={"#"}>
                <Image
                  alt="Twitter"
                  src="/twitter.svg"
                  width={24}
                  height={24}
                />
              </Link>
            </div>
          </div>
          <div className="flex gap-28 mx-auto items-center justify-center">
            <p className="font-inter text-white/70 text-base">
              Copyright © Ornate Health 2025
            </p>
            <Button
              className="w-fit text-white hover:text-black"
              variant={"white-outline"}
            >
              Back to Top
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
