import { useId } from "react";

export type Front = "sb1" | "sb2" | "sb3r2" | "db";
export type Lapel = "notch" | "peak" | "shawl" | "mandarin";
export type LapelWidth = "slim" | "standard" | "wide";
export type Shoulder = "natural" | "padded" | "roped";
export type Pockets = "flap" | "jetted" | "patch" | "slanted";
export type Closure = "buttons" | "concealed";
export type Trim = "none" | "tonal" | "contrast";
export type Military = "none" | "straps" | "belt" | "both";
export type Facing = "none" | "satin" | "grosgrain";
/** What is worn under the jacket. Left out, the sketch stays a bare technical drawing. */
export type Wear = { neck: "tie" | "bow" | "open"; square?: boolean; studs?: boolean };
export type JacketPart =
  | "lapel"
  | "collar"
  | "shoulder"
  | "sleeve"
  | "buttons"
  | "pockets"
  | "breast"
  | "quarters"
  | "dart"
  | "military";

export type JacketFrontSpec = {
  front: Front;
  lapel: Lapel;
  lapelWidth: LapelWidth;
  shoulder: Shoulder;
  pockets: Pockets;
  ticket: boolean;
  closure?: Closure;
  trim?: Trim;
  military?: Military;
  facing?: Facing;
  wear?: Wear;
};

type Props = JacketFrontSpec & {
  highlight?: JacketPart[];
  viewBox?: string;
  className?: string;
  label?: string;
};

/*
  Flat technical drawing of a jacket front, drawn as worn and seen from the front.
  Scale is roughly 5 units per centimetre. Coordinates are written as (out, y) where
  "out" is the distance from the centre line toward that side's shoulder, so each
  side is the same code mirrored. Men's jackets close left over right, so the
  viewer's right panel is painted last and its edge crosses the centre line.
*/
const CX = 240;
const pt = (s: number, out: number, y: number) => `${(CX + s * out).toFixed(1)} ${y.toFixed(1)}`;

const SHOULDERS: Record<Shoulder, { out: number; y: number }> = {
  natural: { out: 112, y: 88 },
  padded: { out: 119, y: 79 },
  roped: { out: 112, y: 86 },
};
const LAPEL_W: Record<LapelWidth, number> = { slim: 29, standard: 40, wide: 52 };
const BUTTONS: Record<Front, number[]> = {
  sb1: [278],
  sb2: [272, 327],
  sb3r2: [272, 327],
  db: [272, 327],
};
// A mandarin collar has no lapel to roll open, so the front buttons run from the collar to the waist.
const STAND_ROWS = [108, 157, 206, 255, 304];
const NECK_Y = 84;

export function frontGeometry(front: Front, lapel: Lapel = "notch") {
  if (lapel === "mandarin") {
    const flat: (y: number) => number = () => 0;
    return { isDb: false, isStand: true, rows: STAND_ROWS, breakY: NECK_Y, edge: -8, rollOut: flat };
  }
  const isDb = front === "db";
  const rows = BUTTONS[front];
  const breakY = rows[0] - 14;
  const edge = isDb ? -40 : -10;
  const rollOut = (y: number) => 38 - (38 - edge) * ((y - 60) / (breakY - 60));
  return { isDb, isStand: false, rows, breakY, edge, rollOut };
}

