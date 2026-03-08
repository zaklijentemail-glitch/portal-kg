import Image from "next/image";
import Link from "next/link";
import { HiChevronRight } from "react-icons/hi2";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeroProps {
  title: string;
  subtitle?: string;
  description?: string;
  image: string;
  imageAlt: string;
  breadcrumbs?: Breadcrumb[];
  overlay?: "dark" | "medium";
}

export default function PageHero({
  title,
  subtitle,
  description,
  image,
  imageAlt,
  breadcrumbs,
  overlay = "dark",
}: PageHeroProps) {
  const overlayClass =
    overlay === "dark"
      ? "bg-gradient-to-br from-zinc-950/90 via-zinc-900/80 to-brand-900/70"
      : "bg-gradient-to-br from-zinc-900/75 via-zinc-900/60 to-brand-900/50";

  return (
    <section className="relative h-[55vh] min-h-80 flex items-end overflow-hidden">
      {/* Background */}
      <Image
        src={image}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className={`absolute inset-0 ${overlayClass}`} />

      {/* Content */}
      <div className="relative z-10 container-wide pb-14 pt-32 w-full">
        {/* Breadcrumbs */}
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center gap-1 flex-wrap" role="list">
              <li>
                <Link
                  href="/"
                  className="text-xs text-zinc-400 hover:text-white transition-colors"
                >
                  Početna
                </Link>
              </li>
              {breadcrumbs.map((crumb) => (
                <li key={crumb.label} className="flex items-center gap-1">
                  <HiChevronRight className="w-3 h-3 text-zinc-600" aria-hidden="true" />
                  {crumb.href ? (
                    <Link
                      href={crumb.href}
                      className="text-xs text-zinc-400 hover:text-white transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-xs text-zinc-300" aria-current="page">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {subtitle && (
          <p className="text-sm font-semibold tracking-widest uppercase text-brand-300 mb-3">
            {subtitle}
          </p>
        )}
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight text-balance max-w-3xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 text-lg text-zinc-300 max-w-2xl leading-relaxed">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
