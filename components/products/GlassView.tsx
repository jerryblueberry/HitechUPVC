import Image from "next/image";
import Link from "next/link";
import { CTASection } from "@/components/home/CTASection";
import { GlassDiagram, type GlassKind } from "@/components/products/GlassDiagram";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { telHref, whatsappHref } from "@/lib/constants";
import type { Company, GlassContent } from "@/lib/types";

interface GlassViewProps {
  content: GlassContent;
  company: Company;
}

const CARD =
  "rounded-3xl bg-white shadow-[0_1px_2px_rgba(27,27,29,0.04),0_12px_32px_-16px_rgba(27,27,29,0.12)] ring-1 ring-charcoal/[0.05]";

const H2 =
  "font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.05] tracking-tight text-charcoal text-balance";

export function GlassView({ content, company }: GlassViewProps) {
  const { hero, types, site, faq, cta, guide } = content;
  const glassSite = company.contact.addresses.find((a) => a.label === site.label);
  const glassPhone = glassSite?.phone ?? company.contact.phones[0];

  return (
    <article className="bg-surface">
      <section
        className="section-padding page-top overflow-x-clip"
        aria-labelledby="glass-title"
      >
        <div className="container-content grid items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-12 xl:gap-20">
          <RevealOnScroll priority className="max-w-xl md:max-w-2xl lg:max-w-xl">
            <p className="eyebrow mb-3 text-gold sm:mb-4">{hero.eyebrow}</p>
            <h1
              id="glass-title"
              className="font-display text-[clamp(2rem,1.1rem+2.9vw,3.6rem)] leading-[1.05] tracking-tight text-charcoal text-balance"
            >
              {hero.title}
            </h1>
            <p className="mt-4 max-w-lg text-[0.9375rem] leading-relaxed text-charcoal/60 sm:mt-5 sm:text-lg">
              {hero.body}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
              <MagneticButton href={cta.primaryHref} className="w-full sm:w-auto">
                {cta.primaryLabel}
              </MagneticButton>
              <MagneticButton
                href={telHref(glassPhone)}
                variant="secondary"
                className="w-full tabular-nums sm:w-auto"
              >
                Call {glassPhone}
              </MagneticButton>
            </div>
          </RevealOnScroll>

          <figure className="relative mx-auto w-full max-w-xl lg:mx-0 lg:ml-auto lg:max-w-[32rem]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-charcoal ring-1 ring-charcoal/5 shadow-[0_1px_2px_rgba(27,27,29,0.04),0_32px_64px_-24px_rgba(14,42,62,0.35)] sm:rounded-[2rem] lg:aspect-[4/5]">
              <Image
                src={hero.image}
                alt={hero.imageAlt}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1023px) min(92vw, 576px), 512px"
              />
              <div
                className="absolute inset-0 bg-linear-to-t from-navy/75 via-navy/10 to-transparent"
                aria-hidden
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-7 lg:p-8">
                <p className="eyebrow text-gold">Lambagar · Kathmandu</p>
                <p className="mt-1.5 max-w-xs text-[0.8125rem] leading-relaxed text-surface/85 sm:mt-2 sm:text-sm">
                  {hero.imageCaption}
                </p>
              </figcaption>
            </div>
          </figure>
        </div>
      </section>

      <section className="section-padding bg-surface-muted/50" aria-labelledby="glass-types">
        <div className="container-content">
          <RevealOnScroll className="mb-10 max-w-2xl lg:mb-14">
            <p className="eyebrow mb-4 text-gold">{types.eyebrow}</p>
            <h2 id="glass-types" className={H2}>
              {types.title}
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-charcoal/60 sm:text-lg">
              {types.body}
            </p>
          </RevealOnScroll>
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:gap-5">
            {types.items.map((type, i) => (
              <RevealOnScroll as="li" key={type.id} delay={(i % 2) * 0.08} className="h-full">
                <div className={`${CARD} flex h-full flex-col p-7`}>
                  <GlassDiagram
                    kind={type.id as GlassKind}
                    decorative
                    className="mb-6 max-h-40 rounded-2xl"
                  />
                  <h3 className="font-display text-xl tracking-tight text-charcoal sm:text-2xl">
                    {type.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/60 sm:text-base">
                    {type.body}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {type.features.map((feature) => (
                      <li
                        key={feature}
                        className="rounded-full bg-surface px-3 py-1 text-xs text-charcoal/70 ring-1 ring-charcoal/[0.08]"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealOnScroll>
            ))}
          </ul>
        </div>
      </section>

      {glassSite && (
        <section className="section-padding" aria-labelledby="glass-site">
          <div className="container-content grid gap-10 lg:grid-cols-12 lg:gap-16">
            <RevealOnScroll className="lg:col-span-5">
              <p className="eyebrow mb-4 text-gold">{site.eyebrow}</p>
              <h2 id="glass-site" className={H2}>
                {site.title}
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-charcoal/60 sm:text-lg">
                {site.body}
              </p>
            </RevealOnScroll>
            <RevealOnScroll delay={0.08} className="lg:col-span-7">
              <address className={`${CARD} p-7 not-italic sm:p-8`}>
                <p className="eyebrow text-gold">Glass unit</p>
                <h3 className="mt-3 font-display text-2xl tracking-tight text-charcoal">
                  {glassSite.label}
                </h3>
                <p className="mt-1 text-sm font-medium text-charcoal/75">{glassSite.address}</p>
                <a
                  href={telHref(glassPhone)}
                  className="mt-1 inline-block text-sm font-medium tabular-nums text-navy transition-colors hover:text-gold"
                >
                  {glassPhone}
                </a>
                <div className="mt-6">
                  <a
                    href={glassSite.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-navy transition-colors hover:text-gold"
                  >
                    Open in Google Maps <span aria-hidden>↗</span>
                  </a>
                </div>
              </address>
            </RevealOnScroll>
          </div>
        </section>
      )}

      <section className="section-padding bg-surface-muted/50" aria-labelledby="glass-faq">
        <div className="container-content grid gap-10 lg:grid-cols-12 lg:gap-16">
          <RevealOnScroll className="lg:col-span-4">
            <p className="eyebrow mb-4 text-gold">{faq.eyebrow}</p>
            <h2 id="glass-faq" className={H2}>
              {faq.title}
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-charcoal/60">
              Prefer to ask directly?{" "}
              <a
                href={whatsappHref(company.contact.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-navy underline-offset-4 hover:underline"
              >
                Message us on WhatsApp
              </a>
              .
            </p>
            <Link
              href={guide.href}
              className="mt-4 inline-block text-sm font-medium text-navy underline-offset-4 hover:underline"
            >
              {guide.label} <span aria-hidden>→</span>
            </Link>
          </RevealOnScroll>
          <RevealOnScroll delay={0.08} className="lg:col-span-8">
            <div className={`${CARD} divide-y divide-charcoal/[0.07]`}>
              {faq.items.map((item) => (
                <details key={item.question} className="group p-5 sm:p-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg tracking-tight text-charcoal [&::-webkit-details-marker]:hidden">
                    {item.question}
                    <span
                      aria-hidden
                      className="text-gold transition-transform duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal/65 sm:text-base">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <CTASection
        title={cta.title}
        body={cta.body}
        primaryHref={cta.primaryHref}
        primaryLabel={cta.primaryLabel}
        secondaryHref={cta.secondaryHref}
        secondaryLabel={cta.secondaryLabel}
      />
    </article>
  );
}
