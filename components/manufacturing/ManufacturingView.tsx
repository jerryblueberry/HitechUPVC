import Image from "next/image";
import Link from "next/link";
import { CTASection } from "@/components/home/CTASection";
import { ManufacturingTypeCard } from "@/components/manufacturing/ManufacturingTypeCard";
import { ProfileDiagram } from "@/components/manufacturing/ProfileDiagram";
import { GlassDiagram, type GlassKind } from "@/components/products/GlassDiagram";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { telHref, whatsappHref } from "@/lib/constants";
import type { Company, ManufacturingContent } from "@/lib/types";

interface ManufacturingViewProps {
  content: ManufacturingContent;
  company: Company;
}

const GLASS_BUILDS: Array<{ kind: GlassKind; label: string }> = [
  { kind: "toughened", label: "Toughened" },
  { kind: "laminated", label: "Laminated" },
  { kind: "double-glazed", label: "Double-glazed" },
];

const CARD =
  "rounded-3xl bg-white shadow-[0_1px_2px_rgba(27,27,29,0.04),0_12px_32px_-16px_rgba(27,27,29,0.12)] ring-1 ring-charcoal/[0.05]";

const H2 =
  "font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.05] tracking-tight text-charcoal text-balance";

function SectionHeading({
  eyebrow,
  title,
  body,
  id,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  id: string;
}) {
  return (
    <RevealOnScroll className="mb-10 max-w-2xl lg:mb-14">
      <p className="eyebrow mb-4 text-gold">{eyebrow}</p>
      <h2 id={id} className={H2}>
        {title}
      </h2>
      {body && (
        <p className="mt-4 max-w-lg text-base leading-relaxed text-charcoal/60 sm:text-lg">
          {body}
        </p>
      )}
    </RevealOnScroll>
  );
}

