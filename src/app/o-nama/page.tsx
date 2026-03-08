import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { COMPANY, SITE_URL } from "@/constants/info";
import PageHero from "@/components/ui/PageHero";
import FinalCTA from "@/components/sections/FinalCTA";
import { HiCheckBadge, HiArrowRight } from "react-icons/hi2";

export const metadata: Metadata = {
  title: "O nama | 20 Godina Tradicije u PVC i ALU Stolariji",
  description:
    "PORTAL-KG Sarajevo — porodična kompanija s više od 20 godina iskustva u izradi i ugradnji PVC i ALU stolarije. Ovlašteni REHAU partner od 2008. godine.",
  alternates: { canonical: `${SITE_URL}/o-nama` },
  openGraph: {
    title: "O nama | PORTAL-KG Sarajevo",
    description:
      "Porodična kompanija s 20+ godina tradicije u PVC i ALU stolariji. Sarajevo, od 2003. godine.",
    url: `${SITE_URL}/o-nama`,
  },
};

const VALUES = [
  {
    title: "Preciznost",
    description:
      "Svaki rez, svaka ugradnja — radimo s milimetarskom preciznošću jer vaš dom to zaslužuje.",
  },
  {
    title: "Porodična odgovornost",
    description:
      "Porodična smo firma od prvog dana. Iza svakog projekta stoji naše ime i naša reputacija.",
  },
  {
    title: "Transparentnost",
    description:
      "Nema skrivenih troškova, nema izgovora. Ono što potpišete, to i dobijete — u roku i kvalitetu.",
  },
  {
    title: "Stalno usavršavanje",
    description:
      "Naši majstori prolaze godišnje certifikacijske obuke. Pratimo sve inovacije u stolariji i primjenjujemo ih.",
  },
] as const;

const TEAM_MEMBERS = [
  {
    name: "Menadžer projekata",
    role: "Koordinacija i komunikacija s klijentima",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    imageAlt: "Menadžer projekata u PORTAL-KG Sarajevo",
  },
  {
    name: "Glavni projektant",
    role: "Tehnički dizajn i specifikacije",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80",
    imageAlt: "Glavni projektant u PORTAL-KG Sarajevo",
  },
  {
    name: "Voditelj montaže",
    role: "Ugradnja i kontrola kvaliteta",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&q=80",
    imageAlt: "Voditelj montaže u PORTAL-KG Sarajevo",
  },
] as const;

