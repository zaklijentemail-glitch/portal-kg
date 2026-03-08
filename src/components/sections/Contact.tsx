"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { COMPANY } from "@/constants/info";
import {
  HiPhone,
  HiEnvelope,
  HiMapPin,
  HiClock,
  HiCheckCircle,
} from "react-icons/hi2";

type FormState = "idle" | "submitting" | "success" | "error";

const PRODUCTS_OPTIONS = [
  "PVC prozori",
  "PVC vrata",
  "ALU stolarija",
  "Roletne",
  "Komarnici",
  "ALU ograde",
  "Ostalo",
] as const;

export default function Contact() {
  const [formState, setFormState] = useState<FormState>("idle");
  const [selectedProduct, setSelectedProduct] = useState<string>("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState("submitting");
    // Simulate submission — replace with actual API call
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setFormState("success");
  };

  return (
    <section
      className="section-padding bg-white"
      aria-labelledby="contact-heading"
    >
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left — info */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
          >
            <p className="text-sm font-semibold tracking-widest uppercase text-brand-500 mb-3">
              Kontakt
            </p>
            <h2
              id="contact-heading"
              className="font-display text-4xl sm:text-5xl font-bold text-zinc-900 leading-tight text-balance"
            >
              Zatražite{" "}
              <span className="text-brand-500">besplatnu ponudu</span>
            </h2>
            <p className="mt-5 text-zinc-500 leading-relaxed">
              Popunite formu ili nas direktno kontaktirajte — odgovaramo u roku
              od jednog radnog dana. Besplatna izmjera je naša usluga, bez
              ikakvih obaveza s vaše strane.
            </p>

            {/* Contact details */}
            <address className="mt-8 not-italic space-y-5">
              <a
                href={`tel:${COMPANY.contact.phonePlain}`}
                className="flex items-center gap-4 group"
                aria-label={`Pozovite nas na broj ${COMPANY.contact.phone}`}
              >
                <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-100 transition-colors">
                  <HiPhone className="w-5 h-5 text-brand-500" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-zinc-400 mb-0.5">Telefon</p>
                  <p className="font-semibold text-zinc-800 group-hover:text-brand-500 transition-colors">
                    {COMPANY.contact.phone}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY.contact.email}`}
                className="flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-100 transition-colors">
                  <HiEnvelope className="w-5 h-5 text-brand-500" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-zinc-400 mb-0.5">E-mail</p>
                  <p className="font-semibold text-zinc-800 group-hover:text-brand-500 transition-colors">
                    {COMPANY.contact.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center flex-shrink-0">
                  <HiMapPin className="w-5 h-5 text-brand-500" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-zinc-400 mb-0.5">Adresa</p>
                  <p className="font-semibold text-zinc-800">{COMPANY.address.full}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-brand-50 flex items-center justify-center flex-shrink-0">
                  <HiClock className="w-5 h-5 text-brand-500" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-zinc-400 mb-0.5">Radno vrijeme</p>
                  <p className="font-semibold text-zinc-800">Pon–Pet: 08:00–17:00</p>
                  <p className="text-sm text-zinc-500">Sub: 08:00–13:00</p>
                </div>
              </div>
            </address>

            {/* Map image */}
            <div className="mt-10 rounded-2xl overflow-hidden border border-zinc-100 shadow-sm aspect-[16/9] relative">
              <Image
                src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=900&q=75"
                alt="Lokacija PORTAL-KG Sarajevo — Alipašina 140, Sarajevo"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/95 backdrop-blur-sm rounded-xl px-5 py-3 shadow-lg text-center">
                  <p className="font-semibold text-zinc-900 text-sm">PORTAL-KG Sarajevo</p>
                  <p className="text-xs text-zinc-500 mt-0.5">{COMPANY.address.street}, Sarajevo</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
          >
            {formState === "success" ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-16 px-8 bg-zinc-50 rounded-2xl border border-zinc-100">
                <HiCheckCircle className="w-16 h-16 text-brand-500 mb-5" aria-hidden="true" />
                <h3 className="font-display text-2xl font-bold text-zinc-900 mb-3">
                  Hvala! Poruka je poslana.
                </h3>
                <p className="text-zinc-500 max-w-sm">
                  Kontaktiraćemo vas u roku od jednog radnog dana s prijedlogom termina za besplatnu izmjeru.
                </p>
                <button
                  onClick={() => setFormState("idle")}
                  className="mt-8 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-lg transition-colors"
                >
                  Pošalji novu poruku
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-zinc-50 rounded-2xl border border-zinc-100 p-8 space-y-5"
                noValidate
                aria-label="Forma za kontakt i zahtjev za ponudu"
              >
                <h3 className="font-display text-xl font-bold text-zinc-900 mb-6">
                  Pošaljite nam upit
                </h3>

                {/* Name + phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium text-zinc-700 mb-1.5"
                    >
                      Ime i prezime <span className="text-red-500" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Vaše ime i prezime"
                      className="w-full px-4 py-3 rounded-lg border border-zinc-200 bg-white text-zinc-900 text-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-shadow"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-medium text-zinc-700 mb-1.5"
                    >
                      Telefon <span className="text-red-500" aria-hidden="true">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="+387 6X XXX XXX"
                      className="w-full px-4 py-3 rounded-lg border border-zinc-200 bg-white text-zinc-900 text-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-shadow"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-zinc-700 mb-1.5"
                  >
                    E-mail adresa
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="vasa@email.com"
                    className="w-full px-4 py-3 rounded-lg border border-zinc-200 bg-white text-zinc-900 text-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-shadow"
                  />
                </div>

                {/* Product selector */}
                <div>
                  <fieldset>
                    <legend className="block text-sm font-medium text-zinc-700 mb-2.5">
                      Šta vas zanima?
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {PRODUCTS_OPTIONS.map((product) => (
                        <button
                          key={product}
                          type="button"
                          onClick={() =>
                            setSelectedProduct((prev) =>
                              prev === product ? "" : product
                            )
                          }
                          aria-pressed={selectedProduct === product}
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all ${
                            selectedProduct === product
                              ? "bg-brand-500 border-brand-500 text-white"
                              : "bg-white border-zinc-200 text-zinc-600 hover:border-brand-300 hover:text-brand-600"
                          }`}
                        >
                          {product}
                        </button>
                      ))}
                    </div>
                    <input type="hidden" name="product" value={selectedProduct} />
                  </fieldset>
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-zinc-700 mb-1.5"
                  >
                    Poruka / Opis projekta
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Opišite vaš prostor, dimenzije otvora, eventualne napomene..."
                    className="w-full px-4 py-3 rounded-lg border border-zinc-200 bg-white text-zinc-900 text-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent transition-shadow resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={formState === "submitting"}
                  className="w-full py-4 bg-brand-500 hover:bg-brand-600 disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-all hover:shadow-lg hover:shadow-brand-500/25 hover:-translate-y-0.5"
                >
                  {formState === "submitting" ? "Šalje se..." : "Pošalji upit — besplatno"}
                </button>

                <p className="text-center text-xs text-zinc-400">
                  Vaši podaci su zaštićeni i neće biti dijeljeni s trećim stranama.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
