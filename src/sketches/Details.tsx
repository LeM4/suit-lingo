import { useId } from "react";
import { jacketPaths } from "./JacketFront";

/* ---------- Trouser break: side view of the hem meeting the shoe ---------- */

export type Break = "none" | "slight" | "half" | "full";

const BREAKS: Record<Break, { front: string; hemFront: [number, number]; hemBack: [number, number]; folds: string[] }> = {
  none: {
    front: "M 82 0 L 78 106",
    hemFront: [78, 106],
    hemBack: [154, 111],
    folds: [],
  },
  slight: {
    front: "M 82 0 L 79 94 Q 83 103 78 111 L 77 125",
    hemFront: [77, 125],
    hemBack: [155, 131],
    folds: ["M 81 103 Q 96 109 112 104"],
  },
  half: {
    front: "M 82 0 L 79 84 Q 89 96 78 108 L 76 130",
    hemFront: [76, 130],
    hemBack: [155, 140],
    folds: ["M 84 96 Q 108 108 134 98"],
  },
  full: {
    front: "M 82 0 L 79 70 Q 90 81 79 92 Q 89 103 77 115 L 75 134",
    hemFront: [75, 134],
    hemBack: [156, 152],
    folds: ["M 85 81 Q 110 92 138 82", "M 84 103 Q 110 116 140 104"],
  },
};

export function TrouserBreak({ kind, cuffed = false, stripe = false, className = "" }: { kind: Break; cuffed?: boolean; stripe?: boolean; className?: string }) {
  const b = BREAKS[kind];
  const [fx, fy] = b.hemFront;
  const [bx, by] = b.hemBack;
  const leg = `${b.front} L ${bx} ${by} L 150 0 Z`;
  // Seen from the side, the outer seam runs down the middle of the leg.
  const seamX = (fx + bx) / 2 + 1;
  const seamY = (fy + by) / 2;
  return (
    <svg className={`sketch ${className}`} viewBox="0 0 200 186" role="img" aria-label={`Sketch of a trouser hem with ${kind === "none" ? "no" : kind === "slight" ? "a slight" : `a ${kind}`} break`}>
      {/* Shoe, toe pointing left */}
      <path className="shoe" d="M 16 166 C 13 150 30 143 56 139 C 72 136 84 125 97 116 L 141 112 C 151 119 152 142 152 166 Z" />
      <path className="shoe thin" style={{ fill: "none" }} d="M 66 137 C 78 142 92 139 100 128" />
      <path className="sole" d="M 14 166 L 152 166 L 152 178 L 120 178 L 118 172 L 16 172 Z" />
      {/* Trouser leg */}
      <path className="f" d={leg} />
      {stripe && <path className="sat" d={`M 111.5 0 L 120.5 0 L ${seamX + 4.5} ${seamY + 0.3} L ${seamX - 4.5} ${seamY - 0.3} Z`} />}
      {b.folds.map((d) => (
        <path key={d} className="thin" d={d} />
      ))}
      {!stripe && <path className="dash" d={`M 116 0 L ${seamX} ${seamY - (cuffed ? 16 : 0)}`} />}
      {cuffed && <path className="thin" d={`M ${fx + 0.6} ${fy - 16} L ${bx - 0.4} ${by - 16}`} />}
    </svg>
  );
}

/* ---------- Sleeve cuff: buttons, vent and how much shirt shows ---------- */

