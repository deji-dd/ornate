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
    <div className="w-full sm:p-9 sm:pt-0">
      <footer className="bg-[#222222] text-white py-9 w-full sm:rounded-xl sm:shadow-xl">
        <div className="container mx-auto px-4 sm:px-8 lg:px-16 grid gap-12 rounded-xl shadow-2xl bg-[#222222] p-6 sm:p-9">
          {/* Top: logo, nav, socials */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <Image
                src="/logo.svg"
                alt="Logo"
                width={58}
                height={49}
                className="w-8 sm:w-[58px] h-auto"
              />
              <h1 className="font-fascinate text-white text-base sm:text-lg">
                OHMS
              </h1>
            </div>

            {/* Nav links */}
            <nav className="flex gap-4 lg:gap-6 flex-wrap">
              {routes.map(({ name, path }) => (
                <Link
                  key={path}
                  href={path}
                  className="font-medium text-white text-sm sm:text-base hover:underline"
                >
                  {name}
                </Link>
              ))}
            </nav>

            {/* Social icons */}
            <div className="flex gap-4">
              {["facebook", "instagram", "twitter"].map((svc) => (
                <Link key={svc} href="#">
                  <Image
                    src={`/${svc}.svg`}
                    alt={svc}
                    width={24}
                    height={24}
                    className="w-5 h-5"
                  />
                </Link>
              ))}
            </div>
          </div>

          {/* Bottom: copyright + back to top */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-inter text-white/70 text-sm sm:text-base text-center sm:text-left">
              © Ornate Health 2025
            </p>
            <Button
              className="w-fit text-white hover:text-black"
              variant="white-outline"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              Back to Top
            </Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