const CERTIFICATIONS = [
  "Ovlašteni REHAU partner — od 2008. godine",
  "ISO 9001:2015 — sistem upravljanja kvalitetom",
  "Energetski certifikovani sistemi klase A",
  "CE certifikat za sve ugrađene produkte",
  "Obuka i certifikacija montažera svake godine",
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Tradicija preciznosti od 2003. godine"
        subtitle="O nama"
        description="Porodična kompanija koja gradi reputaciju svaki dan, projekt po projekt."
        image="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600&q=80"
        imageAlt="Stručni tim PORTAL-KG Sarajevo u radionici — izrada PVC i ALU stolarije"
        breadcrumbs={[{ label: "O nama" }]}
      />

      {/* Story section */}
      <section className="section-padding bg-white" aria-labelledby="story-heading">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div>
              <p className="text-sm font-semibold tracking-widest uppercase text-brand-500 mb-3">
                Naša priča
              </p>
              <h2
                id="story-heading"
                className="font-display text-4xl sm:text-5xl font-bold text-zinc-900 leading-tight"
              >
                Počeli smo mali.{" "}
                <span className="text-brand-500">Ostali smo porodični.</span>
              </h2>
              <div className="mt-6 space-y-4 text-zinc-500 leading-relaxed">
                <p>
                  PORTAL-KG je osnovan 2003. godine u Sarajevu s jednom jasnom
                  vizijom: pružiti klijentima stolariju koja traje, uz uslugu
                  koja se pamti. Počeli smo kao mali obrt s tri radnika —
                  danas imamo tim od petnaest stručnjaka, ali isti etos ostaje
                  nepromijenjen.
                </p>
                <p>
                  2008. godine postajemo ovlašteni REHAU partner — potvrda da
                  naši standardi zadovoljavaju najstroža kriterija svjetskog
                  lidera u PVC sistemima. Od tada, svaki prozor koji izađe iz
                  naše radionice nosi REHAU certifikat kvaliteta.
                </p>
                <p>
                  Danas, s više od 2000 realizovanih projekata, PORTAL-KG je
                  synonym za pouzdanost u Sarajevu. Klijenti koji su nam
                  vjerovali 2003. godine vraćaju se po roletne i ograde.
                  Njihova djeca nas zovu za stolariju novih kuća. To je naš
                  najvažniji KPI.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4] col-span-1">
                <Image
                  src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=600&q=80"
                  alt="Radionica PORTAL-KG Sarajevo — izrada PVC stolarije"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-4">
                <div className="relative rounded-2xl overflow-hidden aspect-square">
                  <Image
                    src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&q=80"
                    alt="Moderna kuća s PORTAL-KG stolarijom — rezultat projekta"
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="bg-brand-500 rounded-2xl p-6 text-white flex flex-col justify-center">
                  <p className="font-display text-4xl font-bold">2003.</p>
                  <p className="text-brand-100 text-sm mt-1">
                    Osnivanje kompanije u Sarajevu
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-zinc-50" aria-labelledby="values-heading">
        <div className="container-wide">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-semibold tracking-widest uppercase text-brand-500 mb-3">
              Naše vrijednosti
            </p>
            <h2
              id="values-heading"
              className="font-display text-4xl font-bold text-zinc-900"
            >
              Principi koji nas vode svaki dan
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="bg-white rounded-2xl border border-zinc-100 p-7 shadow-sm"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center mb-5">
                  <span className="w-3 h-3 rounded-full bg-brand-500" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg font-bold text-zinc-900 mb-2">
                  {v.title}
                </h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding bg-white" aria-labelledby="cert-heading">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm font-semibold tracking-widest uppercase text-brand-500 mb-3">
                Certifikati i partneri
              </p>
              <h2
                id="cert-heading"
                className="font-display text-4xl font-bold text-zinc-900 leading-tight mb-6"
              >
                Kvalitet koji se dokazuje,{" "}
                <span className="text-brand-500">ne samo obećava</span>
              </h2>
              <p className="text-zinc-500 leading-relaxed mb-8">
                Svake godine prolazimo vanjske audite i certifikacijske procese
                koji potvrđuju da naši standardi nisu samo marketinška priča —
                već mjerljiva realnost.
              </p>
              <ul className="space-y-3" role="list">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert} className="flex items-center gap-3">
                    <HiCheckBadge
                      className="w-5 h-5 text-brand-500 flex-shrink-0"
                      aria-hidden="true"
                    />
                    <span className="text-sm font-medium text-zinc-700">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-xl shadow-zinc-200/60">
              <Image
                src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=900&q=80"
                alt="Certifikati i standardi kvaliteta PORTAL-KG Sarajevo — REHAU partner"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding bg-zinc-50" aria-labelledby="team-heading">
        <div className="container-wide">
          <div className="text-center max-w-xl mx-auto mb-14">
            <p className="text-sm font-semibold tracking-widest uppercase text-brand-500 mb-3">
              Naš tim
            </p>
            <h2
              id="team-heading"
              className="font-display text-4xl font-bold text-zinc-900"
            >
              Ljudi iza svakog projekta
            </h2>
            <p className="mt-4 text-zinc-500">
              Iskusni stručnjaci koji kombinuju zanatsko znanje s modernim
              tehnikama i alatima.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {TEAM_MEMBERS.map((member) => (
              <div key={member.name} className="text-center">
                <div className="relative w-28 h-28 mx-auto mb-4 rounded-full overflow-hidden ring-4 ring-brand-50">
                  <Image
                    src={member.image}
                    alt={member.imageAlt}
                    fill
                    sizes="112px"
                    className="object-cover object-top"
                  />
                </div>
                <p className="font-semibold text-zinc-900">{member.name}</p>
                <p className="text-sm text-zinc-500 mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="bg-zinc-900 py-16" aria-label="Statistike kompanije">
        <div className="container-wide">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {[
              { value: "2003.", label: "Godina osnivanja" },
              { value: "20+", label: "Godina iskustva" },
              { value: "2000+", label: "Realizovanih projekata" },
              { value: "15+", label: "Članova tima" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-4xl font-bold text-white">{stat.value}</p>
                <p className="mt-1 text-sm text-zinc-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA to services */}
      <section className="section-padding bg-white" aria-label="Poziv na usluge">
        <div className="container-tight text-center">
          <h2 className="font-display text-3xl font-bold text-zinc-900 mb-4">
            Upoznajte naše usluge
          </h2>
          <p className="text-zinc-500 mb-8">
            Od PVC prozora do aluminijskih ograda — kompletan asortiman po vašoj mjeri.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/usluge"
              className="inline-flex items-center gap-2 px-8 py-4 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-lg transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-500/25"
            >
              Pogledajte sve usluge
              <HiArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              href="/kontakt"
              className="inline-flex items-center gap-2 px-8 py-4 bg-zinc-100 hover:bg-zinc-200 text-zinc-800 font-semibold rounded-lg transition-all hover:-translate-y-0.5"
            >
              Kontaktirajte nas
            </Link>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
