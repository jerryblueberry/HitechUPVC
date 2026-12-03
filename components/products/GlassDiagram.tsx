export type GlassKind = "toughened" | "laminated" | "double-glazed" | "frosted";

const TITLES: Record<GlassKind, string> = {
  toughened: "Toughened glass: a single heat-treated pane",
  laminated: "Laminated glass: two panes bonded around an interlayer",
  "double-glazed": "Double-glazed unit: two panes with a sealed spacer and air gap",
  frosted: "Frosted glass: a pane with an obscured surface",
};

const PANE = "fill-sky-100 stroke-navy/60";

/** Schematic edge-on cross-section of each glass build (not to scale). */
export function GlassDiagram({
  kind,
  decorative = false,
  className = "",
}: {
  kind: GlassKind;
  /** Hide from assistive tech when the same information is in nearby text. */
  decorative?: boolean;
  className?: string;
}) {
  const id = `glass-diagram-${kind}`;
  return (
    <svg
      viewBox="0 0 200 130"
      className={`h-auto w-full ${className}`}
      {...(decorative
        ? { "aria-hidden": true }
        : { role: "img", "aria-labelledby": id })}
    >
      {!decorative && <title id={id}>{TITLES[kind]}</title>}
      <rect width="200" height="130" rx="12" className="fill-cream/60" />

      {kind === "toughened" && (
        <>
          <rect x="82" y="18" width="36" height="94" rx="2" className={PANE} strokeWidth={1.5} />
          <rect x="92" y="24" width="16" height="82" className="fill-sky-50" />
          {[34, 56, 78, 100].map((y) => (
            <g key={y} className="stroke-gold" strokeWidth={2} strokeLinecap="round">
              <path d={`M64 ${y} H78`} />
              <path d={`M74 ${y - 4} L78 ${y} L74 ${y + 4}`} fill="none" />
              <path d={`M136 ${y} H122`} />
              <path d={`M126 ${y - 4} L122 ${y} L126 ${y + 4}`} fill="none" />
            </g>
          ))}
        </>
      )}

      {kind === "laminated" && (
        <>
          <rect x="64" y="18" width="22" height="94" rx="2" className={PANE} strokeWidth={1.5} />
          <rect x="86" y="18" width="28" height="94" className="fill-gold-muted/70" />
          <rect x="114" y="18" width="22" height="94" rx="2" className={PANE} strokeWidth={1.5} />
        </>
      )}

      {kind === "double-glazed" && (
        <>
          <rect x="52" y="18" width="16" height="94" rx="2" className={PANE} strokeWidth={1.5} />
          <rect x="132" y="18" width="16" height="94" rx="2" className={PANE} strokeWidth={1.5} />
          <rect x="68" y="18" width="64" height="10" className="fill-gold-muted stroke-navy/50" strokeWidth={1} />
          <rect x="68" y="102" width="64" height="10" className="fill-gold-muted stroke-navy/50" strokeWidth={1} />
          {[44, 65, 86].map((y) => (
            <path key={y} d={`M78 ${y} H122`} className="stroke-navy/25" strokeWidth={1.5} strokeDasharray="2 5" strokeLinecap="round" />
          ))}
        </>
      )}

      {kind === "frosted" && (
        <>
          <rect x="82" y="18" width="36" height="94" rx="2" className={PANE} strokeWidth={1.5} />
          {Array.from({ length: 30 }, (_, i) => (
            <circle
              key={i}
              cx={86 + ((i * 7) % 28)}
              cy={24 + ((i * 11) % 82)}
              r={1.4}
              className="fill-navy/35"
            />
          ))}
        </>
      )}
    </svg>
  );
}
