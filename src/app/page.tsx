import type { Metadata } from "next";
import { COMPANY, SITE_URL } from "@/constants/info";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import About from "@/components/sections/About";
import WhyUs from "@/components/sections/WhyUs";
import Testimonials from "@/components/sections/Testimonials";
import GalleryGrid from "@/components/sections/GalleryGrid";
import Contact from "@/components/sections/Contact";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: `${COMPANY.name} | PVC i ALU Stolarija Sarajevo`,
  description:
    "Više od 20 godina iskustva u izradi i ugradnji premium PVC i ALU stolarije u Sarajevu. REHAU profili, roletne, komarnici i ograde po mjeri. Besplatna izmjera i ponuda.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: `${COMPANY.name} | PVC i ALU Stolarija Sarajevo`,
    description:
      "Više od 20 godina iskustva u izradi i ugradnji premium PVC i ALU stolarije u Sarajevu.",
    url: SITE_URL,
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <GalleryGrid preview />
      <WhyUs />
      <Testimonials />
      <Contact />
      <FinalCTA />
    </>
  );
}
