"use client";

import { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { COMPANY } from "@/constants/info";
import { HiPhone, HiBars3, HiXMark, HiChevronRight } from "react-icons/hi2";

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
  const [mounted, setMounted] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    setMounted(true);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const mobileMenu = (
    <>
      {/* Backdrop */}
      <div
        onClick={closeMenu}
        aria-hidden="true"
        className={`fixed inset-0 z-[59] bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Sidebar Panel */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigacijski meni"
        aria-hidden={!menuOpen}
        className={`fixed inset-y-0 right-0 w-full max-w-sm z-[60] flex flex-col bg-zinc-900 transition-transform duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Decorative gradient top bar */}
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-600 via-brand-500 to-brand-400" />

        {/* Sidebar Header */}
        <div className="flex items-center justify-between px-6 h-[72px] border-b border-white/10 flex-shrink-0">
          <Link
            href="/"
            onClick={closeMenu}
            className="flex flex-col leading-none"
            aria-label={`${COMPANY.name} - Početna stranica`}
          >
            <span className="font-display text-xl font-bold tracking-tight text-white">
              PORTAL<span className="text-brand-500">-KG</span>
            </span>
            <span className="text-[10px] font-sans tracking-widest uppercase text-white/40">
              Sarajevo
            </span>
          </Link>

          <button
            onClick={closeMenu}
            className="p-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Zatvori meni"
          >
            <HiXMark className="w-6 h-6" />
          </button>
        </div>

        {/* Nav Items */}
        <nav className="flex-1 overflow-y-auto px-6 py-4" aria-label="Mobilna navigacija">
          <ul role="list" className="flex flex-col">
            {NAV_ITEMS.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={closeMenu}
                  className="group flex items-center justify-between py-4 border-b border-white/8 text-white/70 hover:text-white transition-all duration-200"
                  style={{
                    transitionDelay: menuOpen ? `${80 + i * 40}ms` : "0ms",
                    transform: menuOpen ? "translateX(0)" : "translateX(16px)",
                    opacity: menuOpen ? 1 : 0,
                  }}
                >
                  <span className="text-lg font-display font-semibold tracking-tight">
                    {item.label}
                  </span>
                  <HiChevronRight className="w-5 h-5 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200 text-brand-400" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Sidebar Footer */}
        <div className="px-6 py-8 border-t border-white/10 flex flex-col gap-4 flex-shrink-0">
          <a
            href={`tel:${COMPANY.contact.phonePlain}`}
            className="flex items-center gap-3 group"
            aria-label={`Pozovite nas: ${COMPANY.contact.phone}`}
          >
            <div className="w-11 h-11 rounded-full bg-brand-500/15 border border-brand-500/30 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-500/25 transition-colors">
              <HiPhone className="w-5 h-5 text-brand-400" aria-hidden="true" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest text-white/35">Pozovite nas</p>
              <p className="text-white font-medium">{COMPANY.contact.phone}</p>
            </div>
          </a>

          <Link
            href="/kontakt"
            onClick={closeMenu}
            className="w-full py-3.5 bg-brand-500 hover:bg-brand-600 active:bg-brand-700 text-white text-center font-semibold rounded-xl transition-colors"
          >
            Besplatna ponuda
          </Link>
        </div>
      </div>
    </>
  );

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-b border-zinc-100"
            : "bg-transparent"
        }`}
      >
        <nav
          className="container-wide flex items-center justify-between h-[72px] md:h-20"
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

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href={`tel:${COMPANY.contact.phonePlain}`}
              className={`flex items-center gap-2 text-sm font-medium transition-colors ${
                scrolled
                  ? "text-zinc-700 hover:text-brand-500"
                  : "text-white/90 hover:text-white"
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

          {/* Mobile Hamburger */}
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
            <HiBars3 className="w-6 h-6" aria-hidden="true" />
          </button>
        </nav>
      </header>

      {/* Mobile menu rendered via portal into document.body to avoid
          backdrop-filter stacking context issues from the header */}
      {mounted && createPortal(mobileMenu, document.body)}
    </>
  );
}