export function SleeveCuff({ working, showShirt = true, className = "" }: { working: boolean; showShirt?: boolean; className?: string }) {
  const ys = [66, 78, 90, 102];
  return (
    <svg
      className={`sketch ${className}`}
      viewBox="8 0 214 160"
      role="img"
      aria-label={working ? "Sketch of a sleeve cuff with working buttonholes" : "Sketch of a sleeve cuff with decorative buttons"}
    >
      {/* Wrist and shirt cuff under the sleeve */}
      <path className="f" d="M 74 128 C 72 142 70 152 66 160 L 136 160 C 132 150 131 140 131 126 Z" />
      {showShirt && <path className="hl" d="M 62 120 L 140 115 L 140.5 129 L 63 134 Z" />}
      {/* Sleeve */}
      <path className="f" d="M 46 0 L 152 0 L 144 116 L 58 122 Z" />
      {working ? (
        <g>
          <path d="M 135 50 L 133.5 96" />
          <path className="t" d="M 133.5 96 L 131.5 116.9 L 139 116.4 Z" />
          <path d="M 133.5 96 L 131.5 116.9" />
        </g>
      ) : (
        <path className="dash" d="M 135 50 L 132 116.8" />
      )}
      {ys.map((y, i) => {
        const x = 120 - i * 0.6;
        const open = working && i === ys.length - 1;
        return (
          <g key={y}>
            {working && <path className="thin" d={`M ${x - 7} ${y - 0.5} L ${x - 19} ${y - 3.5}`} />}
            <circle className="f" cx={open ? x - 2 : x} cy={y} r={6} />
            <circle className="ink" cx={(open ? x - 2 : x) - 1.6} cy={y} r={0.9} />
            <circle className="ink" cx={(open ? x - 2 : x) + 1.6} cy={y} r={0.9} />
          </g>
        );
      })}
      {showShirt && (
        <g>
          <path className="thin" d="M 150 115.5 L 158 115.5 M 150 128.5 L 158 128.5 M 154 115.5 L 154 128.5" />
          <text x={162} y={126}>
            1-1.5 cm
          </text>
        </g>
      )}
    </svg>
  );
}

/* ---------- Construction: what sits inside the jacket front ---------- */

export type Construction = "fused" | "half" | "full";