export function ManufacturingView({ content, company }: ManufacturingViewProps) {
  const { hero, intro, types, build, guides, process, sites, faq, cta } = content;
  const mainPhone = company.contact.phones[0];

  const siteCards = sites.roles.flatMap((role) => {
    const address = company.contact.addresses.find((a) => a.label === role.label);
    return address ? [{ ...role, ...address }] : [];
  });

  return (
    <article className="bg-surface">
      <section
        className="section-padding page-top overflow-x-clip"
        aria-labelledby="mfg-title"
      >
        <div className="container-content grid items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-12 xl:gap-20">
          <RevealOnScroll priority className="max-w-xl md:max-w-2xl lg:max-w-xl">
            <p className="eyebrow mb-3 text-gold sm:mb-4">{hero.eyebrow}</p>
            <h1
              id="mfg-title"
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
                href={telHref(mainPhone)}
                variant="secondary"
                className="w-full tabular-nums sm:w-auto"
              >
                Call {mainPhone}
              </MagneticButton>
            </div>
          </RevealOnScroll>

          <div className="relative mx-auto w-full max-w-xl lg:mx-0 lg:ml-auto lg:max-w-[32rem]">
            <figure className="relative">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[linear-gradient(180deg,var(--color-cream)_0%,#ffffff_55%,var(--color-surface)_100%)] ring-1 ring-charcoal/[0.05] shadow-[0_1px_2px_rgba(27,27,29,0.04),0_32px_64px_-32px_rgba(14,42,62,0.28)] sm:rounded-[2rem]">
                <Image
                  src={hero.image}
                  alt={hero.imageAlt}
                  fill
                  priority
                  className="object-contain p-6 sm:p-10"
                  sizes="(max-width: 1023px) min(92vw, 576px), 512px"
                />
              </div>
              <figcaption className="mt-4 px-1">
                <p className="eyebrow text-gold">Tarakeshwar · Kathmandu</p>
                <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-charcoal/60">
                  {hero.imageCaption}
                </p>
              </figcaption>
            </figure>

            <dl className="mt-4 grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5 rounded-2xl bg-navy px-4 py-3.5 text-surface">
                <dt className="text-[0.6875rem] uppercase tracking-[0.12em] text-surface/65">
                  Manufacturing
                </dt>
                <dd className="order-first font-display text-2xl leading-none tracking-tight tabular-nums text-gold">
                  {content.manufacturingYears} years
                </dd>
              </div>
              <div className="flex flex-col gap-1.5 rounded-2xl bg-white px-4 py-3.5 ring-1 ring-charcoal/[0.06]">
                <dt className="text-[0.6875rem] uppercase tracking-[0.12em] text-charcoal/55">
                  In business
                </dt>
                <dd className="order-first font-display text-2xl leading-none tracking-tight text-navy tabular-nums">
                  {company.stats.yearsInBusiness}+ years
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="section-padding bg-surface-muted/50" aria-labelledby="mfg-intro">
        <div className="container-content grid gap-10 lg:grid-cols-12 lg:gap-16">
          <RevealOnScroll className="lg:col-span-5">
            <p className="eyebrow mb-4 text-gold">{intro.eyebrow}</p>
            <h2 id="mfg-intro" className={H2}>
              {intro.title}
            </h2>
          </RevealOnScroll>
          <RevealOnScroll delay={0.08} className="space-y-5 lg:col-span-7">
            {intro.paragraphs.map((paragraph) => (
              <p
                key={paragraph.slice(0, 32)}
                className="text-base leading-relaxed text-charcoal/65 sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </RevealOnScroll>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="mfg-types">
        <div className="container-content">
          <SectionHeading
            id="mfg-types"
            eyebrow={types.eyebrow}
            title={types.title}
            body={types.body}
          />
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {types.items.map((type, i) => (
              <RevealOnScroll as="li" key={type.id} delay={(i % 4) * 0.08} className="h-full">
                <ManufacturingTypeCard
                  type={type}
                  showFeatures
                  sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 290px"
                />
              </RevealOnScroll>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding bg-surface-muted/50" aria-labelledby="mfg-build">
        <div className="container-content">
          <SectionHeading
            id="mfg-build"
            eyebrow={build.eyebrow}
            title={build.title}
            body={build.body}
          />
          <div className="space-y-16 lg:space-y-24">
            {build.tracks.map((track) => (
              <div
                key={track.id}
                id={`how-${track.id}`}
                className="grid scroll-mt-28 gap-8 lg:grid-cols-12 lg:gap-14"
              >
                <RevealOnScroll className="lg:col-span-5">
                  <div className="lg:sticky lg:top-28">
                    <p className="eyebrow mb-3 text-gold">{track.eyebrow}</p>
                    <h3 className="font-display text-[clamp(1.6rem,2.4vw,2.25rem)] leading-[1.1] tracking-tight text-charcoal text-balance">
                      {track.title}
                    </h3>
                    <p className="mt-4 text-base leading-relaxed text-charcoal/65">
                      {track.body}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {track.facts.map((fact) => (
                        <li
                          key={fact}
                          className="rounded-full bg-white px-3 py-1 text-xs text-charcoal/70 ring-1 ring-charcoal/[0.08]"
                        >
                          {fact}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-7">
                      {track.id === "upvc" ? (
                        <ProfileDiagram />
                      ) : (
                        <div className="grid grid-cols-3 gap-3">
                          {GLASS_BUILDS.map((item) => (
                            <figure
                              key={item.kind}
                              className="rounded-2xl bg-white p-2 ring-1 ring-charcoal/[0.05] sm:p-3"
                            >
                              <GlassDiagram kind={item.kind} decorative />
                              <figcaption className="mt-2 text-center text-[0.6875rem] leading-tight text-charcoal/65 sm:text-xs">
                                {item.label}
                              </figcaption>
                            </figure>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </RevealOnScroll>

                <RevealOnScroll delay={0.08} className="lg:col-span-7">
                  <ol className="relative space-y-4">
                    {track.steps.map((step, i) => (
                      <li key={step.title} className={`${CARD} relative flex gap-4 p-5 sm:gap-5 sm:p-6`}>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy font-display text-sm text-surface tabular-nums">
                          {i + 1}
                        </span>
                        <div>
                          <h4 className="font-display text-lg tracking-tight text-charcoal sm:text-xl">
                            {step.title}
                          </h4>
                          <p className="mt-1.5 text-sm leading-relaxed text-charcoal/65 sm:text-base">
                            {step.body}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </RevealOnScroll>
              </div>
            ))}
          </div>

          <RevealOnScroll className="mt-14 lg:mt-20">
            <div className={`${CARD} flex flex-col gap-5 p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between`}>
              <div>
                <p className="eyebrow mb-2 text-gold">{guides.eyebrow}</p>
                <p className="font-display text-xl tracking-tight text-charcoal sm:text-2xl">
                  {guides.title}
                </p>
              </div>
              <ul className="space-y-2 lg:max-w-md">
                {guides.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="group inline-flex items-start gap-1.5 text-sm font-medium text-navy transition-colors hover:text-gold"
                    >
                      {item.label}
                      <span
                        aria-hidden
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="mfg-process">
        <div className="container-content">
          <SectionHeading
            id="mfg-process"
            eyebrow={process.eyebrow}
            title={process.title}
            body={process.body}
          />
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {process.steps.map((step, i) => (
              <RevealOnScroll as="li" key={step.title} delay={(i % 3) * 0.08} className="h-full">
                <div className={`${CARD} flex h-full flex-col p-7`}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy font-display text-sm text-surface tabular-nums">
                    {i + 1}
                  </span>
                  <h3 className="mt-5 font-display text-xl tracking-tight text-charcoal">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/60">
                    {step.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-padding bg-surface-muted/50" aria-labelledby="mfg-sites">
        <div className="container-content">
          <SectionHeading id="mfg-sites" eyebrow={sites.eyebrow} title={sites.title} />
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-5">
            {siteCards.map((site, i) => (
              <RevealOnScroll as="li" key={site.label} delay={i * 0.08} className="h-full">
                <address className={`${CARD} flex h-full flex-col p-7 not-italic`}>
                  <p className="eyebrow text-gold">{site.role}</p>
                  <h3 className="mt-3 font-display text-xl tracking-tight text-charcoal">
                    {site.label}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-charcoal/75">{site.address}</p>
                  <a
                    href={telHref(site.phone ?? mainPhone)}
                    className="mt-1 text-sm font-medium tabular-nums text-navy transition-colors hover:text-gold"
                  >
                    {site.phone ?? mainPhone}
                  </a>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-charcoal/60">
                    {site.description}
                  </p>
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 text-sm font-medium text-navy transition-colors hover:text-gold"
                  >
                    Open in Google Maps <span aria-hidden>↗</span>
                  </a>
                </address>
              </RevealOnScroll>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-padding" aria-labelledby="mfg-faq">
        <div className="container-content grid gap-10 lg:grid-cols-12 lg:gap-16">
          <RevealOnScroll className="lg:col-span-4">
            <p className="eyebrow mb-4 text-gold">{faq.eyebrow}</p>
            <h2 id="mfg-faq" className={H2}>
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
