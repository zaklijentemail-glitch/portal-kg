"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { COMPANY } from "@/constants/info";
import { HiPhone, HiArrowRight } from "react-icons/hi2";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden" aria-label="Poziv na akciju">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=1600&q=75"
          alt="Moderan interijer s velikim PVC prozorima i prirodnim svjetlom"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-900/95 via-zinc-900/85 to-brand-900/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-wide py-24 md:py-32">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-sm font-semibold tracking-widest uppercase text-brand-300 mb-4"
          >
            Vaš projekt čeka
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight text-balance"
          >
            Počnite sa besplatnom izmjerom danas
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-5 text-lg text-zinc-300 leading-relaxed"
          >
            Naš stručnjak dolazi do vas, izmjeri sve tačno i pripremi
            detaljnu ponudu — bez naknade, bez obaveza. Jednostavno nas
            pozovite ili pošaljite upit.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <Link
              href="/kontakt"
              className="inline-flex items-center gap-2 px-8 py-4 bg-brand-500 hover:bg-brand-400 text-white font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-brand-500/30 hover:-translate-y-0.5"
            >
              Zatražite ponudu
              <HiArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <a
              href={`tel:${COMPANY.contact.phonePlain}`}
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-lg border border-white/20 backdrop-blur-sm transition-all hover:-translate-y-0.5"
              aria-label={`Pozovite nas: ${COMPANY.contact.phone}`}
            >
              <HiPhone className="w-5 h-5" aria-hidden="true" />
              {COMPANY.contact.phone}
            </a>
          </motion.div>

          {/* Trust strip */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-zinc-400"
          >
            {["Besplatna izmjera", "Pisana garancija", "Rok koji se poštuje", "Sarajevo i okolina"].map((t) => (
              <span key={t} className="flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-brand-400" aria-hidden="true" />
                {t}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