/** Pure path builders for one jacket front. s is +1 for the viewer's right side, -1 for the left. */
export function jacketPaths({ front, lapel, lapelWidth, shoulder }: Pick<JacketFrontSpec, "front" | "lapel" | "lapelWidth" | "shoulder">) {
  const { isDb, isStand, rows, breakY, edge, rollOut } = frontGeometry(front, lapel);
  const tip = SHOULDERS[shoulder];
  const w = LAPEL_W[lapelWidth];
  const lastRow = rows[rows.length - 1];
  // Where the straight front edge ends and the hem begins.
  const edgeFoot = isDb || isStand ? 437 : lastRow + 18;

  const panel = (s: number) => {
    let d =
      `M ${pt(s, 38, 60)} L ${pt(s, 52, 63)} L ${pt(s, tip.out, tip.y)} ` +
      `Q ${pt(s, 95, 135)} ${pt(s, 98, 182)} ` +
      `C ${pt(s, 92, 215)} ${pt(s, 89, 250)} ${pt(s, 91, 278)} ` +
      `C ${pt(s, 93, 330)} ${pt(s, 99, 390)} ${pt(s, 101, 438)} `;
    if (isDb || isStand) {
      d += `Q ${pt(s, 40, 449)} ${pt(s, edge + 10, 447)} Q ${pt(s, edge, 447)} ${pt(s, edge, edgeFoot)} `;
    } else {
      const q = front === "sb1" ? 32 : 24;
      d += `Q ${pt(s, 60, 450)} ${pt(s, q, 447)} C ${pt(s, q - 24, 443)} ${pt(s, edge, 408)} ${pt(s, edge, edgeFoot)} `;
    }
    if (isStand) {
      // The front runs up to the base of the collar and follows the neckline back to the shoulder.
      return d + `L ${pt(s, edge, NECK_Y)} L ${pt(s, 1, NECK_Y)} C ${pt(s, 20, NECK_Y)} ${pt(s, 38, 75)} ${pt(s, 39, 60)} L ${pt(s, 38, 60)} Z`;
    }
    return d + `L ${pt(s, edge, breakY)} Z`;
  };

  const sleeve = (s: number) => {
    const { out, y } = tip;
    const head =
      shoulder === "roped"
        ? `C ${pt(s, out + 4, y - 6)} ${pt(s, out + 16, y - 3)} ${pt(s, out + 21, y + 18)} C ${pt(s, out + 26, y + 48)} ${pt(s, 140, 160)} ${pt(s, 143, 200)} `
        : shoulder === "padded"
          ? `C ${pt(s, out + 12, y + 8)} ${pt(s, 138, 140)} ${pt(s, 143, 200)} `
          : `C ${pt(s, out + 20, y + 12)} ${pt(s, 138, 150)} ${pt(s, 143, 200)} `;
    return (
      `M ${pt(s, out, y)} ${head}` +
      `C ${pt(s, 151, 270)} ${pt(s, 158, 340)} ${pt(s, 160, 392)} ` +
      `L ${pt(s, 118, 397)} ` +
      `C ${pt(s, 115, 330)} ${pt(s, 109, 250)} ${pt(s, 98, 182)} ` +
      `Q ${pt(s, 95, 135)} ${pt(s, out, y)} Z`
    );
  };

  /** lapelD and collarD are filled shapes. trimD is only the outer edge, where piping would run. */
  const lapelShapes = (s: number): { lapelD: string; collarD: string | null; hole: string | null; trimD: string } => {
    if (lapel === "mandarin") {
      // The band leans in toward the neck, so it is narrower at the top than at its base.
      const top = `L ${pt(s, 1, 71)} Q ${pt(s, 1, 64.5)} ${pt(s, 8, 64)} C ${pt(s, 20, 62.5)} ${pt(s, 31, 55)} ${pt(s, 34, 40)}`;
      return {
        lapelD: "",
        collarD: `M ${pt(s, 39, 60)} C ${pt(s, 38, 75)} ${pt(s, 20, NECK_Y)} ${pt(s, 1, NECK_Y)} ${top} Z`,
        hole: null,
        trimD: `M ${pt(s, 1, NECK_Y)} ${top}`,
      };
    }
    const gy = 103;
    const G = { out: rollOut(gy), y: gy };
    if (lapel === "shawl") {
      const outer =
        `L ${pt(s, 58, 65)} ` +
        `C ${pt(s, 60 + w * 0.5, 105)} ${pt(s, rollOut(165) + w + 6, 150)} ${pt(s, rollOut(200) + w * 0.92, 200)} ` +
        `C ${pt(s, rollOut(230) + w * 0.7, 232)} ${pt(s, edge + w * 0.34, breakY - 22)} ${pt(s, edge, breakY)}`;
      return {
        lapelD: `M ${pt(s, 38, 60)} Q ${pt(s, 40, 52)} ${pt(s, 46, 51)} ${outer} Z`,
        collarD: null,
        hole: null,
        trimD: `M ${pt(s, 46, 51)} ${outer}`,
      };
    }
    const isPeak = lapel === "peak";
    const NV = isPeak ? { out: G.out + 0.5 * w, y: gy + 0.27 * w } : { out: G.out + 0.52 * w, y: gy + 0.3 * w };
    const LT = isPeak
      ? { out: NV.out + 0.64 * w, y: NV.y - 0.52 * w }
      : { out: rollOut(NV.y + 0.17 * w) + w, y: NV.y + 0.17 * w };
    const CT = isPeak
      ? { out: NV.out + 0.5 * (LT.out - NV.out), y: NV.y + 0.5 * (LT.y - NV.y) }
      : { out: NV.out + 0.3 * w, y: NV.y - 0.27 * w };
    const span = breakY - LT.y;
    const lapelEdge =
      `L ${pt(s, LT.out, LT.y)} ` +
      (isPeak
        ? `C ${pt(s, LT.out - 7, LT.y + span * 0.32)} ${pt(s, edge + w * 0.55, breakY - span * 0.3)} ${pt(s, edge, breakY)}`
        : `C ${pt(s, LT.out + 1, LT.y + span * 0.38)} ${pt(s, edge + w * 0.5, breakY - span * 0.26)} ${pt(s, edge, breakY)}`);
    const collarEdge = `L ${pt(s, CT.out, CT.y)} Q ${pt(s, CT.out + 1, 82)} ${pt(s, 58, 65)} L ${pt(s, 46, 51)}`;
    // Lapel buttonhole: sits just under the gorge, parallel to it, on the wearer's left lapel.
    const hx = (NV.out + LT.out) / 2 - 3;
    const hy = Math.max(NV.y, LT.y) + 13;
    return {
      lapelD: `M ${pt(s, G.out, G.y)} L ${pt(s, NV.out, NV.y)} ${lapelEdge} Z`,
      collarD: `M ${pt(s, G.out, G.y)} L ${pt(s, NV.out, NV.y)} ${collarEdge} Q ${pt(s, 40, 52)} ${pt(s, 38, 60)} Z`,
      hole: `M ${pt(s, hx - 7, hy - 2)} L ${pt(s, hx + 7, hy + 2.5)}`,
      trimD: `M ${pt(s, NV.out, NV.y)} ${collarEdge} M ${pt(s, NV.out, NV.y)} ${lapelEdge}`,
    };
  };

  /** Shoulder strap (epaulette): lies along the shoulder seam and buttons down near the collar. */
  const strap = (s: number) => {
    const ax = 52;
    const ay = 63;
    const len = Math.hypot(tip.out - ax, tip.y - ay);
    const dx = (tip.out - ax) / len;
    const dy = (tip.y - ay) / len;
    const px = -dy;
    const py = dx;
    const at = (along: number, across: number) => pt(s, ax + dx * along + px * across, ay + dy * along + py * across);
    const width = 13;
    return {
      d: `M ${at(len - 2, 0.5)} L ${at(len - 2, width)} L ${at(15, width)} L ${at(6, width / 2 + 0.5)} L ${at(15, 0.5)} Z`,
      button: { x: CX + s * (ax + dx * 15 + px * (width / 2 + 0.5)), y: ay + dy * 15 + py * (width / 2 + 0.5) },
    };
  };

  return { panel, sleeve, lapelShapes, strap, tip, edgeFoot };
}

