import Link from "next/link";
import { HiArrowLeft, HiPhone } from "react-icons/hi2";
import { COMPANY } from "@/constants/info";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <p className="font-display text-8xl font-bold text-zinc-100 select-none">404</p>
        <h1 className="font-display text-3xl font-bold text-zinc-900 mt-2 mb-4">
          Stranica nije pronađena
        </h1>
        <p className="text-zinc-500 leading-relaxed mb-8">
          Stranica koju tražite ne postoji ili je premještena. Provjerite URL
          adresu ili se vratite na početnu stranicu.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-lg transition-all hover:-translate-y-0.5"
          >
            <HiArrowLeft className="w-4 h-4" aria-hidden="true" />
            Povratak na početnu
          </Link>
          <a
            href={`tel:${COMPANY.contact.phonePlain}`}
            className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 text-zinc-700 font-semibold rounded-lg transition-all"
          >
            <HiPhone className="w-4 h-4" aria-hidden="true" />
            {COMPANY.contact.phone}
          </a>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {[
            { label: "Usluge", href: "/usluge" },
            { label: "Galerija", href: "/galerija" },
            { label: "O nama", href: "/o-nama" },
            { label: "Kontakt", href: "/kontakt" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-zinc-400 hover:text-brand-500 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
