"use client";

import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const routes = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "About Us", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export default function Footer() {
  return (
    <footer className="p-16 w-full py-9 text-white">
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
              <Image alt="Twitter" src="/twitter.svg" width={24} height={24} />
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
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Back to Top
          </Button>
        </div>
      </div>
    </footer>
  );
}
