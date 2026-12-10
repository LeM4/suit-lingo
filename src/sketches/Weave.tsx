import { useId, useMemo, type ReactNode } from "react";

export type WeaveKind =
  | "twill"
  | "plain"
  | "hopsack"
  | "pinstripe"
  | "chalkstripe"
  | "windowpane"
  | "herringbone"
  | "houndstooth"
  | "glencheck"
  | "sharkskin"
  | "birdseye"
  | "flannel";

type Weave = {
  w: number;
  h: number;
  /** Tone (0 = cloth ground shows light, 1 = full ink) of the thread lying on top at column i, row j. */
  tone: (i: number, j: number) => number;
};

const mod = (n: number, m: number) => ((n % m) + m) % m;
// 2/2 twill: each warp thread floats over two weft threads, stepping one across per row.
const twillUp = (i: number, j: number) => mod(i + j, 4) < 2;
const D = 0.92;
const L = 0.1;

/*
  Swatches are generated from the actual weave structure (which thread is on top where)
  and the thread colour order, so the patterns are the real ones rather than drawings of them.
*/
const WEAVES: Record<WeaveKind, Weave> = {
  twill: { w: 4, h: 4, tone: (i, j) => (twillUp(i, j) ? D : 0.62) },
  plain: { w: 2, h: 2, tone: (i, j) => (mod(i + j, 2) === 0 ? 0.86 : 0.5) },
  hopsack: { w: 4, h: 4, tone: (i, j) => (mod((i >> 1) + (j >> 1), 2) === 0 ? 0.88 : 0.42) },
  pinstripe: { w: 12, h: 4, tone: (i, j) => (twillUp(i, j) ? (i === 5 ? L : D) : 0.8) },
  chalkstripe: { w: 18, h: 4, tone: (i, j) => (twillUp(i, j) ? (i >= 7 && i <= 9 ? 0.28 : D) : 0.8) },
  windowpane: {
    w: 20,
    h: 20,
    tone: (i, j) => (twillUp(i, j) ? (i === 9 ? L : D) : j === 9 ? L : 0.8),
  },
  herringbone: {
    w: 16,
    h: 4,
    tone: (i, j) => {
      const up = i < 8 ? mod(i + j, 4) < 2 : mod(j - i, 4) < 2;
      return up ? D : 0.22;
    },
  },
  houndstooth: {
    w: 8,
    h: 8,
    tone: (i, j) => (twillUp(i, j) ? (i < 4 ? D : L) : j < 4 ? D : L),
  },
  glencheck: {
    w: 32,
    h: 32,
    tone: (i, j) => {
      const thread = (n: number) => (n < 16 ? (mod(n, 8) < 4 ? D : L) : mod(n, 4) < 2 ? D : L);
      return twillUp(i, j) ? thread(i) : thread(j);
    },
  },
  sharkskin: {
    w: 4,
    h: 4,
    tone: (i, j) => (twillUp(i, j) ? (mod(i, 2) === 0 ? D : 0.3) : mod(j, 2) === 0 ? D : 0.3),
  },
  birdseye: {
    w: 4,
    h: 4,
    tone: (i, j) => ((i === 0 && j === 0) || (i === 2 && j === 2) ? L : (i + j) % 2 === 0 ? D : 0.74),
  },
  // Flannel is brushed until the weave disappears, so it is drawn as a soft, structureless mottle.
  flannel: {
    w: 20,
    h: 20,
    tone: (i, j) => {
      const n = Math.sin(i * 12.9898 + j * 78.233) * 43758.5453;
      return 0.64 + 0.03 * Math.floor((n - Math.floor(n)) * 4);
    },
  },
};

type Run = { x: number; y: number; w: number; o: number };

// Merge equal neighbours in each row into one rect, so a pattern tile stays a few dozen nodes.
function runsOf(weave: Weave): Run[] {
  const out: Run[] = [];
  for (let j = 0; j < weave.h; j++) {
    let i = 0;
    while (i < weave.w) {
      const o = weave.tone(i, j);
      let n = 1;
      while (i + n < weave.w && weave.tone(i + n, j) === o) n++;
      out.push({ x: i, y: j, w: n, o });
      i += n;
    }
  }
  return out;
}

