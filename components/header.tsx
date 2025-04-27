"use client";
import Image from "next/image";
import { Button } from "./ui/button";
import { usePathname } from "next/navigation";
import Link from "next/link";

export default function Header() {
  const pathname = usePathname();
  const routes = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "About Us", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];
  return (
    <header className="h-20 w-full bg-[#FCECFC] flex justify-between items-center px-6">
      <div className="flex gap-3 justify-center items-center">
        <Image src="/logo.svg" alt="Logo" width={58.3} height={48.81} />
        <h1 className="font-fascinate text-[#E139D6] text-base">OHMS</h1>
      </div>
      <div className="flex gap-5 items-center justify-center">
        {routes.map(({ name, path }) => (
          <Link key={path} href={path}>
            <Button
              variant={"nav"}
              className={`font-medium text-lg ${
                pathname === path && "bg-white"
              }`}
            >
              {name}
            </Button>
          </Link>
        ))}
      </div>

      <Button
        variant={"default"}
        className={`font-medium text-base capitalize`}
      >
        Book Appointment
      </Button>
    </header>
  );
}
