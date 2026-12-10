import { useState, type ReactNode } from "react";
import JacketFront from "../sketches/JacketFront";
import JacketBack from "../sketches/JacketBack";
import Trousers from "../sketches/Trousers";
import { Bezel, Reveal, SectionHeading, Vn } from "./ui";

type Term = { n: number; name: string; vn?: string; body: string; x: number; y: number };

// Pin positions are in each sketch's own drawing units.
const FRONT: Term[] = [
  { n: 1, name: "Collar", vn: "cổ áo", body: "The band around the neck. It should lie flat against your shirt collar all the way round.", x: 291, y: 72 },
  { n: 2, name: "Gorge and notch", body: "The gorge is the seam joining collar to lapel. The notch is the gap it leaves. A higher gorge looks more modern.", x: 290, y: 115 },
  { n: 3, name: "Lapel", vn: "ve áo", body: "The folded-back front edge. It rolls open from the top fastened button; the buttonhole in it is for a flower.", x: 267, y: 172 },
  { n: 4, name: "Shoulder", vn: "vai áo", body: "From collar to sleeve. The seam has to end at the edge of your own shoulder bone.", x: 158, y: 70 },
  { n: 5, name: "Sleeve", vn: "tay áo", body: "Should hang clean without twisting, and end at the wrist bone.", x: 100, y: 250 },
  { n: 6, name: "Breast pocket", vn: "túi ngực", body: "A slanted welt pocket on the left chest. It exists for a pocket square.", x: 314, y: 198 },
  { n: 7, name: "Front dart", body: "A stitched tuck that shapes the waist. How much the jacket nips in is the waist suppression (chiết eo).", x: 302, y: 264 },
  { n: 8, name: "Waist button", vn: "cúc / nút", body: "The one you actually fasten. Its height is the button stance and sets the length of the V. Cúc is northern, nút southern.", x: 240, y: 272 },
  { n: 9, name: "Hip pocket", vn: "túi hông", body: "Flap, jetted or patch. The clearest signal of how formal the jacket is.", x: 180, y: 351 },
  { n: 10, name: "Quarters", body: "The front edges below the last button. Cut away, they show more trouser and lengthen the leg. Closed is more formal.", x: 240, y: 424 },
];
const BACK: Term[] = [
  { n: 11, name: "Back seam", body: "The centre seam that shapes the back to your spine. The cloth across it should lie smooth.", x: 240, y: 190 },
  { n: 12, name: "Vent", vn: "xẻ sau", body: "A slit in the back hem, single or double, that lets the jacket move when you sit.", x: 240, y: 394 },
  { n: 13, name: "Cuff buttons", vn: "cúc tay", body: "Usually four. Working buttonholes that open are a made-to-measure detail.", x: 389, y: 373 },
];
const TROUSERS: Term[] = [
  { n: 14, name: "Waistband", vn: "cạp quần", body: "The band at the top, finished with belt loops or side adjusters.", x: 196, y: 54 },
  { n: 15, name: "Pleat", vn: "ly quần", body: "A fold below the waistband that opens for room when you sit.", x: 111, y: 94 },
  { n: 16, name: "Fly", body: "The front opening, zip or buttons, covered by a strip of cloth.", x: 165, y: 116 },
  { n: 17, name: "Side pocket", vn: "túi quần", body: "Slanted or set into the side seam. If it gapes open, the hips are too tight.", x: 239, y: 94 },
  { n: 18, name: "Rise", body: "The length from the crotch seam (đũng quần) up to the top of the waistband.", x: 150, y: 156 },
  { n: 19, name: "Crease", vn: "đường ly", body: "The pressed line down the centre of each leg. It should fall straight to the shoe.", x: 105, y: 300 },
  { n: 20, name: "Hem", vn: "gấu / lai", body: "The bottom edge, plain or with a turn-up. Gấu in the north, lai in the south.", x: 202, y: 462 },
];

