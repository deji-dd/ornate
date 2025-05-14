"use client";
import Image from "next/image";
import { Button } from "./ui/button";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";

export default function Header() {
  const pathname = usePathname();
  const routes = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header className="h-20 w-full bg-[#FCECFC] flex justify-between items-center px-4 sm:px-6">
      {/* Logo Group */}
      <div className="flex gap-3 items-center">
        <Image
          src="/logo.svg"
          alt="Logo"
          width={58.3}
          height={48.81}
          className="w-10 sm:w-[58.3px] h-auto" // Responsive logo
        />
        <h1 className="font-fascinate text-[#E139D6] text-sm sm:text-base">
          OHMS
        </h1>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex gap-3 lg:gap-5 items-center">
        {routes.map(({ name, path }) => (
          <Link key={path} href={path}>
            <Button
              variant={"nav"}
              className={`font-medium text-sm lg:text-lg ${
                pathname === path && "bg-white"
              }`}
            >
              {name}
            </Button>
          </Link>
        ))}
      </nav>

      {/* Mobile Menu (Sheet) */}
      <Sheet>
        <div className="flex items-center gap-2">
          {/* Book Appointment (hidden on mobile) */}
          <Link href="/service-request">
            <Button
              variant={"default"}
              className="hidden md:flex font-medium text-sm lg:text-base capitalize"
            >
              Book Appointment
            </Button>
          </Link>

          {/* Mobile Hamburger */}
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
        </div>

        <SheetContent side="right" className="bg-[#FCECFC] w-full max-w-xs p-0">
          <div className="flex flex-col h-full">
            {/* Mobile Header */}
            <div className="h-20 flex justify-between items-center px-6 border-b">
              <div className="flex gap-3 items-center">
                <Image src="/logo.svg" alt="Logo" width={48} height={40} />
                <h1 className="font-fascinate text-[#E139D6]">OHMS</h1>
              </div>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <X className="h-6 w-6" />
                </Button>
              </SheetTrigger>
            </div>

            {/* Mobile Navigation Links */}
            <nav className="flex-1 flex flex-col gap-2 p-6">
              {routes.map(({ name, path }) => (
                <SheetTrigger key={path} asChild>
                  <Link href={path}>
                    <Button
                      variant={"nav"}
                      className={`w-full justify-start font-medium text-lg ${
                        pathname === path && "bg-white"
                      }`}
                    >
                      {name}
                    </Button>
                  </Link>
                </SheetTrigger>
              ))}
            </nav>

            {/* Mobile Book Appointment Button */}
            <div className="p-6">
              <Link href="/service-request">
                <Button
                  variant={"default"}
                  className="w-full font-medium text-base capitalize"
                >
                  Book Appointment
                </Button>
              </Link>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
