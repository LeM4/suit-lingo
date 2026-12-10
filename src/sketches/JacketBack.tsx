export type Vents = "none" | "single" | "double";
export type Lining = "full" | "half" | "unlined";

type Props = {
  vents: Vents;
  /** When set, the drawing becomes an inside view and shades the lined areas. */
  lining?: Lining;
  /** Standing (mandarin) collar instead of a folded one. */
  stand?: boolean;
  belt?: boolean;
  highlightVents?: boolean;
  highlightCuffs?: boolean;
  viewBox?: string;
  className?: string;
  label?: string;
};

const CX = 240;
const pt = (s: number, out: number, y: number) => `${(CX + s * out).toFixed(1)} ${y.toFixed(1)}`;

/* Jacket back, same scale and stance as JacketFront so the two sit side by side. */
export default function JacketBack({
  vents,
  lining,
  stand = false,
  belt = false,
  highlightVents = false,
  highlightCuffs = false,
  viewBox = "66 30 348 432",
  className = "",
  label,
}: Props) {
  const tip = { out: 112, y: 88 };
  const ventTop = 330;
  const inside = lining !== undefined;

  const sleeve = (s: number) =>
    `M ${pt(s, tip.out, tip.y)} C ${pt(s, tip.out + 20, tip.y + 12)} ${pt(s, 138, 150)} ${pt(s, 143, 200)} ` +
    `C ${pt(s, 151, 270)} ${pt(s, 158, 340)} ${pt(s, 160, 392)} L ${pt(s, 118, 397)} ` +
    `C ${pt(s, 115, 330)} ${pt(s, 109, 250)} ${pt(s, 98, 182)} Q ${pt(s, 95, 135)} ${pt(s, tip.out, tip.y)} Z`;

  const body =
    `M ${pt(-1, 44, 62)} L ${pt(-1, tip.out, tip.y)} Q ${pt(-1, 95, 135)} ${pt(-1, 98, 182)} ` +
    `C ${pt(-1, 92, 215)} ${pt(-1, 89, 250)} ${pt(-1, 91, 278)} C ${pt(-1, 93, 330)} ${pt(-1, 99, 390)} ${pt(-1, 101, 438)} ` +
    `Q ${CX} 446 ${pt(1, 101, 438)} ` +
    `C ${pt(1, 99, 390)} ${pt(1, 93, 330)} ${pt(1, 91, 278)} C ${pt(1, 89, 250)} ${pt(1, 92, 215)} ${pt(1, 98, 182)} ` +
    `Q ${pt(1, 95, 135)} ${pt(1, tip.out, tip.y)} L ${pt(1, 44, 62)} Q ${CX} 70 ${pt(-1, 44, 62)} Z`;

  // Side-back seams: where the back panel meets the side body. Side vents open at their foot.
  const sideSeam = (s: number, toY: number) =>
    `M ${pt(s, 86, 150)} C ${pt(s, 70, 215)} ${pt(s, 62, 270)} ${pt(s, 63, ventTop)} L ${pt(s, 64, toY)}`;

  // Half lining: shoulders and upper back only, cut in the usual curved "butterfly" line.
  const halfLining =
    `M ${pt(-1, 44, 62)} L ${pt(-1, tip.out, tip.y)} Q ${pt(-1, 95, 135)} ${pt(-1, 98, 182)} ` +
    `C ${pt(-1, 70, 205)} ${pt(-1, 28, 172)} ${CX} 214 C ${pt(1, 28, 172)} ${pt(1, 70, 205)} ${pt(1, 98, 182)} ` +
    `Q ${pt(1, 95, 135)} ${pt(1, tip.out, tip.y)} L ${pt(1, 44, 62)} Q ${CX} 70 ${pt(-1, 44, 62)} Z`;

  const cuffButtons = (s: number) =>
    [361, 369, 377, 385].map((y, i) => (
      <circle key={y} className={`b ${highlightCuffs ? "hl" : "f"}`} cx={CX + s * (149 + i * 0.9)} cy={y} r={3.4} />
    ));

  const ventCls = highlightVents ? "mark" : undefined;

  return (
    <svg
      className={`sketch ${className}`}
      viewBox={viewBox}
      role="img"
      aria-label={label ?? (inside ? "Sketch of the inside of a suit jacket" : "Sketch of a suit jacket, back view")}
    >
      <path className={inside ? "t" : "f"} d={sleeve(-1)} />
      <path className={inside ? "t" : "f"} d={sleeve(1)} />
      <path className={lining === "full" ? "t" : "f"} d={body} />
      {lining === "half" && <path className="t" d={halfLining} />}

      {stand ? (
        <path className="f" d={`M ${pt(-1, 35, 40)} C 224 33 256 33 ${pt(1, 35, 40)} L ${pt(1, 42, 61.5)} Q ${CX} 69.5 ${pt(-1, 42, 61.5)} Z`} />
      ) : (
        <path className="f" d={`M ${pt(-1, 46, 51)} C 222 40 258 40 ${pt(1, 46, 51)} L ${pt(1, 52, 64)} Q ${CX} 73 ${pt(-1, 52, 64)} Z`} />
      )}

      {/* Centre back seam */}
      <path className={inside && lining !== "full" ? "dash" : "thin"} d={`M ${CX} 71 L ${CX} ${vents === "single" ? ventTop : 442}`} />
      <path className={inside && lining !== "full" ? "dash" : "thin"} d={sideSeam(-1, vents === "double" ? ventTop : 440)} />
      <path className={inside && lining !== "full" ? "dash" : "thin"} d={sideSeam(1, vents === "double" ? ventTop : 440)} />

      {vents === "single" && (
        <g>
          <path className="f" d={`M ${CX} ${ventTop} L ${CX - 7} 442.5 L ${CX + 3} 442.3 Z`} />
          <path className={ventCls} d={`M ${CX} ${ventTop} L ${CX - 7} 442.5`} />
          <path className="thin" d={`M ${CX - 6} ${ventTop} L ${CX + 4} ${ventTop}`} />
        </g>
      )}
      {vents === "double" &&
        [-1, 1].map((s) => (
          <g key={s}>
            <path className="f" d={`M ${pt(s, 63, ventTop)} L ${pt(s, 58, 441.4)} L ${pt(s, 68, 440.6)} Z`} />
            <path className={ventCls} d={`M ${pt(s, 63, ventTop)} L ${pt(s, 58, 441.4)}`} />
            <path className="thin" d={`M ${pt(s, 58, ventTop)} L ${pt(s, 68, ventTop)}`} />
          </g>
        ))}

      {belt && !inside && <path className="f" d={`M ${pt(-1, 90, 262)} L ${pt(1, 90, 262)} L ${pt(1, 91.4, 286)} L ${pt(-1, 91.4, 286)} Z`} />}

      {!inside && (
        <g>
          {cuffButtons(-1)}
          {cuffButtons(1)}
        </g>
      )}
    </svg>
  );
}
