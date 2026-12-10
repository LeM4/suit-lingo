export type Rise = "low" | "mid" | "high";
export type Pleats = "flat" | "single" | "double";
export type Waistband = "loops" | "adjusters";
export type Hem = "plain" | "cuffed";
export type Leg = "slim" | "regular" | "wide";
export type TrouserPart = "waistband" | "pleats" | "pockets" | "crease" | "hem" | "fly" | "rise";

export type TrouserSpec = {
  rise: Rise;
  pleats: Pleats;
  waistband: Waistband;
  hem: Hem;
  leg: Leg;
  /** A band of silk down each outer seam, as on evening trousers. */
  stripe?: boolean;
};

type Props = TrouserSpec & {
  highlight?: TrouserPart[];
  /** Draws a dashed navel line so the three rises can be compared. */
  showNavel?: boolean;
  /** Draws the toes of a pair of shoes under the hems. Pair it with a taller viewBox. */
  shoes?: boolean;
  viewBox?: string;
  className?: string;
  label?: string;
};

/* Flat drawing of trousers, front view, roughly 4 units per centimetre. */
const CX = 150;
const pt = (s: number, out: number, y: number) => `${(CX + s * out).toFixed(1)} ${y.toFixed(1)}`;

const RISE: Record<Rise, { top: number; half: number }> = {
  low: { top: 66, half: 90 },
  mid: { top: 46, half: 85 },
  high: { top: 26, half: 81 },
};
const HEM_W: Record<Leg, number> = { slim: 66, regular: 78, wide: 94 };
const BAND = 16;
const CROTCH = 162;
const HEM_Y = 472;
/** The viewBox to use when the shoes are drawn. */
export const SHOD_VIEWBOX = "24 8 252 498";

