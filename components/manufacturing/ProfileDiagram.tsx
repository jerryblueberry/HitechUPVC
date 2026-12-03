/**
 * Cross-section of a multi-chamber uPVC frame holding a double-glazed unit.
 * Schematic illustration (not to scale); numbered markers match the legend.
 */
const LEGEND = [
  { n: 1, title: "Multi-chamber profile", body: "Hollow chambers trap air for insulation." },
  { n: 2, title: "Steel reinforcement", body: "Strengthens larger frames, sashes, and doors." },
  { n: 3, title: "Gaskets", body: "Compress against the glass to seal out dust and rain." },
  { n: 4, title: "Glazing bead", body: "Clips in to hold the glass unit securely." },
  { n: 5, title: "Double-glazed unit", body: "Two panes and a sealed spacer for insulation." },
] as const;

function Marker({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={11} className="fill-gold stroke-surface" strokeWidth={2} />
      <text
        x={x}
        y={y + 4}
        textAnchor="middle"
        className="fill-navy text-[12px] font-semibold"
      >
        {n}
      </text>
    </g>
  );
}

export function ProfileDiagram() {
  return (
    <figure className="rounded-3xl bg-white p-5 ring-1 ring-charcoal/[0.05] shadow-[0_1px_2px_rgba(27,27,29,0.04),0_12px_32px_-16px_rgba(27,27,29,0.12)] sm:p-7">
      <svg
        viewBox="0 0 400 240"
        role="img"
        aria-labelledby="profile-diagram-title profile-diagram-desc"
        className="h-auto w-full"
      >
        <title id="profile-diagram-title">Cross-section of a multi-chamber uPVC window frame</title>
        <desc id="profile-diagram-desc">
          A uPVC frame with several hollow chambers and a steel reinforcement, holding a
          double-glazed unit with gaskets and a glazing bead.
        </desc>

        <rect width="400" height="240" rx="16" className="fill-cream/60" />

        {/* Frame body */}
        <rect x="24" y="28" width="116" height="184" rx="10" className="fill-white stroke-navy" strokeWidth={2.5} />
        {/* Left column chambers */}
        {[40, 82, 124, 166].map((y) => (
          <rect key={y} x="36" y={y} width="28" height="34" rx="4" className="fill-cream stroke-navy/40" strokeWidth={1.5} />
        ))}
        {/* Right column chambers */}
        <rect x="74" y="40" width="54" height="64" rx="4" className="fill-cream stroke-navy/40" strokeWidth={1.5} />
        <rect x="74" y="112" width="54" height="88" rx="4" className="fill-cream stroke-navy/40" strokeWidth={1.5} />
        {/* Steel reinforcement */}
        <rect x="88" y="130" width="26" height="52" rx="2" className="fill-navy" />

        {/* Glass unit: two panes with spacer */}
        <rect x="140" y="102" width="220" height="8" className="fill-sky-200 stroke-navy/60" strokeWidth={1} />
        <rect x="140" y="130" width="220" height="8" className="fill-sky-200 stroke-navy/60" strokeWidth={1} />
        <rect x="140" y="110" width="14" height="20" className="fill-gold-muted stroke-navy/60" strokeWidth={1} />

        {/* Gaskets */}
        <rect x="154" y="98" width="38" height="4" rx="2" className="fill-charcoal" />
        <rect x="154" y="138" width="38" height="4" rx="2" className="fill-charcoal" />

        {/* Glazing beads */}
        <path d="M154 98 V70 H196 V86 L186 98 Z" className="fill-white stroke-navy" strokeWidth={2} />
        <path d="M154 142 V170 H196 V154 L186 142 Z" className="fill-white stroke-navy" strokeWidth={2} />

        <Marker n={1} x={50} y={24} />
        <Marker n={2} x={101} y={192} />
        <Marker n={3} x={212} y={96} />
        <Marker n={4} x={178} y={58} />
        <Marker n={5} x={290} y={90} />
      </svg>

      <figcaption className="mt-5">
        <ol className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {LEGEND.map((item) => (
            <li key={item.n} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold text-[0.6875rem] font-semibold text-navy tabular-nums">
                {item.n}
              </span>
              <span className="text-sm leading-snug text-charcoal/65">
                <span className="font-medium text-charcoal">{item.title}.</span> {item.body}
              </span>
            </li>
          ))}
        </ol>
        <p className="mt-4 text-xs text-charcoal/45">
          Schematic cross-section, not to scale.
        </p>
      </figcaption>
    </figure>
  );
}
