import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Stock } from "@/components/home/Stock";
import { Showroom } from "@/components/home/Showroom";
import { Services } from "@/components/home/Services";
import { Family } from "@/components/home/Family";
import { Visit } from "@/components/home/Visit";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/* Section order and composition types: see DESIGN.md «Sektionsfolge». */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Stock />
      <Showroom />
      <Services />
      <Family />
      <Visit />
    </>
  );
}
