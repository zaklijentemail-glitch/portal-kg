"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  GALLERY_ITEMS,
  GALLERY_CATEGORIES,
  type GalleryCategory,
  type GalleryItem,
} from "@/constants/gallery";
import { HiArrowRight } from "react-icons/hi2";

interface GalleryGridProps {
  /** Show a capped preview (first N items, no filter bar, with "View all" CTA) */
  preview?: boolean;
  /** How many items to show in preview mode */
  previewCount?: number;
}

export default function GalleryGrid({
  preview = false,
  previewCount = 6,
}: GalleryGridProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("Sve");

  const items: readonly GalleryItem[] = preview
    ? GALLERY_ITEMS.slice(0, previewCount)
    : activeCategory === "Sve"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      className="section-padding bg-white"
      aria-labelledby="gallery-grid-heading"
    >
      <div className="container-wide">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-semibold tracking-widest uppercase text-brand-500 mb-2">
              Realizovani projekti
            </p>
            <h2
              id="gallery-grid-heading"
              className="font-display text-3xl sm:text-4xl font-bold text-zinc-900"
            >
              Naši radovi govore za nas
            </h2>
          </div>

          {/* Category filter — only on full gallery */}
          {!preview && (
            <nav aria-label="Filteri galerije" className="shrink-0">
              <ul className="flex flex-wrap gap-2" role="list">
                {GALLERY_CATEGORIES.map((cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => setActiveCategory(cat)}
                      aria-pressed={activeCategory === cat}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                        activeCategory === cat
                          ? "bg-brand-500 border-brand-500 text-white shadow-sm"
                          : "bg-zinc-50 border-zinc-200 text-zinc-600 hover:border-brand-300 hover:text-brand-600"
                      }`}
                    >
                      {cat}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 md:grid-cols-4 auto-rows-[220px] gap-4"
        >
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className={`relative rounded-2xl overflow-hidden group ${item.span}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-zinc-900/0 group-hover:bg-zinc-900/50 transition-colors duration-300 flex items-end p-4 opacity-0 group-hover:opacity-100">
                  <div>
                    <span className="inline-block px-2 py-0.5 bg-brand-500 text-white text-xs font-semibold rounded mb-1">
                      {item.category}
                    </span>
                    <p className="text-sm text-white font-medium leading-snug">
                      {item.alt}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* CTA row */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-sm text-zinc-400 text-center sm:text-left">
            {preview
              ? "Ovo je samo dio naše referentne liste — pogledajte sve radove u galeriji."
              : "Za detaljniju referentnu listu kontaktirajte nas direktno."}
          </p>
          {preview ? (
            <Link
              href="/galerija"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-lg transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-500/25 whitespace-nowrap"
            >
              Pogledajte cijelu galeriju
              <HiArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          ) : (
            <Link
              href="/kontakt"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-lg transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-500/25 whitespace-nowrap"
            >
              Zatražite referentnu listu
              <HiArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
