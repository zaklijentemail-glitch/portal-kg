import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/constants/info";
import { SERVICE_DETAILS } from "@/constants/services";
import PageHero from "@/components/ui/PageHero";
import FinalCTA from "@/components/sections/FinalCTA";
import {
  HiArrowRight,
  HiCheckCircle,
} from "react-icons/hi2";

export const metadata: Metadata = {
  title: "Usluge | PVC Stolarija, ALU Bravarija, Roletne, Ograde Sarajevo",
  description:
    "Kompletan asortiman PVC i ALU stolarije u Sarajevu: prozori, vrata, roletne, komarnici i aluminijske ograde. Besplatna izmjera i ponuda.",
  alternates: { canonical: `${SITE_URL}/usluge` },
  openGraph: {
    title: "Usluge | PORTAL-KG Sarajevo",
    description:
      "PVC stolarija, ALU bravarija, roletne, komarnici i ograde — sve po mjeri u Sarajevu.",
    url: `${SITE_URL}/usluge`,
  },
};

const ACCENT_COLORS: Record<string, { bg: string; text: string; dot: string; border: string }> = {
  "pvc-stolarija": {
    bg: "bg-sky-50",
    text: "text-sky-600",
    dot: "bg-sky-500",
    border: "border-sky-100",
  },
  "alu-stolarija": {
    bg: "bg-zinc-50",
    text: "text-zinc-700",
    dot: "bg-zinc-600",
    border: "border-zinc-200",
  },
  roletne: {
    bg: "bg-amber-50",
    text: "text-amber-600",
    dot: "bg-amber-500",
    border: "border-amber-100",
  },
  komarnici: {
    bg: "bg-emerald-50",
    text: "text-emerald-600",
    dot: "bg-emerald-500",
    border: "border-emerald-100",
  },
  "alu-ograde": {
    bg: "bg-brand-50",
    text: "text-brand-600",
    dot: "bg-brand-500",
    border: "border-brand-100",
  },
};

const PROCESS_STEPS = [
  { step: "01", title: "Besplatna izmjera", desc: "Dolazimo k vama — bez naknade, bez obaveza" },
  { step: "02", title: "Ponuda u 24h", desc: "Detaljna ponuda s cijenama i rokovima" },
  { step: "03", title: "Izrada po mjeri", desc: "Precizna radionica izrada svakog elementa" },
  { step: "04", title: "Ugradnja s garancijom", desc: "Certificirani monteri, pisana garancija" },
] as const;

export default function ServicesPage() {
  const services = Object.values(SERVICE_DETAILS);

  return (
    <>
      <PageHero
        title="Sve što vaš dom treba, na jednom mjestu"
        subtitle="Naše usluge"
        description="PVC stolarija, ALU bravarija, roletne, komarnici i ograde — izrađujemo i ugrađujemo sve po vašoj mjeri."
        image="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1600&q=80"
        imageAlt="Moderna arhitektura s PVC i ALU stolarijom — PORTAL-KG Sarajevo"
        breadcrumbs={[{ label: "Usluge" }]}
      />

      {/* Services grid */}
      <section className="section-padding bg-white" aria-labelledby="services-list-heading">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold tracking-widest uppercase text-brand-500 mb-3">
              Kompletna ponuda
            </p>
            <h2
              id="services-list-heading"
              className="font-display text-4xl sm:text-5xl font-bold text-zinc-900"
            >
              Izaberite svoju uslugu
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => {
              const colors = ACCENT_COLORS[service.slug] ?? ACCENT_COLORS["pvc-stolarija"];
              const isFeatured = index === 0;
              return (
                <article
                  key={service.slug}
                  className={`group relative rounded-2xl border ${colors.border} ${colors.bg} p-8 hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-200/60 transition-all duration-300 flex flex-col ${isFeatured ? "md:col-span-2 lg:col-span-1" : ""}`}
                >
                  {isFeatured && (
                    <span className="absolute top-5 right-5 px-2.5 py-1 bg-white text-xs font-semibold text-brand-600 rounded-full border border-brand-100 shadow-sm">
                      Najpopularnije
                    </span>
                  )}
                  <p className={`text-xs font-semibold tracking-widest uppercase ${colors.text} mb-2`}>
                    {service.tagline}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-zinc-900 mb-3">
                    {service.name}
                  </h3>
                  <p className="text-sm text-zinc-500 leading-relaxed flex-1">
                    {service.intro.slice(0, 150)}...
                  </p>
                  <ul className="mt-5 space-y-1.5" role="list">
                    {service.benefits.slice(0, 3).map((b) => (
                      <li key={b.title} className="flex items-center gap-2 text-sm text-zinc-600">
                        <span className={`w-1.5 h-1.5 rounded-full ${colors.dot} flex-shrink-0`} aria-hidden="true" />
                        {b.title}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/usluge/${service.slug}`}
                    className={`mt-7 inline-flex items-center gap-2 text-sm font-semibold ${colors.text} hover:gap-3 transition-all`}
                    aria-label={`Saznajte više o usluzi: ${service.name}`}
                  >
                    Saznajte više
                    <HiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-zinc-50" aria-labelledby="process-heading">
        <div className="container-wide">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-sm font-semibold tracking-widest uppercase text-brand-500 mb-3">
              Kako radimo
            </p>
            <h2
              id="process-heading"
              className="font-display text-4xl font-bold text-zinc-900"
            >
              Od upita do ugradnje — bez stresa
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, i) => (
              <div key={step.step} className="relative bg-white rounded-2xl border border-zinc-100 p-7 shadow-sm">
                {i < PROCESS_STEPS.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-10 -right-3 w-6 h-px bg-zinc-200 z-10"
                    aria-hidden="true"
                  />
                )}
                <p className="font-display text-4xl font-bold text-zinc-100 mb-4 select-none">
                  {step.step}
                </p>
                <h3 className="font-semibold text-zinc-900 mb-2">{step.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="section-padding bg-white" aria-labelledby="why-heading">
        <div className="container-tight">
          <div className="text-center mb-12">
            <h2
              id="why-heading"
              className="font-display text-3xl font-bold text-zinc-900"
            >
              Zašto klijenti biraju PORTAL-KG
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "Ovlašteni REHAU partner od 2008. godine",
              "Više od 2000 uspješno realizovanih projekata",
              "Pisana garancija na svaki projekt",
              "Besplatna izmjera bez obaveza",
              "Transparentne cijene bez skrivenih troškova",
              "Rokovi koji se poštuju — uvijek",
              "Stručan tim s godišnjom certifikacijom",
              "Servis i podrška u garantnom roku",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 p-4 rounded-xl bg-zinc-50 border border-zinc-100">
                <HiCheckCircle className="w-5 h-5 text-brand-500 flex-shrink-0" aria-hidden="true" />
                <span className="text-sm font-medium text-zinc-700">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
