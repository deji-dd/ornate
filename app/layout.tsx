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
import Head from "next/head";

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
      <Head>
        <link rel="icon" href="/favicon_ico/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/favicon_ico/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon_ico/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon_ico/favicon-16x16.png"
        />
        <link rel="manifest" href="/favicon_ico/site.webmanifest" />
        <meta name="theme-color" content="#ffffff" />
      </Head>
      <body className="w-full max-w-[1440px] flex flex-col justify-center items-center mx-auto">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
