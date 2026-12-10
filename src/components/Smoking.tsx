import { useEffect, useState } from "react";
import { ArrowRight, Check } from "@phosphor-icons/react";
import smokingImg from "../assets/smoking-dinner-jacket.webp";
import { STYLES, coloursOf, picksOf } from "../data/styles";
import { COLOURS_HREF } from "../route";
import { usePicks } from "../state";
import { SuitFigure } from "./ColouredSuit";
import { Bezel, Figure, Reveal, SectionHeading, Vn } from "./ui";

const SMOKING = STYLES.find((s) => s.id === "dinner")!;

type Piece = { name: string; vn?: string; body: string };

/* The parts follow the Vietnamese black tie references in the footer, which is where the Vietnamese terms come from. */
const PIECES: { title: string; items: Piece[] }[] = [
  {
    title: "The jacket",
    items: [
      { name: "Silk-faced lapels", vn: "ve lụa", body: "Peak or shawl, covered in satin or grosgrain. This is the clearest sign of all." },
      { name: "One covered button", vn: "nút bọc", body: "A single button at the waist, covered in the lapel silk. The sleeve buttons match it." },
      { name: "Jetted pockets", body: "Slits edged in the same silk, with no flaps. No vent is the traditional back, two side vents the comfortable one." },
    ],
  },
  {
    title: "The trousers",
    items: [
      { name: "Silk side stripe", vn: "quần sọc lụa bên hông", body: "One band of the lapel silk down the outer seam of each leg." },
      { name: "A clean waist", body: "No belt loops and no turn-ups. Side adjusters or braces hold the trousers up." },
    ],
  },
  {
    title: "Worn with it",
    items: [
      { name: "Bow tie", vn: "nơ cổ", body: "Black, in the same silk as the lapels. One you tie yourself sits better than a ready-made one." },
      { name: "Pleated-front shirt", vn: "ngực xếp ly", body: "White, with double cuffs. A turn-down collar is the usual choice now, a wing collar the older one." },
      { name: "Cufflinks", vn: "khuy măng sét", body: "In place of cuff buttons, in plain black or silver. Studs can replace the front buttons too." },
      { name: "Cummerbund or waistcoat", body: "Optional. Either one covers the strip of shirt between the jacket button and the trousers." },
      { name: "Patent shoes", vn: "giày da bóng", body: "Black patent oxfords, or plain black oxfords polished hard." },
    ],
  },
];

const DECISIONS = [
  { name: "Black or midnight blue", body: "Both are correct and equally formal. Midnight blue looks a little richer under evening light. Take one of the two before anything coloured." },
  { name: "Peak or shawl", body: "Peak is the sharper shape and makes the shoulders look wider. Shawl is rounder and softer, and flatters a round or square face." },
  { name: "Satin or grosgrain", body: "Satin shines and is the usual choice. Grosgrain is ribbed and matte, shows marks less and looks calmer in flash photographs." },
  { name: "What undoes it", body: "A long tie in place of the bow, a pocket square cut from the lapel satin, or wearing it by day. Fold a white linen square flat instead." },
];

export default function Smoking() {
  const { applyStyle } = usePicks();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!loaded) return;
    const timer = setTimeout(() => setLoaded(false), 2600);
    return () => clearTimeout(timer);
  }, [loaded]);

  return (
    <section id="smoking" className="mx-auto max-w-[1280px] px-5 pb-20 md:px-10 md:pb-28">
      <div className="border-t border-line pt-20 md:pt-28">
        <SectionHeading
          title="The smoking, piece by piece"
          lead="Smoking, tuxedo and dinner suit are one garment under three names. A black suit with a bow tie is not one. These are the parts that make the difference, each with the word to use at the counter."
        />
      </div>

      <div className="mt-14 grid items-start gap-10 lg:grid-cols-[minmax(0,21rem)_1fr] lg:gap-16">
        <Reveal className="mx-auto w-full max-w-[21rem]">
          <Figure
            src={smokingImg}
            alt="A midnight-blue dinner jacket on a dress form: one covered button, wide peak lapels faced in black satin, jetted pockets, a white pleated-front shirt with black studs, a black bow tie and a white pocket square folded flat"
            caption="Midnight blue, satin peak lapels, one covered button and a square folded flat."
            ratio="2 / 3"
          />
        </Reveal>

        <div className="grid gap-10">
          {PIECES.map((group, i) => (
            <Reveal key={group.title} index={i}>
              <h3 className="border-b-2 border-ink pb-2 text-xl font-semibold">{group.title}</h3>
              <dl className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
                {group.items.map((item) => (
                  <div key={item.name}>
                    <dt className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                      <span className="font-display text-[1.05rem] font-semibold">{item.name}</span>
                      {item.vn && <Vn>{item.vn}</Vn>}
                    </dt>
                    <dd className="mt-1 text-[0.95rem] text-ink-soft">{item.body}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
      </div>

      <Reveal className="mt-14">
        <Bezel innerClassName="grid items-center gap-8 p-5 sm:p-8 md:grid-cols-[minmax(0,15rem)_1fr] md:gap-12 lg:p-10">
          <SuitFigure picks={picksOf(SMOKING)} colours={coloursOf(SMOKING)} className="mx-auto w-full max-w-[15rem]" />
          <div>
            <h3 className="text-2xl font-semibold md:text-3xl">Four things to settle</h3>
            <dl className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
              {DECISIONS.map((d) => (
                <div key={d.name}>
                  <dt className="font-display text-[1.05rem] font-semibold">{d.name}</dt>
                  <dd className="mt-1 text-[0.92rem] text-ink-soft">{d.body}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  applyStyle(SMOKING);
                  setLoaded(true);
                }}
                className="group flex h-12 items-center gap-3 rounded-full bg-ink py-1.5 pr-1.5 pl-5 font-semibold whitespace-nowrap text-paper transition-transform duration-300 ease-out-soft active:scale-[0.97]"
              >
                <span aria-live="polite">{loaded ? "Loaded into the builder" : "Use this style"}</span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-paper/15 transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5">
                  {loaded ? <Check size={16} weight="bold" /> : <ArrowRight size={16} weight="bold" />}
                </span>
              </button>
              <a href={COLOURS_HREF} className="flex h-12 items-center rounded-full border border-line-strong px-5 font-semibold whitespace-nowrap transition-colors duration-300 hover:bg-ink/[0.06] active:scale-[0.97]">
                Choose colours
              </a>
            </div>
          </div>
        </Bezel>
      </Reveal>
    </section>
  );
}
