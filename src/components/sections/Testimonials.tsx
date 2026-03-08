"use client";

import { motion, type Variants } from "framer-motion";
import { HiStar } from "react-icons/hi2";

const TESTIMONIALS = [
  {
    id: "1",
    name: "Amira Hadžić",
    location: "Ilidža, Sarajevo",
    initials: "AH",
    color: "bg-sky-100 text-sky-700",
    rating: 5,
    text: "Odlična ekipa od prve do zadnje minute. Izmjera, ponuda i ugradnja — sve prošlo glatko i u roku. Prozori su fenomenalni, kuća se za 30% manje hladi. Toplo preporučujem!",
    product: "PVC prozori — REHAU",
  },
  {
    id: "2",
    name: "Mirza Kovačević",
    location: "Novo Sarajevo",
    initials: "MK",
    color: "bg-emerald-100 text-emerald-700",
    rating: 5,
    text: "Zamijenili smo sva vrata i prozore na kući. Portal-KG su bili profesionalni, uredni i precizni. Cijene su fer, a kvalitet nadmašuje očekivanja. Definitivno naručujemo opet.",
    product: "PVC i ALU stolarija",
  },
  {
    id: "3",
    name: "Selma Begić",
    location: "Centar, Sarajevo",
    initials: "SB",
    color: "bg-violet-100 text-violet-700",
    rating: 5,
    text: "Roletne i komarnici na stanu su savršeni. Montaža je trajala svega nekoliko sati a rezultat je profesionalan. Buka sa ulice se drastično smanjila. Hvala Portal-KG timu!",
    product: "Roletne i komarnici",
  },
  {
    id: "4",
    name: "Đorđe Petrović",
    location: "Vogošća, Sarajevo",
    initials: "ĐP",
    color: "bg-amber-100 text-amber-700",
    rating: 5,
    text: "Aluminijska ograda na terasi je napravila veliku razliku. Dizajn je moderan, materijal čvrst i ne hrđa. Cijena je bila u skladu s ponudom — bez skrivenih troškova. Preporučujem!",
    product: "ALU ograda — terasa",
  },
  {
    id: "5",
    name: "Lejla Muratović",
    location: "Hadžići, Sarajevo",
    initials: "LM",
    color: "bg-rose-100 text-rose-700",
    rating: 5,
    text: "Naručili smo ALU klizna vrata za dnevni boravak. Ekipa je bila ljubazna, tačna i jako pažljiva. Vrata funkcionišu odlično, izgled je elegantan. Svaka preporuka!",
    product: "ALU klizna vrata",
  },
  {
    id: "6",
    name: "Haris Zukić",
    location: "Stari Grad, Sarajevo",
    initials: "HZ",
    color: "bg-teal-100 text-teal-700",
    rating: 5,
    text: "Sarađivali smo s Portal-KG na renovaciji poslovnog prostora. Isporučili su na vrijeme, montaža je bila čista i brza. Ured izgleda fantastično. Sigurno ćemo nastaviti saradnju.",
    product: "ALU fasada — poslovni prostor",
  },
] as const;

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`Ocjena: ${rating} od 5 zvjezdica`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <HiStar
          key={i}
          className={`w-4 h-4 ${i < rating ? "text-amber-400" : "text-zinc-200"}`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      className="section-padding bg-zinc-50"
      aria-labelledby="testimonials-heading"
    >
      <div className="container-wide">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-sm font-semibold tracking-widest uppercase text-brand-500 mb-3">
            Mišljenja klijenata
          </p>
          <h2
            id="testimonials-heading"
            className="font-display text-4xl sm:text-5xl font-bold text-zinc-900 leading-tight"
          >
            Šta kažu naši{" "}
            <span className="text-brand-500">zadovoljni klijenti</span>
          </h2>
          {/* Aggregate rating */}
          <div className="mt-5 flex items-center justify-center gap-3">
            <StarRating rating={5} />
            <span className="text-sm font-semibold text-zinc-700">
              4.9 / 5
            </span>
            <span className="text-sm text-zinc-400">— 87 recenzija</span>
          </div>
        </motion.div>

        {/* Cards grid */}
        <motion.div
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {TESTIMONIALS.map((t) => (
            <motion.article
              key={t.id}
              variants={cardVariants}
              className="bg-white rounded-2xl border border-zinc-100 p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex flex-col"
            >
              {/* Stars + product */}
              <div className="flex items-center justify-between mb-4">
                <StarRating rating={t.rating} />
                <span className="text-xs font-medium text-zinc-400 bg-zinc-50 px-2.5 py-1 rounded-full border border-zinc-100">
                  {t.product}
                </span>
              </div>

              {/* Quote */}
              <blockquote className="flex-1">
                <p className="text-sm text-zinc-600 leading-relaxed">
                  &ldquo;{t.text}&rdquo;
                </p>
              </blockquote>

              {/* Author */}
              <div className="mt-5 pt-5 border-t border-zinc-100 flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${t.color}`}
                  aria-hidden="true"
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-zinc-800">{t.name}</p>
                  <p className="text-xs text-zinc-400">{t.location}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Bottom social proof bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 flex flex-wrap justify-center gap-x-10 gap-y-4 text-sm text-zinc-500"
        >
          {[
            "Preko 2000 zadovoljnih klijenata",
            "Prosječna ocjena 4.9/5",
            "Aktivan od 2003. godine",
            "Sarajevo i okolina",
          ].map((item) => (
            <span key={item} className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-brand-400" aria-hidden="true" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
