"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { HiCheckBadge } from "react-icons/hi2";

const MILESTONES = [
  { year: "2003", label: "Osnivanje kompanije u Sarajevu" },
  { year: "2008", label: "Postajemo ovlašteni REHAU partner" },
  { year: "2015", label: "Proširenje na ALU bravariju i ograde" },
  { year: "2023", label: "Preko 2000 zadovoljnih klijenata" },
] as const;

const CERTIFICATIONS = [
  "Ovlašteni REHAU partner",
  "ISO 9001 sistem upravljanja kvalitetom",
  "Energetski certifikovani sistemi",
  "Garantovana ugradnja",
] as const;

export default function About() {
  return (
    <section
      className="section-padding bg-zinc-50"
      aria-labelledby="about-heading"
    >
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl shadow-zinc-300/50">
              <Image
                src="/images/Screenshot_8.png"
                alt="Moderna kuća sa velikim PVC i ALU prozorima — PORTAL-KG Sarajevo"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              {/* Overlay badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                <p className="text-xs font-semibold tracking-widest uppercase text-brand-500 mb-1">
                  Naša garancija
                </p>
                <p className="text-sm font-semibold text-zinc-800">
                  Svaki prozor i vrata isporučujemo s pisanom garancijom i
                  besplatnim servisom.
                </p>
              </div>
            </div>

            {/* Floating stats card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="absolute -top-6 -right-6 bg-brand-500 text-white rounded-2xl p-6 shadow-xl shadow-brand-500/30 hidden md:block"
            >
              <p className="font-display text-4xl font-bold">20+</p>
              <p className="text-sm text-brand-100 mt-1 leading-tight">
                godina
                <br />
                tradicije
              </p>
            </motion.div>
          </motion.div>

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-sm font-semibold tracking-widest uppercase text-brand-500 mb-3">
              O nama
            </p>
            <h2
              id="about-heading"
              className="font-display text-4xl sm:text-5xl font-bold text-zinc-900 leading-tight text-balance"
            >
              Tradicija preciznosti{" "}
              <span className="text-brand-500">od 2003. godine</span>
            </h2>
            <p className="mt-5 text-zinc-500 leading-relaxed">
              PORTAL-KG Sarajevo je porodična kompanija koja od 2003. godine
              izrađuje i ugrađuje premium PVC i ALU stolariju u Sarajevu i šire.
              Naša snaga leži u detaljima — svaki profil rezimo s milimetarskom
              preciznošću, svaka ugradnja prolazi višestruku kontrolu kvaliteta.
            </p>
            <p className="mt-4 text-zinc-500 leading-relaxed">
              Koristimo isključivo{" "}
              <strong className="text-zinc-700">REHAU profile</strong> —
              svjetskog lidera u PVC sistemima — jer vaš dom zaslužuje samo ono
              što traje. Naši prozori i vrata ne samo da izgledaju odlično, već
              smanjuju račune za grijanje i hlađenje za do 40%.
            </p>

            {/* Certifications */}
            <ul className="mt-8 space-y-3" role="list">
              {CERTIFICATIONS.map((cert) => (
                <li key={cert} className="flex items-center gap-3">
                  <HiCheckBadge
                    className="w-5 h-5 text-brand-500 flex-shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-sm font-medium text-zinc-700">
                    {cert}
                  </span>
                </li>
              ))}
            </ul>

            {/* Timeline */}
            <div className="mt-10 grid grid-cols-2 gap-4">
              {MILESTONES.map((m) => (
                <div
                  key={m.year}
                  className="bg-white rounded-xl p-4 border border-zinc-100 shadow-sm"
                >
                  <p className="font-display text-2xl font-bold text-brand-500">
                    {m.year}
                  </p>
                  <p className="mt-1 text-xs text-zinc-500 leading-snug">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
