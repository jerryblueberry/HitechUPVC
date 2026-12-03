import Image from "next/image";
import Link from "next/link";
import type { ManufacturingType } from "@/lib/types";

interface ManufacturingTypeCardProps {
  type: ManufacturingType;
  /** Show the feature chips (page) or keep the card compact (home). */
  showFeatures?: boolean;
  sizes: string;
}

const CARD =
  "rounded-3xl bg-white shadow-[0_1px_2px_rgba(27,27,29,0.04),0_12px_32px_-16px_rgba(27,27,29,0.12)] ring-1 ring-charcoal/[0.05]";

export function ManufacturingTypeCard({
  type,
  showFeatures = false,
  sizes,
}: ManufacturingTypeCardProps) {
  return (
    <Link
      href={type.href}
      className={`${CARD} group flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-[0_1px_2px_rgba(27,27,29,0.04),0_20px_40px_-16px_rgba(27,27,29,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold`}
    >
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden ${
          type.fit === "contain" ? "bg-cream" : "bg-surface-muted"
        }`}
      >
        <Image
          src={type.image}
          alt={type.imageAlt}
          fill
          sizes={sizes}
          className={
            type.fit === "contain"
              ? "object-contain p-5 transition-transform duration-500 ease-[var(--ease-premium)] group-hover:scale-[1.03] motion-reduce:transition-none"
              : "object-cover transition-transform duration-500 ease-[var(--ease-premium)] group-hover:scale-[1.04] motion-reduce:transition-none"
          }
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-lg tracking-tight text-charcoal sm:text-xl">
          {type.title}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/60">
          {type.body}
        </p>
        {showFeatures && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {type.features.map((feature) => (
              <li
                key={feature}
                className="rounded-full bg-surface px-3 py-1 text-xs text-charcoal/70 ring-1 ring-charcoal/[0.08]"
              >
                {feature}
              </li>
            ))}
          </ul>
        )}
        <span className="mt-5 text-sm font-medium text-navy transition-colors group-hover:text-gold">
          Learn more <span aria-hidden>→</span>
        </span>
      </div>
    </Link>
  );
}
