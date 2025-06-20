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
} from "@/components/ui/accordion-edit";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import OurServices from "@/components/our-services";
import Guide from "@/components/guide";
import ServiceRequestForm from "@/components/service-request-form";
import Cta from "@/components/cta";
import WhatWeDo from "@/components/what-we-do";
import Link from "next/link";
import { useState } from "react";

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

export default function Home() {
  const fullText = [
    `At Ornate, we believe that every child is uniquely brilliant, and every mind deserves compassionate, personalized care. Whether your child is autistic, neurodivergent, or navigating the challenges of a mental health disorder, we are here to walk alongside your family with understanding, expertise, and unwavering support.`,
    `This work is deeply personal to me. Ornate was founded with a clear mission: to create a safe, inclusive space where children and adolescents can thrive where their voices are heard, their needs are met, and their strengths are celebrated. We know that progress looks different for every individual, and we honor that journey through evidence-based, child-centered, and culturally sensitive care.`,
    `Our dedicated team of clinicians and therapists are highly trained and genuinely passionate about helping each child reach their fullest potential. We provide early intervention, behavioral therapy and referral, mental health counseling, and family support tailored to your child's developmental and emotional needs.`,
    `Thank you for trusting us with your child's care. We are honored to be part of their story and committed to helping them grow, flourish, and live meaningful lives.`,
  ];

  const [open, setOpen] = useState(false);
  return (
    <div className="w-full">
      <section className="bg-[#FCECFC] font-sans flex flex-col items-center px-4 sm:px-8 lg:px-16 py-10 sm:py-14">
        {/* Hero row: text + image */}
        <div className="flex container flex-col lg:flex-row gap-8 lg:gap-24 w-full max-w-7xl">
          {/* Text block */}
          <div className="flex flex-col gap-6 text-center sm:mt-5 lg:text-left lg:flex-1">
            <h1 className="font-extrabold text-4xl sm:text-5xl lg:text-7xl">
              Helping You Access the Care You Deserve
            </h1>
            <p className="font-normal font-lato text-lg sm:text-xl lg:text-2xl">
              We help your loved one get the support they need by providing
              expert evaluations and guidance. Our experts help your loved ones
              get the care they need without stress or confusion.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-7 justify-center items-center lg:justify-start">
              <Link href="/service-request">
                <Button variant="default" className="capitalize font-semibold">
                  get started
                </Button>
              </Link>
              <Link href="/about">
                <Button
                  variant="outline"
                  className="capitalize font-semibold text-[#4B546D] w-fit"
                >
                  learn how it works
                </Button>
              </Link>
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
          <div className="flex flex-row items-center gap-3 mb-4">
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
      <section className="sm:flex-row flex flex-col pb-14 pt-12 px-4 sm:px-8 lg:px-16 sm:gap-36 gap-24">
        <div className="flex flex-col container mt-9 gap-24">
          <SectionTitle
            section="about us"
            title="Transforming Lives Through Care"
          />
          <div className="border border-[#E2E2E2] flex flex-col sm:flex-row gap-5 rounded-2xl sm:w-xl p-5">
            <div className="min-w-52 relative min-h-72 rounded-xl">
              <Image
                alt="Founder"
                src="/founder.jpeg"
                fill
                className="object-cover rounded-xl"
              />
            </div>
            <div className="flex flex-col gap-5 text-left">
              <h1 className="capitalize font-sans font-medium text-xl text-[#222222]">
                Welcome Message from Our Founder
              </h1>
              {/* show only first paragraph */}
              <p className="font-inter font-normal text-sm text-[#909090]">
                {fullText[0]}
              </p>

              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <p
                    // variant="default"
                    className="p-0 text-sm text-[#E139D6] cursor-pointer hover:underline"
                  >
                    View More
                  </p>
                </DialogTrigger>
                <DialogContent className="max-w-lg">
                  <DialogHeader>
                    <DialogTitle>Message from Our Founder</DialogTitle>
                    <DialogDescription>{fullText[0]}</DialogDescription>
                  </DialogHeader>

                  {/* multi‐paragraph content in its own container */}
                  <div className="space-y-4 mt-4 font-inter text-sm text-[#909090]">
                    {fullText.slice(1).map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>

                  <DialogFooter>
                    <Button onClick={() => setOpen(false)}>Close</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <div>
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
          <div className="grid grid-cols-1 gap-12">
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

      <WhatWeDo />
      <OurServices />
      <Guide />

      <section className="flex flex-col p-8 sm:p-16 gap-12 bg-[#F8F8F8]">
        <SectionTitle section="reviews" title="What Our Clients Say" />
        <div className="p-8 sm:p-0">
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
                      <p className="font-manrope font-normal text-sm">
                        {review}
                      </p>
                    </div>
                    <div className="w-full bg-[#F8D3F6] px-10 py-3 flex gap-3 items-center rounded-b-xl">
                      <Image
                        alt="Profile"
                        src={profile}
                        width={40}
                        height={40}
                      />
                      <p className="font-inter font-medium text-xl">{name}</p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious variant={"black"} />
            <CarouselNext variant={"black"} />
          </Carousel>
        </div>
      </section>

      <section className="px-4 sm:px-8 lg:px-16 py-12 sm:py-16 flex flex-col gap-12 bg-white">
        <h1 className="font-sans font-bold text-2xl sm:text-3xl md:text-4xl text-center">
          Get started in 5 easy steps
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left image panel */}
          <div
            className="bg-center bg-cover bg-no-repeat w-full lg:w-1/2 p-6 sm:p-10 lg:p-12 flex flex-col justify-between rounded-xl min-h-[200px] sm:min-h-[400px] lg:min-h-[500px]"
            style={{ backgroundImage: "url('/home-bg-4.png')" }}
          >
            <Button className="w-fit" variant="black">
              How It Works
            </Button>
            <h1 className="font-sans font-medium text-3xl sm:text-4xl lg:text-5xl mt-4">
              Flexible Booking, Your Way
            </h1>
          </div>

          {/* Right steps panel */}
          <div className="w-full lg:w-1/2 grid grid-cols-1 gap-10 lg:-ms-14">
            {steps.map(({ title, description }, index) => (
              <div
                key={index}
                className="flex sm:flex-row flex-col items-start gap-6"
              >
                <Button
                  variant="black"
                  className="rounded-full size-12 sm:size-14"
                >
                  {index + 1}
                </Button>
                <div className="flex flex-col gap-1">
                  <h2 className="font-sans font-normal text-xl sm:text-2xl">
                    {title}
                  </h2>
                  <p className="font-inter font-normal text-sm sm:text-base text-black/80">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center max-w-2xl self-center font-sans text-base sm:text-lg text-black/80 px-2">
          We respect your time and your journey. Our process is smooth, secure,
          and focused on making sure you feel confident every step of the way.
        </p>
      </section>

      <section className="px-4 sm:px-8 lg:px-16 py-12 sm:py-12 flex flex-col gap-5 sm:gap-12">
        <div className="flex flex-col lg:flex-row gap-12 items-start">
          <Image
            src="/faq-bg.svg"
            alt="FAQ"
            width={576}
            height={584}
            className="w-full max-w-md self-center"
          />
          <div className="flex flex-col gap-9 w-full">
            <SectionTitle section="FAQS" title="Your Questions Answered" />
            <Accordion
              type="single"
              collapsible
              className="w-full max-w-xl gap-3"
            >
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

        <div className="px-4 py-3 rounded-xl bg-[#F8D3F6] font-inter font-semibold text-base sm:text-lg max-w-xl self-center text-center">
          Insurance we accept – MA, Ucare, BCBS, Health Partners.
        </div>
      </section>

      <ServiceRequestForm />
      <Cta />
    </div>
  );
}
