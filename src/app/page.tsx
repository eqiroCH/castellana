import type { Metadata } from "next";
import { Hero } from "@/components/hero/Hero";
import { Stock } from "@/components/home/Stock";
import { Import } from "@/components/home/Import";
import { Commission } from "@/components/home/Commission";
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
      <Import />
      <Commission />
      <Family />
      <Visit />
    </>
  );
}
