"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { PiAppWindowFill, PiDoorFill } from "react-icons/pi";
import { TbFence, TbWindowMinimize } from "react-icons/tb";
import { HiArrowRight, HiSquare2Stack } from "react-icons/hi2";

const SERVICES = [
  {
    id: "pvc-stolarija",
    slug: "pvc-stolarija",
    icon: PiAppWindowFill,
    title: "PVC Stolarija",
    subtitle: "REHAU profili",
    description:
      "Prozori i vrata od premium REHAU PVC profila. Višekomorni sistemi za maksimalnu toplinsku i zvučnu izolaciju. Izrađeno po vašim mjerama.",
    features: ["5 i 6-komorni profili", "Trostruko staklo", "Antivandal brava", "RAL boje po željii"],
    accent: "from-sky-500 to-blue-600",
    bg: "bg-sky-50",
    border: "border-sky-100",
    iconBg: "bg-sky-100",
    iconColor: "text-sky-600",
    featured: true,
  },
  {
    id: "alu-stolarija",
    slug: "alu-stolarija",
    icon: PiDoorFill,
    title: "ALU Stolarija",
    subtitle: "Bravarija po mjeri",
    description:
      "Aluminijska vrata, fasade, klizni sistemi i zimski vrtovi. Elegancija i čvrstoća za stambene i poslovne objekte.",
    features: ["Klizni sistemi", "Strukturalne fasade", "Zimski vrtovi", "Požarni sistemi"],
    accent: "from-zinc-600 to-zinc-800",
    bg: "bg-zinc-50",
    border: "border-zinc-100",
    iconBg: "bg-zinc-100",
    iconColor: "text-zinc-700",
    featured: false,
  },
  {
    id: "roletne",
    slug: "roletne",
    icon: TbWindowMinimize,
    title: "Roletne",
    subtitle: "Energetska efikasnost",
    description:
      "Vanjske i unutarnje roletne koje štite od sunca, buke i hladnoće. Manualne i električne, sa ili bez integracije u stolariju.",
    features: ["Vanjske i unutarnje", "Električni pogon", "Integrisane u okvir", "Senzori vjetra/sunca"],
    accent: "from-amber-500 to-orange-600",
    bg: "bg-amber-50",
    border: "border-amber-100",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    featured: false,
  },
  {
    id: "komarnici",
    slug: "komarnici",
    icon: HiSquare2Stack,
    title: "Komarnici",
    subtitle: "Zaštita od insekata",
    description:
      "Fiksni, uvlačni i plisé komarnici za sve tipove prozora i vrata. Diskretni okviri koji ne narušavaju izgled stolarije.",
    features: ["Fiksni i uvlačni", "Plisé sistemi", "Fino sito", "Za vrata i prozore"],
    accent: "from-emerald-500 to-green-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
    iconBg: "bg-emerald-100",
    iconColor: "text-emerald-600",
    featured: false,
  },
  {
    id: "alu-ograde",
    slug: "alu-ograde",
    icon: TbFence,
    title: "ALU Ograde",
    subtitle: "Balkoni i terase",
    description:
      "Aluminijske ograde za balkone, terase i stepenice. Moderna estetika, otpornost na koroziju i minimalno održavanje.",
    features: ["Balkoni i terase", "Staklene ispune", "Inox detalji", "Prašno lakovanje"],
    accent: "from-brand-500 to-brand-700",
    bg: "bg-brand-50",
    border: "border-brand-100",
    iconBg: "bg-brand-100",
    iconColor: "text-brand-600",
    featured: false,
  },
] as const;

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Services() {
  return (
    <section
      className="section-padding bg-white"
      aria-labelledby="services-heading"
    >
      <div className="container-wide">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-brand-500 mb-3">
            Naše usluge
          </p>
          <h2
            id="services-heading"
            className="font-display text-4xl sm:text-5xl font-bold text-zinc-900 leading-tight text-balance"
          >
            Sve što vaš dom treba,{" "}
            <span className="text-brand-500">na jednom mjestu</span>
          </h2>
          <p className="mt-5 text-lg text-zinc-500 leading-relaxed">
            Od PVC prozora do aluminijskih ograda — kompletan asortiman
            stolarije i bravarije. Svaki proizvod izrađujemo po mjeri i
            ugrađujemo sa garancijom.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            const isFeatured = index === 0;

            return (
              <motion.article
                key={service.id}
                variants={cardVariants}
                className={`group relative flex flex-col rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-200/60 ${
                  service.bg
                } ${service.border} ${
                  isFeatured ? "md:col-span-2 lg:col-span-1 lg:row-span-1" : ""
                }`}
              >
                {/* Featured badge */}
                {isFeatured && (
                  <span className="absolute top-5 right-5 px-2.5 py-1 bg-white text-xs font-semibold text-brand-600 rounded-full border border-brand-100 shadow-sm">
                    Najpopularnije
                  </span>
                )}

                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl ${service.iconBg} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}
                  aria-hidden="true"
                >
                  <Icon className={`w-6 h-6 ${service.iconColor}`} />
                </div>

                {/* Text */}
                <p className="text-xs font-semibold tracking-widest uppercase text-zinc-400 mb-1">
                  {service.subtitle}
                </p>
                <h3 className="font-display text-xl font-bold text-zinc-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-sm text-zinc-500 leading-relaxed flex-1">
                  {service.description}
                </p>

                {/* Features list */}
                <ul className="mt-5 space-y-2" role="list">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-sm text-zinc-600"
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${service.accent} flex-shrink-0`}
                        aria-hidden="true"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Link */}
                <Link
                  href={`/usluge/${service.slug}`}
                  className={`mt-7 inline-flex items-center gap-2 text-sm font-semibold transition-colors ${service.iconColor} hover:gap-3`}
                  aria-label={`Saznajte više o usluzi: ${service.title}`}
                >
                  Saznajte više
                  <HiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </motion.article>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-between gap-6 p-8 rounded-2xl bg-zinc-900 text-white"
        >
          <div>
            <p className="font-display text-xl font-bold">
              Niste sigurni šta vam treba?
            </p>
            <p className="mt-1 text-sm text-zinc-400">
              Naš tim dolazi na besplatnu izmjeru i konsultacije — bez obaveza.
            </p>
          </div>
          <Link
            href="/kontakt"
            className="flex-shrink-0 px-7 py-3.5 bg-brand-500 hover:bg-brand-400 text-white font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-brand-500/30 whitespace-nowrap"
          >
            Zakažite besplatnu izmjeru
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
