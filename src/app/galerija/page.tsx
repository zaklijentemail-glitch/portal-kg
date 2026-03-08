import type { Metadata } from "next";
import { SITE_URL } from "@/constants/info";
import PageHero from "@/components/ui/PageHero";
import GalleryGrid from "@/components/sections/GalleryGrid";
import FinalCTA from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Galerija Radova | PVC i ALU Stolarija Sarajevo | PORTAL-KG",
  description:
    "Galerija realizovanih projekata PORTAL-KG Sarajevo — PVC prozori, ALU stolarija, roletne, komarnici i ograde. Pogledajte naše radove.",
  alternates: { canonical: `${SITE_URL}/galerija` },
  openGraph: {
    title: "Galerija Radova | PORTAL-KG Sarajevo",
    description:
      "Realizovani projekti PVC i ALU stolarije u Sarajevu — galerija radova.",
    url: `${SITE_URL}/galerija`,
  },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Galerija naših radova"
        subtitle="Portfolio"
        description="Svaki projekt je priča o preciznosti i povjerenju. Pogledajte dio naše referentne liste."
        image="https://images.unsplash.com/photo-1600210491369-e753d80a41f3?w=1600&q=80"
        imageAlt="Moderni stambeni objekti s PVC i ALU stolarijom — realizovani projekti PORTAL-KG"
        breadcrumbs={[{ label: "Galerija" }]}
      />

      <GalleryGrid />

      {/* Stats strip */}
      <section className="bg-zinc-900 py-14" aria-label="Statistike galerije">
        <div className="container-wide">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {[
              { value: "2000+", label: "Realizovanih projekata" },
              { value: "20+", label: "Godina iskustva" },
              { value: "5", label: "Vrsta usluga" },
              { value: "4.9/5", label: "Prosječna ocjena" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-4xl font-bold text-white">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-zinc-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
