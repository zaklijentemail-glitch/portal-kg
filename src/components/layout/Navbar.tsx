"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { COMPANY } from "@/constants/info";
import { HiPhone, HiBars3, HiXMark } from "react-icons/hi2";

const NAV_ITEMS = [
  { label: "Početna", href: "/" },
  { label: "O nama", href: "/o-nama" },
  { label: "Usluge", href: "/usluge" },
  { label: "Galerija", href: "/galerija" },
  { label: "Kontakt", href: "/kontakt" },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-zinc-100"
          : "bg-transparent"
      }`}
    >
      <nav
        className="container-wide flex items-center justify-between h-18 md:h-20"
        aria-label="Glavna navigacija"
      >
        {/* Logo */}
        <Link
          href="/"
          className="flex flex-col leading-none group"
          aria-label={`${COMPANY.name} - Početna stranica`}
        >
          <span
            className={`font-display text-xl font-bold tracking-tight transition-colors ${
              scrolled ? "text-zinc-900" : "text-white"
            }`}
          >
            PORTAL<span className="text-brand-500">-KG</span>
          </span>
          <span
            className={`text-xs font-sans tracking-widest uppercase transition-colors ${
              scrolled ? "text-zinc-400" : "text-white/70"
            }`}
          >
            Sarajevo
          </span>
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8" role="list">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`text-sm font-medium tracking-wide transition-colors hover:text-brand-500 ${
                  scrolled ? "text-zinc-700" : "text-white/90 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={`tel:${COMPANY.contact.phonePlain}`}
            className={`flex items-center gap-2 text-sm font-medium transition-colors ${
              scrolled ? "text-zinc-700 hover:text-brand-500" : "text-white/90 hover:text-white"
            }`}
            aria-label={`Pozovite nas: ${COMPANY.contact.phone}`}
          >
            <HiPhone className="w-4 h-4" aria-hidden="true" />
            {COMPANY.contact.phone}
          </a>
          <Link
            href="/kontakt"
            className="ml-2 px-5 py-2.5 bg-brand-500 hover:bg-brand-600 text-white text-sm font-semibold rounded-lg transition-colors"
          >
            Besplatna ponuda
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className={`md:hidden p-2 rounded-lg transition-colors ${
            scrolled
              ? "text-zinc-700 hover:bg-zinc-100"
              : "text-white hover:bg-white/10"
          }`}
          aria-label={menuOpen ? "Zatvori meni" : "Otvori meni"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? (
            <HiXMark className="w-6 h-6" aria-hidden="true" />
          ) : (
            <HiBars3 className="w-6 h-6" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`md:hidden fixed inset-0 top-18 bg-white z-40 transition-transform duration-300 ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="container-wide py-8 flex flex-col gap-2">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="text-xl font-display font-semibold text-zinc-800 py-3 border-b border-zinc-100 hover:text-brand-500 transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={`tel:${COMPANY.contact.phonePlain}`}
            className="mt-6 flex items-center gap-3 text-lg font-medium text-zinc-700"
            aria-label={`Pozovite nas: ${COMPANY.contact.phone}`}
          >
            <HiPhone className="w-5 h-5 text-brand-500" aria-hidden="true" />
            {COMPANY.contact.phone}
          </a>
          <Link
            href="/kontakt"
            onClick={() => setMenuOpen(false)}
            className="mt-4 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white text-center font-semibold rounded-lg transition-colors"
          >
            Besplatna ponuda
          </Link>
        </div>
      </div>
    </header>
  );
}
