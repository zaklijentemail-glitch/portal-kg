import type { Metadata } from "next";
import { COMPANY, SITE_URL } from "@/constants/info";
import PageHero from "@/components/ui/PageHero";
import Contact from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: "Kontakt | Besplatna Izmjera i Ponuda | PORTAL-KG Sarajevo",
  description:
    "Kontaktirajte PORTAL-KG Sarajevo za besplatnu izmjeru i ponudu za PVC i ALU stolariju. Alipašina 140, Sarajevo. Tel: +387 61 260 242.",
  alternates: { canonical: `${SITE_URL}/kontakt` },
  openGraph: {
    title: "Kontakt | PORTAL-KG Sarajevo",
    description:
      "Zatražite besplatnu izmjeru i ponudu za PVC i ALU stolariju u Sarajevu.",
    url: `${SITE_URL}/kontakt`,
  },
};

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: `Kontakt — ${COMPANY.name}`,
  description: "Stranica za kontakt i zahtjev za besplatnu ponudu",
  url: `${SITE_URL}/kontakt`,
  mainEntity: {
    "@type": "LocalBusiness",
    name: COMPANY.name,
    telephone: COMPANY.contact.phone,
    email: COMPANY.contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.address.street,
      addressLocality: COMPANY.address.city,
      postalCode: COMPANY.address.postalCode,
      addressCountry: COMPANY.address.countryCode,
    },
  },
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />

      <PageHero
        title="Kontaktirajte nas"
        subtitle="Besplatna izmjera i ponuda"
        description="Pošaljite upit ili nas direktno pozovite — odgovaramo u roku od jednog radnog dana."
        image="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1600&q=80"
        imageAlt="Poslovni prostor PORTAL-KG Sarajevo — kontaktirajte nas za besplatnu ponudu"
        breadcrumbs={[{ label: "Kontakt" }]}
        overlay="medium"
      />

      <Contact />
    </>
  );
}
