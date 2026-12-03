import Link from "next/link";
import { ManufacturingTypeCard } from "@/components/manufacturing/ManufacturingTypeCard";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import type { ManufacturingContent } from "@/lib/types";

interface ManufacturingShowcaseProps {
  content: ManufacturingContent;
  /** `company.stats.yearsInBusiness` */
  businessYears: number;
}

export function ManufacturingShowcase({
  content,
  businessYears,
}: ManufacturingShowcaseProps) {
  const { types, intro } = content;

  return (
    <section
      className="section-padding bg-surface"
      aria-labelledby="manufacturing-heading"
    >
      <div className="container-content">
        <RevealOnScroll className="mb-10 grid gap-8 lg:mb-14 lg:grid-cols-12 lg:items-end lg:gap-14">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-3 text-gold sm:mb-4">Manufactured in Tarakeshwar</p>
            <h2
              id="manufacturing-heading"
              className="font-display text-[clamp(1.85rem,4.2vw,3.25rem)] leading-[1.05] tracking-tight text-balance text-charcoal"
            >
              We don&rsquo;t just install uPVC. We manufacture it.
            </h2>
            <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-charcoal/65 sm:mt-4 sm:text-base lg:text-lg">
              {intro.paragraphs[0]}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-3 lg:col-span-5 lg:gap-4">
            <div className="flex flex-col gap-1.5 rounded-2xl bg-navy px-5 py-5 text-surface sm:px-6 sm:py-6">
              <dt className="text-[0.6875rem] uppercase tracking-[0.12em] text-surface/65">
                Manufacturing
              </dt>
              <dd className="order-first font-display text-4xl leading-none tracking-tight tabular-nums text-gold sm:text-5xl">
                {content.manufacturingYears}
                <span className="ml-1 text-xl text-surface/80 sm:text-2xl">years</span>
              </dd>
            </div>
            <div className="flex flex-col gap-1.5 rounded-2xl bg-white px-5 py-5 ring-1 ring-charcoal/[0.06] sm:px-6 sm:py-6">
              <dt className="text-[0.6875rem] uppercase tracking-[0.12em] text-charcoal/55">
                In business
              </dt>
              <dd className="order-first font-display text-4xl leading-none tracking-tight tabular-nums text-navy sm:text-5xl">
                {businessYears}+
                <span className="ml-1 text-xl text-charcoal/60 sm:text-2xl">years</span>
              </dd>
            </div>
          </dl>
        </RevealOnScroll>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {types.items.map((type, i) => (
            <RevealOnScroll as="li" key={type.id} delay={(i % 4) * 0.08} className="h-full">
              <ManufacturingTypeCard
                type={type}
                sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 290px"
              />
            </RevealOnScroll>
          ))}
        </ul>

        <RevealOnScroll className="mt-8 flex justify-center lg:mt-10">
          <Link
            href="/manufacturing"
            className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-navy px-6 py-3 text-sm font-medium text-surface transition-colors duration-300 hover:bg-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            See how we manufacture
            <span
              aria-hidden
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
}
