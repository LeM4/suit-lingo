import { useId, type CSSProperties } from "react";

export type LiningStyle = "tonal" | "contrast" | "patterned";
export type InsidePockets = "plain" | "flap" | "full";

type Props = {
  liningStyle: LiningStyle;
  piping: boolean;
  pockets: InsidePockets;
  monogram: boolean;
  viewBox?: string;
  className?: string;
  label?: string;
};

/*
  The inside of the wearer's left front, as you see it when the jacket is held open:
  the cloth facing runs down the front edge on the right, the lining fills the rest.
*/
const BODY = "M 150 22 L 62 44 C 76 84 74 118 48 132 C 54 200 58 300 44 384 Q 120 394 198 392 Q 216 392 216 372 L 216 180 Z";
const FACING_EDGE = "M 112 31.5 C 118 92 168 150 172 222 L 177 392.4";
const FACING = `M 150 22 L 112 31.5 C 118 92 168 150 172 222 L 177 392.4 L 198 392 Q 216 392 216 372 L 216 180 Z`;

export default function JacketInside({ liningStyle, piping, pockets, monogram, viewBox = "30 12 200 392", className = "", label }: Props) {
  const uid = useId().replace(/:/g, "");
  // Without a colour chosen, a tonal lining reads as a grey tint and any other lining as the accent.
  const fallback = liningStyle === "tonal" ? "color-mix(in srgb, var(--ink) 11%, var(--surface))" : "var(--accent)";
  return (
    <svg className={`sketch ${className}`} viewBox={viewBox} role="img" aria-label={label ?? "Sketch of the inside of a jacket front"}>
      <defs>
        <pattern id={`motif-${uid}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M 4 1.5 C 6.5 3 6.5 6 4 7 C 2.2 6.4 2 3.4 4 1.5 Z M 12 9.5 C 14.5 11 14.5 14 12 15 C 10.2 14.4 10 11.4 12 9.5 Z" style={{ fill: "var(--sk-motif, var(--accent-ink))", stroke: "none", opacity: 0.4 }} />
        </pattern>
      </defs>

      <path className="lin" style={{ "--lin-fallback": fallback } as CSSProperties} d={BODY} />
      {liningStyle === "patterned" && <path d={BODY} fill={`url(#motif-${uid})`} style={{ stroke: "none" }} />}

      {/* Everything drawn on the lining takes the lining's own line colour, so it stays visible on a pale lining inside a dark cloth. */}
      <g style={{ stroke: "var(--sk-lining-stroke, currentColor)" }}>
        <path d={BODY} />
        <path d="M 88 148 L 146 148 L 146 153.5 L 88 153.5 Z" />
        {pockets !== "plain" && (
          <g>
            <path className="lin" style={{ "--lin-fallback": fallback } as CSSProperties} d="M 103 153.5 L 131 153.5 L 117 173 Z" />
            <path className="thin" d="M 117 157 L 117 162" />
            <circle className="b f" cx={117} cy={165.5} r={2.8} />
          </g>
        )}
        {pockets === "full" && (
          <g>
            <path d="M 96 194 L 132 194 L 132 198.5 L 96 198.5 Z" />
            <path d="M 80 292 L 140 292 L 140 297.5 L 80 297.5 Z" />
          </g>
        )}
      </g>

      <path className="f" d={FACING} />
      {piping && <path className="mark" d={FACING_EDGE} />}
      {/* The front buttonholes, seen from behind. */}
      <path className="thin" d="M 196 262 L 208 262 M 196 317 L 208 317" />

      {monogram && (
        <text x={117} y={238} textAnchor="middle" style={{ fill: "var(--sk-monogram, var(--sk-lining-stroke, currentColor))", fontStyle: "italic", fontSize: 15, fontWeight: 600, letterSpacing: "0.08em" }}>
          A.B.
        </text>
      )}
    </svg>
  );
}
