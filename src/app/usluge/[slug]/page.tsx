import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { SERVICE_DETAILS, SERVICE_SLUGS, type ServiceSlug } from "@/constants/services";
import { COMPANY, SITE_URL } from "@/constants/info";
import PageHero from "@/components/ui/PageHero";
import FinalCTA from "@/components/sections/FinalCTA";
import { HiArrowRight, HiPhone, HiCheckCircle } from "react-icons/hi2";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_DETAILS[slug as ServiceSlug];
  if (!service) return {};
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `${SITE_URL}/usluge/${slug}` },
    openGraph: {
      title: service.metaTitle,
      description: service.metaDescription,
      url: `${SITE_URL}/usluge/${slug}`,
      images: [{ url: service.heroImage, alt: service.heroImageAlt }],
    },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICE_DETAILS[slug as ServiceSlug];
  if (!service) notFound();

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description: service.metaDescription,
    provider: {
      "@type": "LocalBusiness",
      name: COMPANY.name,
      telephone: COMPANY.contact.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: COMPANY.address.street,
        addressLocality: COMPANY.address.city,
        addressCountry: COMPANY.address.countryCode,
      },
    },
    areaServed: COMPANY.areaServed,
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Početna", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Usluge", item: `${SITE_URL}/usluge` },
        { "@type": "ListItem", position: 3, name: service.name, item: `${SITE_URL}/usluge/${slug}` },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <PageHero
        title={service.name}
        subtitle={service.tagline}
        image={service.heroImage}
        imageAlt={service.heroImageAlt}
        breadcrumbs={[
          { label: "Usluge", href: "/usluge" },
          { label: service.name },
        ]}
      />

      {/* Intro */}
      <section className="section-padding bg-white" aria-labelledby="service-intro-heading">
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-sm font-semibold tracking-widest uppercase text-brand-500 mb-3">
                O usluzi
              </p>
              <h2
                id="service-intro-heading"
                className="font-display text-4xl font-bold text-zinc-900 leading-tight mb-5"
              >
                {service.name} —{" "}
                <span className="text-brand-500">po vašoj mjeri</span>
              </h2>
              <p className="text-zinc-500 leading-relaxed">{service.intro}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/kontakt"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-lg transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-500/25"
                >
                  Zatražite ponudu
                  <HiArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href={`tel:${COMPANY.contact.phonePlain}`}
                  className="inline-flex items-center gap-2 px-6 py-3 border border-zinc-200 bg-zinc-50 hover:bg-zinc-100 text-zinc-700 font-semibold rounded-lg transition-all"
                  aria-label={`Pozovite nas: ${COMPANY.contact.phone}`}
                >
                  <HiPhone className="w-4 h-4" aria-hidden="true" />
                  {COMPANY.contact.phone}
                </a>
              </div>
            </div>

            {/* Gallery 2x2 */}
            <div className="grid grid-cols-2 gap-3">
              {service.galleryImages.map((img, i) => (
                <div
                  key={i}
                  className={`relative rounded-xl overflow-hidden ${i === 0 ? "aspect-[4/5]" : "aspect-square"}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-zinc-50" aria-labelledby="benefits-heading">
        <div className="container-wide">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-sm font-semibold tracking-widest uppercase text-brand-500 mb-3">
              Prednosti
            </p>
            <h2
              id="benefits-heading"
              className="font-display text-4xl font-bold text-zinc-900"
            >
              Zašto izabrati naš{" "}
              <span className="text-brand-500">{service.name.toLowerCase()}</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="bg-white rounded-2xl border border-zinc-100 p-7 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
              >
                <HiCheckCircle
                  className="w-6 h-6 text-brand-500 mb-4"
                  aria-hidden="true"
                />
                <h3 className="font-semibold text-zinc-900 mb-2">{benefit.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-white" aria-labelledby="process-heading">
        <div className="container-wide">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-sm font-semibold tracking-widest uppercase text-brand-500 mb-3">
              Naš proces
            </p>
            <h2
              id="process-heading"
              className="font-display text-4xl font-bold text-zinc-900"
            >
              Kako realizujemo vaš projekt
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {service.process.map((step) => (
              <div
                key={step.step}
                className="bg-zinc-50 rounded-2xl border border-zinc-100 p-6 text-center"
              >
                <p className="font-display text-3xl font-bold text-brand-500/20 mb-3 select-none">
                  {step.step}
                </p>
                <h3 className="font-semibold text-zinc-900 text-sm mb-2">{step.title}</h3>
                <p className="text-xs text-zinc-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-zinc-50" aria-labelledby="faq-heading">
        <div className="container-tight">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold tracking-widest uppercase text-brand-500 mb-3">
              Česta pitanja
            </p>
            <h2
              id="faq-heading"
              className="font-display text-4xl font-bold text-zinc-900"
            >
              Imate pitanja?
            </h2>
          </div>
          <div className="space-y-4">
            {service.faq.map((item) => (
              <details
                key={item.q}
                className="group bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden"
              >
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-semibold text-zinc-900 hover:text-brand-500 transition-colors">
                  {item.q}
                  <span
                    className="ml-4 flex-shrink-0 w-6 h-6 rounded-full bg-zinc-100 group-open:bg-brand-50 flex items-center justify-center text-zinc-500 group-open:text-brand-500 transition-colors text-lg leading-none select-none"
                    aria-hidden="true"
                  >
                    +
                  </span>
                </summary>
                <div className="px-6 pb-6 text-sm text-zinc-500 leading-relaxed border-t border-zinc-100 pt-4">
                  {item.a}
                </div>
              </details>
            ))}
          </div>

          {/* Inline CTA */}
          <div className="mt-10 text-center">
            <p className="text-zinc-500 mb-4">
              Niste pronašli odgovor? Kontaktirajte nas direktno.
            </p>
            <a
              href={`tel:${COMPANY.contact.phonePlain}`}
              className="inline-flex items-center gap-2 text-brand-500 font-semibold hover:text-brand-600 transition-colors"
              aria-label={`Pozovite nas: ${COMPANY.contact.phone}`}
            >
              <HiPhone className="w-5 h-5" aria-hidden="true" />
              {COMPANY.contact.phone}
            </a>
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="section-padding bg-white" aria-labelledby="other-services-heading">
        <div className="container-wide">
          <h2
            id="other-services-heading"
            className="font-display text-2xl font-bold text-zinc-900 mb-8"
          >
            Pogledajte i ostale usluge
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SERVICE_SLUGS.filter((s) => s !== slug).map((otherSlug) => {
              const other = SERVICE_DETAILS[otherSlug];
              return (
                <Link
                  key={otherSlug}
                  href={`/usluge/${otherSlug}`}
                  className="group p-5 rounded-2xl border border-zinc-100 bg-zinc-50 hover:bg-white hover:border-brand-100 hover:shadow-md transition-all"
                >
                  <p className="font-semibold text-zinc-900 group-hover:text-brand-500 transition-colors mb-1">
                    {other.name}
                  </p>
                  <p className="text-xs text-zinc-400">{other.tagline}</p>
                  <HiArrowRight
                    className="w-4 h-4 text-zinc-300 group-hover:text-brand-400 mt-3 transition-all group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
