"use client";

import Image from "next/image";
import Link from "next/link";
import { PRODUCT_LINES, type ProductLineId } from "@/lib/constants";
import { categoryShowcasePoster, GLASS_POSTER } from "@/lib/upvcAssets";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

interface ProductCategoryShowcaseProps {
  counts: Record<ProductLineId, number>;
}

/** Static product tiles — owned studio stills, no secondary WebGL. */
export function ProductCategoryShowcase({ counts }: ProductCategoryShowcaseProps) {
  return (
    <section className="section-padding overflow-hidden bg-surface !pt-0">
      <div className="container-content">
        <RevealOnScroll className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <p className="eyebrow mb-4 text-gold">Our Products</p>
            <h2 className="font-display text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.05] tracking-tight text-charcoal text-balance">
              Windows, doors, and glass — crafted for modern living.
            </h2>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-charcoal/70 sm:text-lg">
              Every system is made to measure — from the uPVC frame to the glass inside it.
            </p>
          </div>
          <MagneticButton
            href="/products"
            className="group shrink-0 self-start !bg-charcoal !px-7 !text-surface hover:!bg-navy lg:self-end"
          >
            Explore our products
            <span
              className="ml-1.5 inline-block transition-transform duration-300 ease-[var(--ease-premium)] group-hover:translate-x-1"
              aria-hidden
            >
              ›
            </span>
          </MagneticButton>
        </RevealOnScroll>

        <div className="-mx-6 flex snap-x snap-mandatory scroll-px-6 touch-manipulation gap-8 overflow-x-auto overscroll-x-contain px-6 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:gap-10">
          {PRODUCT_LINES.map((line, i) => {
            const { id: category, label } = line;
            const isGlass = category === "glass";
            const poster = isGlass ? GLASS_POSTER : categoryShowcasePoster(category);
            const count = counts[category];

            return (
              <RevealOnScroll
                key={category}
                delay={i * 0.08}
                className="w-[78%] shrink-0 snap-start sm:w-[54%] md:w-auto"
              >
                <Link
                  href={line.href}
                  className="group block focus-visible:outline-none"
                >
                  <div className="relative aspect-[5/4] overflow-hidden rounded-[1.5rem] bg-[linear-gradient(180deg,var(--color-cream)_0%,#ffffff_48%,var(--color-surface)_100%)] ring-1 ring-charcoal/[0.05] transition-[box-shadow,transform] duration-700 ease-[var(--ease-premium)] group-hover:-translate-y-0.5 group-hover:shadow-[0_24px_48px_-34px_rgba(27,27,29,0.22)] group-focus-visible:ring-2 group-focus-visible:ring-gold group-focus-visible:ring-offset-4 group-focus-visible:ring-offset-surface motion-reduce:group-hover:translate-y-0">
                    {poster ? (
                      <Image
                        src={poster}
                        alt={
                          isGlass
                            ? "Clear glass balustrade and glazed panels — Hitech Glass, Kathmandu"
                            : `Hi-Tech uPVC ${label}`
                        }
                        fill
                        sizes="(max-width: 768px) 78vw, 33vw"
                        className={`transition-[transform] duration-700 ease-[var(--ease-premium)] group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${
                          isGlass ? "object-cover" : "object-contain p-5 sm:p-7"
                        }`}
                      />
                    ) : null}
                  </div>

                  <div className="mt-6 px-1">
                    <p className="text-[0.8125rem] text-charcoal/45">
                      {count} {count === 1 ? line.unit.one : line.unit.many}
                    </p>
                    <h3 className="mt-1 font-display text-[1.85rem] leading-tight tracking-tight text-charcoal sm:text-[2rem]">
                      {label}
                    </h3>
                    <p className="mt-2 max-w-[18rem] text-[0.9375rem] leading-relaxed text-charcoal/60">
                      {line.blurb}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-navy underline-offset-4 group-hover:underline">
                      Explore {label.toLowerCase()}
                      <span
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                        aria-hidden
                      >
                        ›
                      </span>
                    </span>
                  </div>
                </Link>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