export default function JacketFront({
  front,
  lapel,
  lapelWidth,
  shoulder,
  pockets,
  ticket,
  closure = "buttons",
  trim = "none",
  military = "none",
  facing = "none",
  wear,
  highlight = [],
  viewBox = "66 30 348 432",
  className = "",
  label,
}: Props) {
  const uid = useId().replace(/:/g, "");
  const { isDb, isStand, rows, breakY, edge, rollOut } = frontGeometry(front, lapel);
  const hl = (part: JacketPart) => (highlight.includes(part) ? "hl" : "f");
  // Silk facings cover the lapels, the buttons and the pocket jets. A mandarin collar has no lapel to face.
  const faced = facing !== "none" && !isStand;
  const silk = (part: JacketPart) => (highlight.includes(part) ? "hl" : faced ? "sat" : "f");
  const { panel, sleeve, lapelShapes, strap, tip, edgeFoot } = jacketPaths({ front, lapel, lapelWidth, shoulder });
  const concealed = closure === "concealed";
  const hasStraps = military === "straps" || military === "both";
  const hasBelt = military === "belt" || military === "both";

  // Hip pockets. On a double-breasted front they move outward to clear the wrap.
  const pIn = isDb ? 34 : 24;
  const pOut = isDb ? 98 : 96;
  const pY = 338;
  const hipPocket = (s: number) => {
    const cls = hl("pockets");
    if (pockets === "jetted") {
      return <path className={silk("pockets")} d={`M ${pt(s, pIn, pY)} L ${pt(s, pOut, pY)} L ${pt(s, pOut, pY + 6)} L ${pt(s, pIn, pY + 6)} Z`} />;
    }
    if (pockets === "patch") {
      return (
        <g>
          <path
            className={cls}
            d={`M ${pt(s, pIn - 2, pY - 6)} L ${pt(s, pOut + 2, pY - 6)} L ${pt(s, pOut + 2, pY + 62)} Q ${pt(s, pOut + 2, pY + 78)} ${pt(s, pOut - 14, pY + 78)} L ${pt(s, pIn + 14, pY + 78)} Q ${pt(s, pIn - 2, pY + 78)} ${pt(s, pIn - 2, pY + 62)} Z`}
          />
          <path className="dash" d={`M ${pt(s, pIn - 2, pY + 3)} L ${pt(s, pOut + 2, pY + 3)}`} />
        </g>
      );
    }
    const slant = pockets === "slanted" ? 10 : 0;
    const yIn = pY - slant;
    const yOut = pY + slant;
    return (
      <path
        className={cls}
        d={`M ${pt(s, pIn, yIn)} L ${pt(s, pOut, yOut)} L ${pt(s, pOut, yOut + 21)} Q ${pt(s, pOut, yOut + 26)} ${pt(s, pOut - 5, yOut + 26 - slant * 0.14)} L ${pt(s, pIn + 5, yIn + 26 + slant * 0.14)} Q ${pt(s, pIn, yIn + 26)} ${pt(s, pIn, yIn + 21)} Z`}
      />
    );
  };

  const ticketPocket = () => {
    if (!ticket) return null;
    const s = -1;
    const a = pIn + 6;
    const b = pOut - 14;
    const slant = pockets === "slanted" ? 7 : 0;
    const y = pY - (pockets === "patch" ? 44 : 38);
    const yIn = y - slant;
    const yOut = y + slant;
    if (pockets === "jetted") {
      return <path className={hl("pockets")} d={`M ${pt(s, a, y)} L ${pt(s, b, y)} L ${pt(s, b, y + 6)} L ${pt(s, a, y + 6)} Z`} />;
    }
    return (
      <path
        className={hl("pockets")}
        d={`M ${pt(s, a, yIn)} L ${pt(s, b, yOut)} L ${pt(s, b, yOut + 15)} Q ${pt(s, b, yOut + 19)} ${pt(s, b - 4, yOut + 19)} L ${pt(s, a + 4, yIn + 19)} Q ${pt(s, a, yIn + 19)} ${pt(s, a, yIn + 15)} Z`}
      />
    );
  };

  const breastPocket = () => {
    const s = 1;
    const patch = pockets === "patch";
    // A pocket square shows as a flat band standing just above the pocket's top edge.
    const square = wear?.square ? (
      <path
        className="sq"
        d={
          patch
            ? `M ${pt(s, 53, 190.6)} L ${pt(s, 92, 185.8)} L ${pt(s, 92, 179)} L ${pt(s, 53, 183.8)} Z`
            : `M ${pt(s, 54, 195.5)} L ${pt(s, 92, 188.9)} L ${pt(s, 92, 182)} L ${pt(s, 54, 188.6)} Z`
        }
      />
    ) : null;
    return (
      <g>
        {square}
        <path
          className={hl("breast")}
          d={
            patch
              ? `M ${pt(s, 48, 192)} L ${pt(s, 97, 186)} L ${pt(s, 97, 232)} Q ${pt(s, 97, 243)} ${pt(s, 87, 244)} L ${pt(s, 58, 246)} Q ${pt(s, 48, 246)} ${pt(s, 48, 236)} Z`
              : `M ${pt(s, 50, 197)} L ${pt(s, 96, 189)} L ${pt(s, 96, 200)} L ${pt(s, 50, 208)} Z`
          }
        />
      </g>
    );
  };

  /*
    Shirt collar and neckwear. They are painted before the jacket fronts, so the fronts and
    lapels crop them to the opening exactly as cloth would.
  */
  const neckwear = () => {
    if (!wear || isStand) return null;
    const open = wear.neck === "open";
    // An open collar falls apart down to the first fastened button, so its V is deeper than a buttoned one.
    const leaf = (s: number) =>
      open
        ? `M ${pt(s, 31, 54)} L ${pt(s, 1.5, 101)} L ${pt(s, 24, 117)} L ${pt(s, 40, 72)} Z`
        : `M ${pt(s, 31, 54)} L ${pt(s, 2, 83)} L ${pt(s, 21, 108)} L ${pt(s, 40, 72)} Z`;
    const back = `M ${pt(-1, 31, 54)} C 226 46.5 254 46.5 ${pt(1, 31, 54)} L ${CX} ${open ? 101 : 92} Z`;
    return (
      <g>
        {/* Back of the shirt collar, standing inside the jacket collar. */}
        <path className="sh" d={back} />
        {open && <path className="shade" d={back} />}
        {open && <path className="shl" d={`M ${CX - 3.5} 104 L ${CX - 3.5} 240 M ${CX + 3.5} 104 L ${CX + 3.5} 240`} />}
        {wear.studs && (
          <g>
            {[7.5, 12.5, 17.5].map((o) => (
              <path key={o} className="shl" d={`M ${CX - o} 100 L ${CX - o} 240 M ${CX + o} 100 L ${CX + o} 240`} />
            ))}
            {[120, 148, 176].map((y) => (
              <circle key={y} className="stud" cx={CX} cy={y} r={2} />
            ))}
          </g>
        )}
        {wear.neck === "tie" && (
          <g>
            <path className="tie" d={`M ${CX - 4.5} 96 L ${CX + 4.5} 96 L ${CX + 13} 222 L ${CX} 238 L ${CX - 13} 222 Z`} />
            <path className="tie" d={`M ${CX - 7} 82.5 L ${CX + 7} 82.5 L ${CX + 4.5} 97 L ${CX - 4.5} 97 Z`} />
          </g>
        )}
        <path className="sh" d={leaf(-1)} />
        <path className="sh" d={leaf(1)} />
        {wear.neck === "bow" && (
          <g>
            {[-1, 1].map((s) => (
              <path key={s} className="tie" d={`M ${pt(s, 3, 84.5)} L ${pt(s, 25, 76)} Q ${pt(s, 28.5, 88)} ${pt(s, 25, 100)} L ${pt(s, 3, 91.5)} Z`} />
            ))}
            <rect className="tie" x={CX - 4.5} y={82.5} width={9} height={11} rx={2} />
          </g>
        )}
      </g>
    );
  };

  const left = lapelShapes(-1);
  const right = lapelShapes(1);
  const btn = `b ${silk("buttons")}`;

  /* Satin shines and grosgrain does not: a band of light along the lapel is the visible difference. */
  const sheen = (s: number, lapelD: string) => {
    if (!faced || facing !== "satin" || !lapelD || highlight.includes("lapel")) return null;
    const dx = edge - 38;
    const dy = breakY - 60;
    const len = Math.hypot(dx, dy);
    const nx = dy / len;
    const ny = -dx / len;
    const w = LAPEL_W[lapelWidth];
    const at = (t: number, off: number) => pt(s, 38 + dx * t + nx * off, 60 + dy * t + ny * off);
    const id = `sheen${s > 0 ? "r" : "l"}-${uid}`;
    return (
      <g>
        <clipPath id={id}>
          <path d={lapelD} />
        </clipPath>
        <path className="sheen" clipPath={`url(#${id})`} d={`M ${at(-0.1, w * 0.3)} L ${at(1.1, w * 0.3)} L ${at(1.1, w * 0.46)} L ${at(-0.1, w * 0.46)} Z`} />
      </g>
    );
  };

  const buttons = () => {
    if (concealed) {
      // Hidden buttons: all that shows is the row of stitching that holds the covering strip.
      const top = isStand ? NECK_Y + 5 : breakY + 3;
      return <path className={highlight.includes("buttons") ? "mark" : "dash"} d={`M ${pt(1, edge + 24, top)} L ${pt(1, edge + 24, edgeFoot - 14)}`} />;
    }
    if (isDb) {
      return (
        <g>
          {[217, ...rows].map((y, i) => {
            const o = i === 0 ? 39 : 28;
            return (
              <g key={y}>
                <circle className={btn} cx={CX - o} cy={y} r={6} />
                <circle className={btn} cx={CX + o} cy={y} r={6} />
              </g>
            );
          })}
        </g>
      );
    }
    return (
      <g>
        {rows.map((y) => (
          <g key={y}>
            <path className="thin" d={`M ${CX - 9} ${y} L ${CX - 3} ${y}`} />
            <circle className={btn} cx={CX} cy={y} r={isStand ? 5 : 6} />
          </g>
        ))}
        {front === "sb3r2" && !isStand && (
          <g>
            {/* The third button rolls into the lapel: only its buttonhole shows on the fold. */}
            <path className="thin" d={`M ${pt(1, rollOut(218) + 2, 217)} L ${pt(1, rollOut(218) + 12, 219)}`} />
            <circle className={btn} cx={CX - rollOut(218) - 6} cy={218} r={5} />
          </g>
        )}
      </g>
    );
  };

  const epaulette = (s: number) => {
    if (!hasStraps) return null;
    const e = strap(s);
    return (
      <g>
        <path className={hl("military")} d={e.d} />
        <circle className={btn} cx={e.button.x} cy={e.button.y} r={2.6} />
      </g>
    );
  };

  const pipingCls = trim === "contrast" ? "piping mark" : "piping";
  const piping = (d: string) => (trim === "none" ? null : <path className={pipingCls} d={d} />);

  return (
    <svg className={`sketch ${className}`} viewBox={viewBox} role="img" aria-label={label ?? "Sketch of a suit jacket, front view"}>
      <path className={hl("sleeve")} d={sleeve(-1)} />
      <path className={hl("sleeve")} d={sleeve(1)} />

      {isStand ? (
        // Inside of the standing collar, seen over the top of the front band.
        <path className="t" d={`M ${pt(-1, 34, 40)} C 224 33 256 33 ${pt(1, 34, 40)} L ${pt(1, 38, 72)} L ${pt(-1, 38, 72)} Z`} />
      ) : (
        <g>
          {/* Inside of the back: lining seen through the opening, and the collar standing behind the neck. */}
          <path className={wear ? "sh" : "t"} d={`M ${pt(-1, 38, 60)} L ${pt(1, 38, 60)} L ${CX} ${breakY} Z`} />
          <path className={hl("collar")} d={`M ${pt(-1, 46, 51)} C 222 39 258 39 ${pt(1, 46, 51)} L ${pt(1, 38, 60)} C 262 51 218 51 ${pt(-1, 38, 60)} Z`} />
          {neckwear()}
        </g>
      )}

      <path className={hl("quarters")} d={panel(-1)} />
      <path className="dash" d={`M ${pt(-1, 64, 212)} L ${pt(-1, 61, pY - 8)}`} />
      {hipPocket(-1)}
      {ticketPocket()}
      {epaulette(-1)}
      {left.lapelD && <path className={silk("lapel")} d={left.lapelD} />}
      {sheen(-1, left.lapelD)}
      {left.collarD && <path className={hl("collar")} d={left.collarD} />}
      {piping(left.trimD)}

      <path className={hl("quarters")} d={panel(1)} />
      <path className={highlight.includes("dart") ? "mark" : "dash"} d={`M ${pt(1, 64, 212)} L ${pt(1, 61, pY - 8)}`} />
      {breastPocket()}
      {hipPocket(1)}
      {epaulette(1)}
      {right.lapelD && <path className={silk("lapel")} d={right.lapelD} />}
      {sheen(1, right.lapelD)}
      {right.collarD && <path className={hl("collar")} d={right.collarD} />}
      {right.hole && <path className="thin" d={right.hole} />}
      {piping(right.trimD)}
      {/* Only a collarless front carries the piping on down the edge; on a lapel it stops at the button. */}
      {isStand && piping(`M ${pt(1, edge, breakY)} L ${pt(1, edge, edgeFoot)}`)}

      {highlight.includes("shoulder") && (
        <g>
          <path className="mark" d={`M ${pt(-1, 54, 63.5)} L ${pt(-1, tip.out, tip.y)}`} />
          <path className="mark" d={`M ${pt(1, 54, 63.5)} L ${pt(1, tip.out, tip.y)}`} />
        </g>
      )}
      {buttons()}

      {hasBelt && (
        <g>
          <path className={hl("military")} d={`M ${pt(-1, 90, 262)} L ${pt(1, 90, 262)} L ${pt(1, 91.4, 286)} L ${pt(-1, 91.4, 286)} Z`} />
          {/* Two metal keepers either side of the centre, as on a dress-uniform belt. */}
          <rect className="mark" x={CX - 24} y={258.5} width={11} height={31} rx={1.5} />
          <rect className="mark" x={CX + 13} y={258.5} width={11} height={31} rx={1.5} />
        </g>
      )}
    </svg>
  );
}
