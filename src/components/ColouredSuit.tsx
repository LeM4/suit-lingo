import { useId, type CSSProperties, type ReactNode } from "react";
import {
  buttonHex,
  contrastYarn,
  facingHex,
  findCloth,
  findShirt,
  findShoes,
  findSquare,
  findTie,
  findTrim,
  isDark,
  lineOn,
  liningHex,
  mix,
  neckOf,
  type Colours,
} from "../data/colours";
import type { Picks } from "../data/options";
import JacketFront, { type Wear } from "../sketches/JacketFront";
import JacketBack from "../sketches/JacketBack";
import JacketInside from "../sketches/JacketInside";
import Trousers, { SHOD_VIEWBOX } from "../sketches/Trousers";
import { Waistcoat, type WaistcoatKind } from "../sketches/Details";
import { GARMENT_SCALE, WeavePattern } from "../sketches/Weave";
import { backSpec, insideSpec, jacketSpec, trouserSpec } from "./optionSketch";

/** The shirt collar, neckwear and pocket square to draw on the jacket for the chosen outfit. */
export function wearOf(picks: Picks, colours: Colours): Wear | undefined {
  const neck = neckOf(picks, colours);
  const square = colours.square !== "none";
  // Above a mandarin collar nothing shows, so only a pocket square is left to draw.
  if (neck === "none") return square ? { neck: "open", square } : undefined;
  return { neck, square, studs: neck === "bow" };
}

/*
  Draws any sketches inside it in real colours. It only sets the --sk-* variables the
  sketches already read, plus a woven <pattern> when the cloth has one large enough to see.
*/
export function ColouredSuit({ colours, children, className = "" }: { colours: Colours; children: ReactNode; className?: string }) {
  const uid = useId().replace(/:/g, "");
  const cloth = findCloth(colours.cloth);
  const patterned = colours.pattern in GARMENT_SCALE;
  const lining = liningHex(colours);
  const shirt = findShirt(colours.shirt).hex;
  const tie = findTie(colours.tie).hex || "#151517";
  const square = findSquare(colours.square).hex || "#f7f7f4";
  const shoes = findShoes(colours.shoes).hex;
  const vars = {
    // The colour after the url() is the fallback paint if the pattern cannot be resolved.
    "--sk-fill": patterned ? `url(#cloth-${uid}) ${cloth.hex}` : cloth.hex,
    "--sk-stroke": lineOn(cloth.hex),
    "--sk-tint": shirt,
    "--sk-tint-stroke": isDark(shirt) ? "rgb(255 255 255 / 0.6)" : "rgb(22 26 34 / 0.6)",
    "--sk-accent": findTrim(colours.trim).hex,
    "--sk-button": buttonHex(colours),
    "--sk-facing": facingHex(cloth.hex),
    "--sk-sheen": "rgb(255 255 255 / 0.17)",
    "--sk-lining": lining,
    "--sk-lining-stroke": lineOn(lining),
    "--sk-motif": isDark(lining) ? "#ffffff" : "#1f232b",
    "--sk-monogram": isDark(lining) ? "#d9b866" : "#1f232b",
    "--sk-tie": tie,
    "--sk-tie-stroke": lineOn(tie),
    "--sk-square": square,
    "--sk-square-stroke": lineOn(square),
    "--sk-shoe": shoes,
    "--sk-shoe-stroke": lineOn(shoes),
    "--sk-sole": mix(shoes, "#000000", 0.5),
  } as CSSProperties;
  return (
    <div className={className} style={vars}>
      {patterned && (
        <svg width="0" height="0" aria-hidden style={{ position: "absolute" }}>
          <defs>
            <WeavePattern id={`cloth-${uid}`} kind={colours.pattern} ink={cloth.hex} ground={contrastYarn(cloth.hex)} />
          </defs>
        </svg>
      )}
      {children}
    </div>
  );
}

/* The whole chosen suit as worn: jacket front and back, trousers and shoes, and the waistcoat and jacket interior when asked for. */
export function SuitFigure({ picks, colours, inside = false, className = "" }: { picks: Picks; colours: Colours; inside?: boolean; className?: string }) {
  const hasWaistcoat = picks.waistcoat !== "none";
  const extras = Number(hasWaistcoat) + Number(inside);
  return (
    <ColouredSuit colours={colours} className={className}>
      <div className="grid grid-cols-2 gap-2">
        <JacketFront {...jacketSpec(picks)} wear={wearOf(picks, colours)} label="The chosen jacket in colour, front view" />
        <JacketBack {...backSpec(picks)} label="The chosen jacket in colour, back view" />
      </div>
      {/* One row for everything below the jacket; each piece narrows as more pieces join it. */}
      <div className="mt-3 flex items-end justify-center gap-[5%]">
        <div className={extras === 0 ? "w-[52%] max-w-[9.5rem]" : extras === 1 ? "w-[36%]" : "w-[30%]"}>
          <Trousers {...trouserSpec(picks)} shoes viewBox={SHOD_VIEWBOX} label="The chosen trousers and shoes in colour" />
        </div>
        {hasWaistcoat && (
          <div className={extras === 1 ? "w-[30%]" : "w-[25%]"}>
            <Waistcoat kind={picks.waistcoat as WaistcoatKind} />
          </div>
        )}
        {inside && (
          <div className={extras === 1 ? "w-[34%]" : "w-[29%]"}>
            <JacketInside {...insideSpec(picks)} label="The inside of the chosen jacket in colour" />
          </div>
        )}
      </div>
    </ColouredSuit>
  );
}

/* A round colour chip for lists and the order card. */
export function Dot({ hex, className = "" }: { hex: string; className?: string }) {
  return <span aria-hidden className={`inline-block h-4 w-4 shrink-0 rounded-full ring-1 ring-line-strong ${className}`} style={{ background: hex, printColorAdjust: "exact" }} />;
}