/**
 * Cloths whose pattern is large enough to read on a whole garment. The rest are drawn as a plain colour.
 * The number is the scale applied to the woven tile, for the two checks that are drawn from the real weave.
 */
export const GARMENT_SCALE: Partial<Record<WeaveKind, number>> = {
  pinstripe: 1,
  chalkstripe: 1,
  windowpane: 1,
  herringbone: 1,
  houndstooth: 2.1,
  glencheck: 1.25,
};

/**
 * A <pattern> for filling a garment sketch with a patterned cloth. Must sit inside an <svg><defs>.
 * Stripes, windowpane and herringbone are redrawn as clean lines: at garment size the true weave turns to noise.
 */
export function WeavePattern({ id, kind, ink, ground }: { id: string; kind: WeaveKind; ink: string; ground: string }) {
  const weave = WEAVES[kind];
  const runs = useMemo(() => runsOf(weave), [weave]);
  const tile = (w: number, h: number, marks: ReactNode) => (
    <pattern id={id} width={w} height={h} patternUnits="userSpaceOnUse">
      <rect width={w} height={h} fill={ink} />
      {marks}
    </pattern>
  );
  if (kind === "pinstripe") return tile(13, 13, <rect x={6} width={1.1} height={13} fill={ground} fillOpacity={0.85} />);
  if (kind === "chalkstripe") return tile(21, 21, <rect x={9.4} width={2.2} height={21} fill={ground} fillOpacity={0.5} />);
  if (kind === "windowpane") {
    return tile(
      46,
      46,
      <g fill={ground} fillOpacity={0.7}>
        <rect x={22.5} width={1} height={46} />
        <rect y={22.5} width={46} height={1} />
      </g>,
    );
  }
  if (kind === "herringbone") {
    // Columns of diagonal ribs that reverse direction, which is all a herringbone is.
    return tile(
      16,
      8,
      <path d="M 0 8 L 8 0 M 0 4 L 4 0 M 4 8 L 8 4 M 8 0 L 16 8 M 12 0 L 16 4 M 8 4 L 12 8" fill="none" stroke={ground} strokeOpacity={0.5} strokeWidth={1.2} strokeLinecap="square" />,
    );
  }
  const scale = GARMENT_SCALE[kind] ?? 1;
  return (
    <pattern id={id} width={weave.w} height={weave.h} patternUnits="userSpaceOnUse" patternTransform={`scale(${scale})`}>
      <rect width={weave.w} height={weave.h} fill={ground} />
      {runs.map((r) => (
        // Slight overlap hides hairline seams between cells when the pattern is scaled.
        <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={r.w + 0.04} height={1.04} fill={ink} fillOpacity={r.o} />
      ))}
    </pattern>
  );
}

export default function WeaveSwatch({ kind, cells = 40, className = "" }: { kind: WeaveKind; cells?: number; className?: string }) {
  const uid = useId().replace(/:/g, "");
  const weave = WEAVES[kind];
  const runs = useMemo(() => runsOf(weave), [weave]);

  return (
    <svg className={className} viewBox={`0 0 ${cells} ${cells}`} role="img" aria-label={`${kind} cloth swatch`} style={{ display: "block", width: "100%", height: "auto" }} shapeRendering="crispEdges">
      <defs>
        <pattern id={`w-${uid}`} width={weave.w} height={weave.h} patternUnits="userSpaceOnUse">
          {runs.map((r) => (
            <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width={r.w} height={1} style={{ fill: "var(--swatch-ink)", fillOpacity: r.o }} />
          ))}
        </pattern>
      </defs>
      <rect width={cells} height={cells} style={{ fill: "var(--swatch-ground)" }} />
      <rect width={cells} height={cells} fill={`url(#w-${uid})`} />
    </svg>
  );
}
