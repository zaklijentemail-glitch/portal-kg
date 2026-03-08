import Link from "next/link";
import { COMPANY } from "@/constants/info";
import { HiPhone, HiEnvelope, HiMapPin } from "react-icons/hi2";
import { FaInstagram } from "react-icons/fa6";

const FOOTER_LINKS = [
  { label: "Početna", href: "/" },
  { label: "O nama", href: "/o-nama" },
  { label: "Usluge", href: "/usluge" },
  { label: "Galerija", href: "/galerija" },
  { label: "Kontakt", href: "/kontakt" },
] as const;

const SERVICES_LINKS = [
  { label: "PVC Stolarija", href: "/usluge/pvc-stolarija" },
  { label: "ALU Stolarija", href: "/usluge/alu-stolarija" },
  { label: "Roletne", href: "/usluge/roletne" },
  { label: "Komarnici", href: "/usluge/komarnici" },
  { label: "ALU Ograde", href: "/usluge/alu-ograde" },
] as const;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="bg-zinc-900 text-zinc-300"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>

      <div className="container-wide py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" aria-label={`${COMPANY.name} - Početna stranica`}>
              <span className="font-display text-2xl font-bold text-white">
                PORTAL<span className="text-brand-400">-KG</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-zinc-400 leading-relaxed">
              {COMPANY.slogan}. Kvalitet i preciznost od {COMPANY.founded}.
              godine.
            </p>
            <a
              href={COMPANY.contact.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-white transition-colors"
              aria-label="Pratite nas na Instagramu"
            >
              <FaInstagram className="w-5 h-5" aria-hidden="true" />
              @portalkg.sarajevo
            </a>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
              Navigacija
            </h3>
            <ul className="space-y-3" role="list">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
              Usluge
            </h3>
            <ul className="space-y-3" role="list">
              {SERVICES_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">
              Kontakt
            </h3>
            <address className="not-italic space-y-4">
              <div className="flex items-start gap-3">
                <HiMapPin
                  className="w-4 h-4 mt-0.5 text-brand-400 flex-shrink-0"
                  aria-hidden="true"
                />
                <span className="text-sm text-zinc-400 leading-relaxed">
                  {COMPANY.address.full}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <HiPhone
                  className="w-4 h-4 text-brand-400 flex-shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${COMPANY.contact.phonePlain}`}
                  className="text-sm text-zinc-400 hover:text-white transition-colors"
                >
                  {COMPANY.contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <HiEnvelope
                  className="w-4 h-4 text-brand-400 flex-shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${COMPANY.contact.email}`}
                  className="text-sm text-zinc-400 hover:text-white transition-colors"
                >
                  {COMPANY.contact.email}
                </a>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-zinc-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-zinc-500">
            &copy; {year} Faris Zenunovic. Sva prava zadržana.
          </p>
          <p className="text-xs text-zinc-600">
            PVC i ALU stolarija Sarajevo &mdash; REHAU profili
          </p>
        </div>
      </div>
    </footer>
  );
}
