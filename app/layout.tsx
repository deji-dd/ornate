import type { Metadata } from "next";
import {
  Fascinate_Inline,
  DM_Sans,
  Lato,
  Abril_Fatface,
  Inter,
  Manrope,
} from "next/font/google";
import "./globals.css";
import Header from "@/components/header";
import type { Viewport } from "next";
import Footer from "@/components/footer";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

const fascinateInline = Fascinate_Inline({
  variable: "--font-fascinate-inline",
  subsets: ["latin"],
  weight: ["400"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400"],
});

const abrilFatface = Abril_Fatface({
  variable: "--font-abril-fatface",
  subsets: ["latin"],
  weight: ["400"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ornate",
  description: "Ornate is a mental health professional services platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fascinateInline.variable} ${dmSans.variable} ${lato.variable} ${abrilFatface.variable} ${inter.variable} ${manrope.variable} antialiased`}
    >
      <body className="w-full max-w-[1440px] flex flex-col justify-center items-center mx-auto">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
