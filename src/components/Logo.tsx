/**
 * The cafe's own logo, traced from the supplied artwork. Shapes live once in
 * /public/brand.svg and are coloured here. On dark backgrounds the black parts
 * turn cream so the cup stays visible; "original" keeps the supplied colours.
 */
const colours = {
  sun: "#f0e5c6", gold: "#d0a252", lake: "#a2c1be", ink: "#fff4dc", teera: "#ecd238", resto: "#ecd238", tag: "#f0b45a",
} as const;
export type LogoPart = keyof typeof colours;

const boxes = {
  /** Cup, name and tagline, as drawn */
  full: { view: [178, 158, 660, 708], parts: ["sun", "gold", "lake", "ink", "teera", "resto", "tag"] },
  mark: { view: [178, 158, 660, 386], parts: ["sun", "gold", "lake", "ink"] },
  words: { view: [232, 574, 546, 234], parts: ["teera", "resto"] },
} satisfies Record<string, { view: number[]; parts: LogoPart[] }>;

type Props = { kind?: keyof typeof boxes; original?: boolean; className?: string; reflect?: boolean };

export function Logo({ kind = "full", original, className, reflect }: Props) {
  const { view, parts } = boxes[kind];
  return (
    <svg className={className} viewBox={view.join(" ")} aria-hidden="true" data-reflect={reflect || undefined}>
      {parts.map((p) => (
        <use key={p} href={`/brand.svg#${p}`} fill={original && p === "ink" ? "#221f20" : colours[p]} data-part={p} />
      ))}
    </svg>
  );
}