function Plate({ children, terms, box, active, onActive }: { children: ReactNode; terms: Term[]; box: [number, number, number, number]; active: number | null; onActive: (n: number | null) => void }) {
  const [bx, by, bw, bh] = box;
  return (
    <div className="relative">
      {children}
      {terms.map((t) => (
        <button
          key={t.n}
          type="button"
          aria-label={`${t.n}: ${t.name}`}
          onMouseEnter={() => onActive(t.n)}
          onMouseLeave={() => onActive(null)}
          onFocus={() => onActive(t.n)}
          onBlur={() => onActive(null)}
          onClick={() => onActive(t.n)}
          style={{ left: `${((t.x - bx) / bw) * 100}%`, top: `${((t.y - by) / bh) * 100}%` }}
          className={`absolute flex h-[1.35rem] w-[1.35rem] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[0.66rem] font-bold ring-2 ring-surface transition-[transform,background-color,color] duration-300 ease-out-soft ${
            active === t.n ? "scale-[1.35] bg-ink text-paper" : "bg-accent text-accent-ink"
          }`}
        >
          {t.n}
        </button>
      ))}
    </div>
  );
}

function TermList({ terms, active, onActive, className = "" }: { terms: Term[]; active: number | null; onActive: (n: number | null) => void; className?: string }) {
  return (
    <ul className={`grid gap-x-8 gap-y-1 ${className}`}>
      {terms.map((t) => (
        <li
          key={t.n}
          onMouseEnter={() => onActive(t.n)}
          onMouseLeave={() => onActive(null)}
          className={`flex gap-3.5 rounded-[10px] px-3 py-2.5 transition-colors duration-300 ${active === t.n ? "bg-ink/[0.06]" : ""}`}
        >
          <span
            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[0.7rem] font-bold transition-colors duration-300 ${
              active === t.n ? "bg-ink text-paper" : "bg-accent text-accent-ink"
            }`}
          >
            {t.n}
          </span>
          <div>
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-display text-[1.05rem] font-semibold">{t.name}</span>
              {t.vn && <Vn>{t.vn}</Vn>}
            </p>
            <p className="mt-0.5 text-[0.92rem] text-ink-soft">{t.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Anatomy() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <section id="anatomy" className="bg-paper-2">
      <div className="mx-auto max-w-[1280px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          title="Twenty parts, named"
          lead={
            <>
              These are the words a tailor uses when asking what you want. Vietnamese terms are marked <Vn>like this</Vn> throughout the page.
            </>
          }
        />

        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <Reveal className="lg:sticky lg:top-24">
            <Bezel innerClassName="grid grid-cols-1 gap-1 p-3 min-[30rem]:grid-cols-2 sm:p-5">
              <Plate terms={FRONT} box={[66, 30, 348, 432]} active={active} onActive={setActive}>
                <JacketFront front="sb2" lapel="notch" lapelWidth="standard" shoulder="natural" pockets="flap" ticket={false} />
              </Plate>
              <Plate terms={BACK} box={[66, 30, 348, 432]} active={active} onActive={setActive}>
                <JacketBack vents="single" />
              </Plate>
            </Bezel>
            <p className="mt-3 px-1 text-sm text-ink-soft">Jacket front and back. Hover or tap a number.</p>
          </Reveal>
          <Reveal index={1}>
            <TermList terms={[...FRONT, ...BACK]} active={active} onActive={setActive} />
          </Reveal>
        </div>

        <div className="mt-16 grid items-center gap-10 border-t border-line pt-16 lg:grid-cols-[minmax(0,17rem)_1fr] lg:gap-14">
          <Reveal className="mx-auto w-full max-w-[17rem]">
            <Bezel innerClassName="p-4 sm:p-5">
              <Plate terms={TROUSERS} box={[24, 8, 252, 480]} active={active} onActive={setActive}>
                <Trousers rise="mid" pleats="single" waistband="loops" hem="cuffed" leg="regular" />
              </Plate>
            </Bezel>
          </Reveal>
          <Reveal index={1}>
            <TermList terms={TROUSERS} active={active} onActive={setActive} className="sm:grid-cols-2" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