export function ConstructionPanel({ kind, className = "" }: { kind: Construction; className?: string }) {
  const uid = useId().replace(/:/g, "");
  const { panel, sleeve, lapelShapes } = jacketPaths({ front: "sb2", lapel: "notch", lapelWidth: "standard", shoulder: "natural" });
  // Half canvas stops just below the waist; everything under it is fused.
  const canvasTo = kind === "full" ? 460 : kind === "half" ? 292 : 40;
  const parts = [-1, 1].flatMap((s) => {
    const { lapelD, collarD } = lapelShapes(s);
    return [
      { id: `p${s}`, d: panel(s), zoned: true },
      { id: `l${s}`, d: lapelD, zoned: true },
      { id: `c${s}`, d: collarD ?? "", zoned: false },
    ];
  });
  return (
    <svg
      className={`sketch ${className}`}
      viewBox="66 30 348 432"
      role="img"
      aria-label={`Sketch of a jacket front showing ${kind === "fused" ? "fused" : kind === "half" ? "half canvas" : "full canvas"} construction`}
    >
      <defs>
        <pattern id={`canvas-${uid}`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M 0 0 L 7 0 M 0 0 L 0 7" style={{ stroke: "var(--accent-ink)", strokeWidth: 1, opacity: 0.5 }} />
        </pattern>
        <pattern id={`glue-${uid}`} width="9" height="9" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" style={{ fill: "var(--ink)", stroke: "none", opacity: 0.6 }} />
          <circle cx="6.5" cy="6.5" r="1.1" style={{ fill: "var(--ink)", stroke: "none", opacity: 0.6 }} />
        </pattern>
        {parts
          .filter((part) => part.zoned)
          .map((part) => (
            <clipPath key={part.id} id={`${part.id}-${uid}`}>
              <path d={part.d} />
            </clipPath>
          ))}
      </defs>
      <path className="f" d={sleeve(-1)} />
      <path className="f" d={sleeve(1)} />
      <path className="t" d="M 202 60 L 278 60 L 240 258 Z" />
      {parts.map((part) => (
        <g key={part.id}>
          <path className="f" d={part.d} />
          {part.zoned && (
            <g clipPath={`url(#${part.id}-${uid})`} style={{ stroke: "none" }}>
              {canvasTo > 40 && <rect x="60" y="40" width="360" height={canvasTo - 40} style={{ fill: "var(--accent)" }} />}
              {canvasTo > 40 && <rect x="60" y="40" width="360" height={canvasTo - 40} fill={`url(#canvas-${uid})`} />}
              {canvasTo < 460 && <rect x="60" y={canvasTo} width="360" height={460 - canvasTo} fill={`url(#glue-${uid})`} />}
            </g>
          )}
          <path d={part.d} />
        </g>
      ))}
      <circle className="f" cx={240} cy={272} r={6} />
      <circle className="f" cx={240} cy={327} r={6} />
    </svg>
  );
}

/* ---------- Waistcoat ---------- */

export type WaistcoatKind = "plain" | "lapelled" | "db";

export function Waistcoat({ kind = "plain", ghost = false, className = "" }: { kind?: WaistcoatKind; ghost?: boolean; className?: string }) {
  const isDb = kind === "db";
  // How far each front crosses the centre line: a double-breasted front wraps well past it.
  const wrap = isDb ? 26 : 7;
  const x = (s: number, o: number) => (110 + s * o).toFixed(1);
  const side = (s: number) =>
    `M ${x(s, 30)} 16 L ${x(s, 46)} 20 C ${x(s, 44)} 60 ${x(s, 52)} 92 ${x(s, 72)} 104 C ${x(s, 68)} 140 ${x(s, 70)} 176 ${x(s, 72)} 204 ` +
    (isDb ? `L ${x(s, 70)} 228 L ${x(s, -wrap)} 228 ` : `L ${x(s, 28)} 240 L ${x(s, -wrap)} 214 `) +
    `L ${x(s, -wrap)} 106 Z`;
  // Lapels lie along the V opening. A double-breasted waistcoat takes a shawl shape, a single-breasted one a notch.
  const lapel = (s: number) =>
    isDb
      ? `M ${x(s, 30)} 16 L ${x(s, -wrap)} 106 C ${x(s, -2)} 100 ${x(s, 30)} 66 ${x(s, 43)} 19.4 Z`
      : `M ${x(s, 30)} 16 L ${x(s, -wrap)} 106 C ${x(s, 6)} 97 ${x(s, 20)} 82 ${x(s, 35)} 64 L ${x(s, 25)} 58 L ${x(s, 38)} 49 L ${x(s, 43)} 19.4 Z`;
  const fill = ghost ? undefined : "f";
  const line = ghost ? "dash" : undefined;
  const label =
    kind === "db" ? "Sketch of a double-breasted waistcoat" : kind === "lapelled" ? "Sketch of a waistcoat with lapels" : "Sketch of a single-breasted waistcoat";
  return (
    <svg className={`sketch ${className}`} viewBox="20 6 180 244" role="img" aria-label={ghost ? "No waistcoat" : label}>
      {!ghost && <path className="t" d="M 80 16 Q 110 30 140 16 L 117 106 L 103 106 Z" />}
      {[-1, 1].map((s) => (
        <g key={s}>
          <path className={[fill, line].filter(Boolean).join(" ") || undefined} d={side(s)} />
          {!ghost && (
            <g>
              <path className="f" d={`M ${x(s, isDb ? 34 : 24)} 172 L ${x(s, 60)} 169 L ${x(s, 60)} 177 L ${x(s, isDb ? 34 : 24)} 180 Z`} />
              <path className="dash" d={`M ${x(s, 44)} 112 L ${x(s, 42)} 164`} />
              {kind !== "plain" && <path className="f" d={lapel(s)} />}
            </g>
          )}
        </g>
      ))}
      {!ghost &&
        (isDb
          ? [128, 160, 192].flatMap((y) => [-1, 1].map((s) => <circle key={`${y}${s}`} className="b f" cx={110 + s * 14} cy={y} r={4.2} />))
          : [118, 138, 158, 178, 198, 214].map((y) => <circle key={y} className="b f" cx={110} cy={y} r={4.2} />))}
    </svg>
  );
}
