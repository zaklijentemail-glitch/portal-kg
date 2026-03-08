"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import {
  HiSparkles,
  HiWrenchScrewdriver,
  HiShieldCheck,
  HiClock,
  HiCurrencyEuro,
  HiUserGroup,
} from "react-icons/hi2";

const REASONS = [
  {
    icon: HiSparkles,
    title: "REHAU premium profili",
    description:
      "Koristimo isključivo originalne REHAU PVC i ALU profile — svjetskog lidera u kvalitetu stolarije. Svaki profil nosi certifikat o energetskoj efikasnosti.",
  },
  {
    icon: HiWrenchScrewdriver,
    title: "Izrada i ugradnja u vlastitom aranžmanu",
    description:
      "Od izmjere do ugradnje — sve radimo sami. Nema posrednika, nema preprodaje. Kontrolišemo svaki korak i garantujemo rezultat.",
  },
  {
    icon: HiShieldCheck,
    title: "Pisana garancija na svaki proizvod",
    description:
      "Svaki naš proizvod dolazi s pisanom garancijom i besplatnim servisnim posjetama u garantnom roku. Vaše zadovoljstvo je naša odgovornost.",
  },
  {
    icon: HiClock,
    title: "Poštujemo dogovorene rokove",
    description:
      "Naša reputacija grade se na pouzdanosti. Isporuku i ugradnju uvijek realizujemo u dogovorenom roku — bez izgovora i iznenađenja.",
  },
  {
    icon: HiCurrencyEuro,
    title: "Transparentne cijene bez skrivenih troškova",
    description:
      "Ponuda koju dobijete je finalna cijena. Nema naknadnih naknada, nema iznenađenja na fakturi. Ono što potpišete, to i platite.",
  },
  {
    icon: HiUserGroup,
    title: "Besplatna izmjera i konsultacije",
    description:
      "Naš stručni tim dolazi na vašu lokaciju, izmjeri sve tačno i savjetuje vas o najboljim rješenjima — potpuno besplatno i bez obaveza.",
  },
] as const;

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function WhyUs() {
  return (
    <section
      className="section-padding bg-white overflow-hidden"
      aria-labelledby="whyus-heading"
    >
      <div className="container-wide">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-end mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
          >
            <p className="text-sm font-semibold tracking-widest uppercase text-brand-500 mb-3">
              Zašto baš mi
            </p>
            <h2
              id="whyus-heading"
              className="font-display text-4xl sm:text-5xl font-bold text-zinc-900 leading-tight text-balance"
            >
              Kvalitet koji se vidi.{" "}
              <span className="text-brand-500">Rok koji se poštuje.</span>
            </h2>
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="text-zinc-500 leading-relaxed lg:mb-1"
          >
            Svaki klijent koji nam pokloni povjerenje postaje dio naše
            referentne liste. Preko 2000 ugrađenih projekata u Sarajevu i
            okolini govori više od svake reklame.
          </motion.p>
        </div>

        {/* Grid + Image */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          {/* Reasons grid — 3 cols on left */}
          <motion.div
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.09 } } }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-5"
          >
            {REASONS.map((reason) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.title}
                  variants={cardVariants}
                  className="group p-6 rounded-2xl border border-zinc-100 bg-zinc-50 hover:bg-white hover:border-brand-100 hover:shadow-lg hover:shadow-zinc-200/60 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center mb-4 group-hover:bg-brand-100 transition-colors">
                    <Icon className="w-5 h-5 text-brand-500" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-zinc-900 text-sm leading-snug mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    {reason.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Image — right side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 lg:sticky lg:top-28"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[3/4] shadow-2xl shadow-zinc-300/40">
              <Image
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80"
                alt="Stručni monter ugrađuje PVC prozore — PORTAL-KG Sarajevo"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/60 via-transparent to-transparent" />
              {/* Caption */}
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="font-display text-xl font-bold leading-snug">
                  Stručna ugradnja s garancijom
                </p>
                <p className="text-sm text-zinc-300 mt-1">
                  Naši montažeri prolaze kontinuiranu obuku i certifikaciju
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