export default function Trousers({
  rise,
  pleats,
  waistband,
  hem,
  leg,
  stripe = false,
  highlight = [],
  showNavel = false,
  shoes = false,
  viewBox = "24 8 252 480",
  className = "",
  label,
}: Props) {
  const { top, half } = RISE[rise];
  const seat = top + BAND;
  const hemW = HEM_W[leg];
  const inner = 13;
  const outer = inner + hemW;
  const kneeOut = 60 + hemW * 0.5;
  const on = (p: TrouserPart) => highlight.includes(p);

  const legs =
    `M ${pt(-1, half, seat)} C ${pt(-1, half + 8, seat + 30)} ${pt(-1, 102, 108)} ${pt(-1, 102, 132)} ` +
    `C ${pt(-1, 102, 200)} ${pt(-1, kneeOut, 300)} ${pt(-1, outer, HEM_Y)} L ${pt(-1, inner, HEM_Y)} ` +
    `C ${pt(-1, inner + 2, 360)} ${pt(-1, 9, 240)} ${CX} ${CROTCH} ` +
    `C ${pt(1, 9, 240)} ${pt(1, inner + 2, 360)} ${pt(1, inner, HEM_Y)} L ${pt(1, outer, HEM_Y)} ` +
    `C ${pt(1, kneeOut, 300)} ${pt(1, 102, 200)} ${pt(1, 102, 132)} ` +
    `C ${pt(1, 102, 108)} ${pt(1, half + 8, seat + 30)} ${pt(1, half, seat)} Z`;

  const band = `M ${pt(-1, half, top)} L ${pt(1, half, top)} L ${pt(1, half, seat)} L ${pt(-1, half, seat)} Z`;

  // The side stripe follows the outer seam, which in a front view is the outer edge of each leg.
  const STRIPE = 6.5;
  const sideStripe = (s: number) => {
    const k = STRIPE;
    return (
      `M ${pt(s, half, seat)} C ${pt(s, half + 8, seat + 30)} ${pt(s, 102, 108)} ${pt(s, 102, 132)} ` +
      `C ${pt(s, 102, 200)} ${pt(s, kneeOut, 300)} ${pt(s, outer, HEM_Y)} L ${pt(s, outer - k, HEM_Y)} ` +
      `C ${pt(s, kneeOut - k, 300)} ${pt(s, 102 - k, 200)} ${pt(s, 102 - k, 132)} ` +
      `C ${pt(s, 102 - k, 108)} ${pt(s, half + 8 - k, seat + 30)} ${pt(s, half - k, seat)} Z`
    );
  };

  const shoe = (s: number) => {
    const mid = inner + hemW / 2;
    return (
      <path
        className="shoe"
        d={
          `M ${pt(s, inner + 3, HEM_Y - 4)} L ${pt(s, outer - 3, HEM_Y - 4)} C ${pt(s, outer + 3, HEM_Y + 8)} ${pt(s, outer, HEM_Y + 26)} ${pt(s, mid, HEM_Y + 27)} ` +
          `C ${pt(s, inner, HEM_Y + 26)} ${pt(s, inner - 3, HEM_Y + 8)} ${pt(s, inner + 3, HEM_Y - 4)} Z`
        }
      />
    );
  };

  const pleatLines = (s: number) => {
    if (pleats === "flat") return null;
    const cls = on("pleats") ? "mark" : undefined;
    return (
      <g>
        <path className={cls} d={`M ${pt(s, 40, seat)} L ${pt(s, 37, seat + 64)}`} />
        <path className="thin" d={`M ${pt(s, 33, seat)} L ${pt(s, 37, seat + 50)}`} />
        {pleats === "double" && (
          <g>
            <path className={cls} d={`M ${pt(s, 60, seat)} L ${pt(s, 58, seat + 46)}`} />
            <path className="thin" d={`M ${pt(s, 54, seat)} L ${pt(s, 58, seat + 36)}`} />
          </g>
        )}
      </g>
    );
  };

  const creaseStart = pleats === "flat" ? seat + 34 : seat + 64;
  const crease = (s: number) => (
    <path className={on("crease") ? "mark" : "dash"} d={`M ${pt(s, 37, creaseStart)} L ${pt(s, inner + hemW / 2, HEM_Y - (hem === "cuffed" ? 20 : 0))}`} />
  );

  const pocket = (s: number) => (
    <path className={on("pockets") ? "mark" : undefined} d={`M ${pt(s, half - 15, seat)} Q ${pt(s, half - 4, seat + 40)} ${pt(s, 100.5, Math.max(seat + 62, 116))}`} />
  );

  const cuff = (s: number) =>
    hem === "cuffed" ? (
      <path className={on("hem") ? "hl" : "f"} d={`M ${pt(s, inner - 1.5, HEM_Y - 20)} L ${pt(s, outer + 1.5, HEM_Y - 20)} L ${pt(s, outer + 1.5, HEM_Y + 0.5)} L ${pt(s, inner - 1.5, HEM_Y + 0.5)} Z`} />
    ) : on("hem") ? (
      <path className="mark" d={`M ${pt(s, inner, HEM_Y)} L ${pt(s, outer, HEM_Y)}`} />
    ) : null;

  const loops = [-66, -32, 32, 66].map((o) => (
    <rect key={o} className="f" x={CX + o - 2.5} y={top - 2} width={5} height={BAND + 4} rx={1.2} />
  ));

  const adjuster = (s: number) => (
    <g>
      <path className={on("waistband") ? "f" : "f"} d={`M ${pt(s, half - 42, top + 4.5)} L ${pt(s, half - 12, top + 4.5)} L ${pt(s, half - 12, top + 11.5)} L ${pt(s, half - 42, top + 11.5)} Z`} />
      <rect className="f" x={CX + s * (half - 26) - 4.5} y={top + 2.5} width={9} height={11} rx={1.5} />
    </g>
  );

  return (
    <svg className={`sketch ${className}`} viewBox={viewBox} role="img" aria-label={label ?? "Sketch of suit trousers, front view"}>
      {showNavel && (
        <g>
          <path className="guide" d={`M 34 40 L 266 40`} />
          <text x={266} y={34} textAnchor="end">
            navel
          </text>
        </g>
      )}
      {shoes && shoe(-1)}
      {shoes && shoe(1)}
      <path className="f" d={legs} />
      {stripe && <path className="sat" d={sideStripe(-1)} />}
      {stripe && <path className="sat" d={sideStripe(1)} />}
      {pocket(-1)}
      {pocket(1)}
      {pleatLines(-1)}
      {pleatLines(1)}
      {crease(-1)}
      {crease(1)}

      {/* Fly: centre seam and the curved J-stitch on the wearer's left. */}
      <path className="thin" d={`M ${CX} ${seat} L ${CX} ${CROTCH}`} />
      <path className={on("fly") ? "mark" : "thin"} d={`M ${CX + 15} ${seat} L ${CX + 15} ${CROTCH - 34} Q ${CX + 15} ${CROTCH - 14} ${CX + 1} ${CROTCH - 10}`} />

      <path className={on("waistband") || on("rise") ? "hl" : "f"} d={band} />
      {waistband === "loops" ? (
        <g>
          {loops}
          <path className="thin" d={`M ${CX + 1} ${top} L ${CX + 1} ${seat}`} />
          <circle className="f" cx={CX + 8} cy={top + BAND / 2} r={3.2} />
        </g>
      ) : (
        <g>
          {/* Extended tab closure: no belt, so the band runs on past the fly. */}
          <path className="f" d={`M ${CX - 2} ${top} L ${CX + 26} ${top} L ${CX + 32} ${top + BAND / 2} L ${CX + 26} ${seat} L ${CX - 2} ${seat} Z`} />
          <circle className="f" cx={CX + 20} cy={top + BAND / 2} r={2.6} />
          {adjuster(-1)}
          {adjuster(1)}
        </g>
      )}

      {cuff(-1)}
      {cuff(1)}
    </svg>
  );
}
