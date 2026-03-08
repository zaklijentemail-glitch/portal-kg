"use client";

import Link from "next/link";
import Image from "next/image";
import { COMPANY } from "@/constants/info";
import { HiPhone, HiArrowDown } from "react-icons/hi2";
import { motion } from "framer-motion";

const STATS = [
  { value: "20+", label: "Godina iskustva" },
  { value: "2000+", label: "Zadovoljnih klijenata" },
  { value: "REHAU", label: "Premium profili" },
  { value: "100%", label: "Po mjeri" },
] as const;

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      aria-label="Naslovna sekcija"
    >
      {/* Background image — priority for LCP */}
      <div className="absolute inset-0">
        <Image
          src="/images/pvc.webp"
          alt="Moderna arhitektura sa velikim staklenim fasadama — PVC i ALU stolarija Sarajevo"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-950/90 via-zinc-900/80 to-brand-900/70" />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
          aria-hidden="true"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container-wide pt-32 pb-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 bg-brand-500/20 border border-brand-500/30 rounded-full mb-6"
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-brand-400 animate-pulse"
              aria-hidden="true"
            />
            <span className="text-brand-300 text-xs font-semibold tracking-widest uppercase">
              Više od 20 godina tradicije — od 2003. godine
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] text-balance"
          >
            Premium{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 to-brand-400">
              PVC i ALU
            </span>{" "}
            stolarija po mjeri
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-zinc-300 leading-relaxed max-w-2xl"
          >
            Izrada i ugradnja PVC prozora i vrata, ALU bravarije, roletni,
            komarnika i ograda u Sarajevu. REHAU profili za maksimalnu
            energetsku efikasnost i dugotrajnost.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              href="/kontakt"
              className="px-8 py-4 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-brand-500/30 hover:-translate-y-0.5"
            >
              Zatražite besplatnu ponudu
            </Link>
            <a
              title={`Pozovite nas: ${COMPANY.contact.phone}`}
              href={`tel:${COMPANY.contact.phonePlain}`}
              className="px-8 py-4 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-lg border border-white/20 transition-all inline-flex items-center gap-2 hover:-translate-y-0.5 backdrop-blur-sm"
              aria-label={`Pozovite nas: ${COMPANY.contact.phone}`}
            >
              <HiPhone className="w-5 h-5" aria-hidden="true" />
              {COMPANY.contact.phone}
            </a>
          </motion.div>

          {/* Trust line */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-6 text-sm text-zinc-500"
          >
            Besplatna izmjera &bull; Garantovana ugradnja &bull;{" "}
            {COMPANY.address.city}
          </motion.p>
        </div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden"
          aria-label="Naše statistike"
        >
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-zinc-900/70 backdrop-blur-sm px-6 py-5 flex flex-col"
            >
              <span className="font-display text-3xl font-bold text-white">
                {stat.value}
              </span>
              <span className="mt-1 text-xs text-zinc-400 tracking-wide">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-xs text-zinc-500 tracking-widest uppercase">
          Scroll
        </span>
        <HiArrowDown className="w-4 h-4 text-zinc-500 animate-bounce" />
      </motion.div>
    </section>
  );
}
