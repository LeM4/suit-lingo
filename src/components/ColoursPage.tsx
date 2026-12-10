import type { CSSProperties, ReactNode } from "react";
import { ArrowLeft, ArrowRight, Check } from "@phosphor-icons/react";
import swatchImg from "../assets/swatch-books.webp";
import {
  BUTTONS,
  CLOTHS,
  LININGS,
  PATTERN_NAMES,
  PATTERN_ORDER,
  STYLE_LABEL,
  TRIMS,
  currentOutfit,
  facingHex,
  findButton,
  findCloth,
  findLining,
  findShirt,
  findShoes,
  findSquare,
  findTie,
  findTrim,
  neckOf,
  outfitsFor,
  styleOf,
  swatchYarn,
  tonalLining,
  wornWith,
  type Apart,
  type Cloth,
  type Colours,
  type Outfit,
  type Swatch,
} from "../data/colours";
import { findOption, isFaced, type Picks } from "../data/options";
import WeaveSwatch, { GARMENT_SCALE } from "../sketches/Weave";
import { usePicks } from "../state";
import JacketFront, { type Wear } from "../sketches/JacketFront";
import { TrouserBreak, type Break } from "../sketches/Details";
import { ColouredSuit, Dot, SuitFigure, wearOf } from "./ColouredSuit";
import { jacketSpec } from "./optionSketch";
import { Bezel, Figure, Reveal, Vn } from "./ui";

/* The reasoning behind the outfits, as the Vietnamese colour-matching references in the footer give it. */
const RULES = [
  {
    name: "Light and dark first, colour second",
    body: "Picture the outfit in a black-and-white photograph. Suit, shirt and tie should come out as three different greys. A tie the same depth as the jacket looks like a missing piece.",
  },
  { name: "Tie as dark as the shirt, or darker", body: "A white shirt takes almost any tie. A light blue or pink shirt needs one that is clearly darker." },
  { name: "One star per outfit", body: "If the tie is bright, the pocket square is white or cream. Never cut the tie and the square from the same cloth." },
  { name: "Darker suit, darker shoes", body: "The darker and more formal the suit, the darker and shinier the shoes. Pale suits take brown. The belt matches the shoes." },
];

const Tag = ({ children }: { children: ReactNode }) => (
  <span className="rounded-full border border-line-strong px-2 py-px text-[0.66rem] font-semibold tracking-wide text-ink-soft uppercase">{children}</span>
);

const sentence = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

function Step({ title, lead, children }: { title: string; lead?: ReactNode; children: ReactNode }) {
  return (
    <Reveal as="section" className="border-t border-line py-10 first:border-t-0 first:pt-0 md:py-12">
      <h2 className="text-2xl font-semibold md:text-[1.7rem]">{title}</h2>
      {lead && <p className="mt-2 max-w-[62ch] text-ink-soft">{lead}</p>}
      <div className="mt-6">{children}</div>
    </Reveal>
  );
}

/* Suggested swatches first, then the rest, as one row of pick-one chips. */
function Chips({ label, all, suggested, current, hexOf, onPick }: { label: string; all: Swatch[]; suggested: string[]; current: string; hexOf: (s: Swatch) => string; onPick: (id: string) => void }) {
  const ordered = [...suggested.map((id) => all.find((s) => s.id === id)!), ...all.filter((s) => !suggested.includes(s.id))];
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {ordered.map((s) => {
        const on = s.id === current;
        return (
          <button
            key={s.id}
            type="button"
            aria-pressed={on}
            onClick={() => onPick(s.id)}
            className={`flex items-center gap-2.5 rounded-full border py-1.5 pr-3.5 pl-2 text-[0.92rem] font-medium transition-colors duration-300 ease-out-soft active:scale-[0.97] ${
              on ? "border-ink bg-surface shadow-card" : suggested.includes(s.id) ? "border-line-strong hover:bg-ink/[0.05]" : "border-line text-ink-soft hover:border-line-strong hover:text-ink"
            }`}
          >
            <Dot hex={hexOf(s)} className="h-5 w-5" />
            {s.name}
            {on && <Check size={14} weight="bold" aria-hidden />}
          </button>
        );
      })}
    </div>
  );
}

function ClothGrid({ cloths, current, onPick, label }: { cloths: Cloth[]; current: string; onPick: (id: string) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 xl:grid-cols-5">
      {cloths.map((c) => {
        const on = c.id === current;
        return (
          <button
            key={c.id}
            type="button"
            aria-pressed={on}
            onClick={() => onPick(c.id)}
            className={`relative rounded-card border p-1.5 text-left transition-[border-color,background-color,transform] duration-300 ease-out-soft active:scale-[0.98] ${
              on ? "border-ink bg-surface shadow-card" : "border-line hover:border-line-strong"
            }`}
          >
            <span className="block aspect-[5/3] rounded-[9px] ring-1 ring-line-strong" style={{ background: c.hex }} />
            <span className="mt-2 block px-1 font-display text-[0.95rem] leading-tight font-semibold">{c.name}</span>
            <span className="mt-1 block min-h-[1.6rem] px-1 pb-1 text-[0.8rem]">{c.vn && <Vn>{c.vn}</Vn>}</span>
            {on && (
              <span aria-hidden className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-paper text-ink ring-1 ring-line-strong">
                <Check size={12} weight="bold" />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

type Piece = { hex: string; label: string };

/*
  One outfit, drawn where the colours actually meet: the chest, where jacket, shirt, tie and
  pocket square sit together, and the hem, where the trousers meet the shoes.
*/
function OutfitSketch({ picks, top, bottom, wear }: { picks: Picks; top: Colours; bottom: Colours; wear?: Wear }) {
  return (
    <span aria-hidden className="grid grid-cols-[1.28fr_1fr] items-end gap-3 rounded-[9px] bg-ink/[0.04] px-4 pt-4 pb-3">
      <ColouredSuit colours={top}>
        <JacketFront {...jacketSpec(picks)} wear={wear} viewBox="128 30 224 238" />
      </ColouredSuit>
      <ColouredSuit colours={bottom}>
        <TrouserBreak kind={picks.brk as Break} cuffed={picks.hem === "cuffed"} stripe={isFaced(picks)} />
      </ColouredSuit>
    </span>
  );
}

function OutfitText({ name, why, pieces, selected = false }: { name: string; why: string; pieces: Piece[]; selected?: boolean }) {
  return (
    <span className="block px-1.5 pt-3.5 pb-1.5">
      <span className="flex items-center justify-between gap-3">
        <span className="font-display text-[1.12rem] leading-tight font-semibold">{name}</span>
        {selected && (
          <span aria-hidden className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-paper">
            <Check size={14} weight="bold" />
          </span>
        )}
      </span>
      <span className="mt-1.5 block text-[0.92rem] leading-relaxed text-ink-soft">{why}</span>
      <span className="mt-3.5 grid gap-1.5 text-[0.9rem] font-medium">
        {pieces.map((p) => (
          <span key={p.label} className="flex items-center gap-2.5">
            <Dot hex={p.hex} />
            {p.label}
          </span>
        ))}
      </span>
    </span>
  );
}

const CARD = "flex flex-col rounded-card border p-1.5 text-left";

function outfitPieces(o: Outfit, picks: Picks, colours: Colours): Piece[] {
  const neck = neckOf(picks, { ...colours, tie: o.tie });
  const shirt = findShirt(o.shirt);
  const tie = findTie(o.tie);
  const square = findSquare(o.square);
  const shoes = findShoes(o.shoes);
  return [
    { hex: shirt.hex, label: neck === "none" ? `${shirt.name} shirt or roll-neck` : `${shirt.name} shirt` },
    ...(neck === "tie" ? [{ hex: tie.hex, label: `${tie.name} tie` }] : neck === "bow" ? [{ hex: tie.hex, label: `${tie.name} bow tie` }] : []),
    ...(o.square === "none" ? [] : [{ hex: square.hex, label: `${square.name} pocket square` }]),
    { hex: shoes.hex, label: shoes.name },
  ];
}

function apartPieces(a: Apart): Piece[] {
  const jacket = findCloth(a.jacket);
  const trousers = findCloth(a.trousers);
  const shirt = findShirt(a.shirt);
  const tie = findTie(a.tie);
  const shoes = findShoes(a.shoes);
  return [
    { hex: jacket.hex, label: `${jacket.name} jacket` },
    { hex: trousers.hex, label: `${trousers.name} trousers` },
    { hex: shirt.hex, label: a.tie === "none" ? `${shirt.name} shirt, no tie` : `${shirt.name} shirt, ${tie.name.toLowerCase()} ${a.bow ? "bow tie" : "tie"}` },
    { hex: shoes.hex, label: shoes.name },
  ];
}

/* A piece in another colour is drawn in that cloth's own first weave, since it is a different garment. */
const inCloth = (colours: Colours, clothId: string): Colours => (clothId === colours.cloth ? colours : { ...colours, cloth: clothId, pattern: findCloth(clothId).patterns[0] });

export default function ColoursPage() {
  const { picks, colours, setColour, wear } = usePicks();
  const cloth = findCloth(colours.cloth);
  const tag = styleOf(picks);
  const suggestedCloths = CLOTHS.filter((c) => c.fits.includes(tag));
  const otherCloths = CLOTHS.filter((c) => !c.fits.includes(tag));
  const patterns = [...cloth.patterns, ...PATTERN_ORDER.filter((p) => !cloth.patterns.includes(p))];
  const hasPiping = picks.trim === "contrast";
  const isStand = picks.lapel === "mandarin";
  const faced = isFaced(picks);
  const facingName = findOption("facing", picks.facing).name.split(" ")[0].toLowerCase();
  const liningLook = findOption("liningStyle", picks.liningStyle).name.toLowerCase();
  const outfits = outfitsFor(cloth.id, picks);
  const chosen = currentOutfit(colours, picks);
  const clothName = cloth.name.toLowerCase();

  const summary: [string, string][] = [
    ["Cloth", `${cloth.name}, ${PATTERN_NAMES[colours.pattern].toLowerCase()}`],
    ["Lining", findLining(colours.lining).name],
    ["Buttons", faced ? `Covered in ${facingName}` : findButton(colours.buttons).name],
    ...(hasPiping ? ([["Piping", findTrim(colours.trim).name]] as [string, string][]) : []),
    ["Worn with", sentence(wornWith(picks, colours))],
  ];

  return (
    <div className="mx-auto max-w-[1280px] px-5 pt-28 pb-20 md:px-10 md:pt-32 md:pb-28">
      <header className="grid items-end gap-10 lg:grid-cols-[1fr_minmax(0,25rem)] lg:gap-16">
        <div className="hero-in">
          <a href="#jacket" className="group inline-flex items-center gap-2 rounded-full text-[0.92rem] font-semibold text-ink-soft transition-colors duration-300 hover:text-ink">
            <ArrowLeft size={15} weight="bold" className="transition-transform duration-300 ease-out-soft group-hover:-translate-x-0.5" />
            Back to the cut
          </a>
          <h1 className="mt-5 text-[2.5rem] font-semibold sm:text-5xl lg:text-[3.4rem]">Colours for your suit</h1>
          <p className="mt-5 max-w-[54ch] text-lg text-ink-soft">
            Pick a cloth colour and the page shows what to wear with it: shirts, ties, pocket squares and shoes, drawn on the suit you built. Then choose its pattern, lining and buttons.
          </p>
        </div>
        <Figure
          src={swatchImg}
          alt="Tailor's swatch books open on a table, with wool samples in navy, grey, black, brown, green, burgundy, sand and cream, beside squares of lining and rows of horn and brass buttons"
          ratio="3 / 2"
          eager
          className="hero-in [--d:120ms]"
        />
      </header>

      {/* On a phone the full preview scrolls away, so a small one stays pinned under the nav while you choose. */}
      <div className="sticky top-[4.75rem] z-30 mt-10 -mb-4 flex items-center gap-3 rounded-card border border-line bg-surface p-2.5 shadow-card lg:hidden" aria-hidden>
        <ColouredSuit colours={colours} className="w-14 shrink-0">
          <JacketFront {...jacketSpec(picks)} wear={wearOf(picks, colours)} />
        </ColouredSuit>
        <p className="min-w-0 text-sm leading-snug">
          <span className="block truncate font-display text-[1.02rem] font-semibold">
            {cloth.name}, {PATTERN_NAMES[colours.pattern].toLowerCase()}
          </span>
          <span className="block truncate text-ink-soft">{sentence(wornWith(picks, colours))}</span>
        </p>
      </div>

      <div className="mt-14 grid items-start gap-10 lg:grid-cols-[minmax(0,21rem)_1fr] lg:gap-14">
        <aside className="mx-auto w-full max-w-[24rem] lg:sticky lg:top-24 lg:max-h-[calc(100dvh-7rem)] lg:max-w-none lg:overflow-y-auto lg:pb-1" aria-label="Your suit in colour">
          <Bezel innerClassName="p-5">
            <p className="font-display text-lg font-semibold">Your suit</p>
            <SuitFigure picks={picks} colours={colours} inside className="mt-3" />
            <dl className="mt-4 space-y-1.5 border-t border-line pt-3 text-sm" aria-live="polite">
              {summary.map(([label, value]) => (
                <div key={label} className="grid grid-cols-[4.5rem_1fr] gap-x-3">
                  <dt className="text-ink-soft">{label}</dt>
                  <dd className="font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </Bezel>
          <a
            href="#order"
            className="group mt-4 flex h-12 items-center justify-between gap-3 rounded-full bg-ink py-1.5 pr-1.5 pl-5 font-semibold text-paper transition-transform duration-300 ease-out-soft active:scale-[0.98]"
          >
            Order card
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-paper/15 transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5">
              <ArrowRight size={16} weight="bold" />
            </span>
          </a>
        </aside>

        <div>
          <Step title="Cloth colour" lead={<>Screen colours are only a guide. Take the cloth to the door and look at it in daylight before you decide.</>}>
            <h3 className="mb-3 text-sm font-semibold text-ink-soft">Suggested for {STYLE_LABEL[tag]}</h3>
            <ClothGrid cloths={suggestedCloths} current={cloth.id} onPick={(id) => setColour("cloth", id)} label="Suggested cloth colours" />
            <h3 className="mt-7 mb-3 text-sm font-semibold text-ink-soft">Other colours</h3>
            <ClothGrid cloths={otherCloths} current={cloth.id} onPick={(id) => setColour("cloth", id)} label="Other cloth colours" />

            <div className="mt-7 rounded-card border border-line bg-surface/60 p-5" aria-live="polite">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <Dot hex={cloth.hex} className="h-6 w-6" />
                <h3 className="text-xl font-semibold">{cloth.name}</h3>
                {cloth.vn && <Vn>{cloth.vn}</Vn>}
                {!cloth.fits.includes(tag) && <Tag>Unusual for {STYLE_LABEL[tag]}</Tag>}
              </div>
              <p className="mt-3 max-w-[62ch]">{cloth.reads}</p>
              <p className="mt-2 max-w-[62ch] text-[0.95rem] text-ink-soft">Wear it to: {cloth.wear}</p>
            </div>
          </Step>

          <Step
            title={`What to wear with ${clothName}`}
            lead={
              isStand
                ? "A mandarin collar is worn without a tie. What changes is the layer under it: a band-collar shirt, a fine crew-neck or a thin roll-neck."
                : faced
                  ? "Your jacket has silk facings, which makes it an evening suit, and black tie leaves very little to choose."
                  : "Complete outfits that work with this colour, drawn on your own jacket. Pick one and it is added to your suit and to the order card."
            }
          >
            <div role="group" aria-label={`Outfits for ${clothName}`} className={`grid gap-3 sm:grid-cols-2 ${outfits.length === 3 ? "md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3" : ""}`}>
              {outfits.map((o) => {
                const on = o.id === chosen?.id;
                const worn = { ...colours, shirt: o.shirt, tie: o.tie, square: o.square, shoes: o.shoes };
                return (
                  <button
                    key={o.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => wear(o)}
                    className={`${CARD} transition-[border-color,background-color,transform] duration-300 ease-out-soft active:scale-[0.985] ${
                      on ? "border-ink bg-surface shadow-card" : "border-line bg-surface/55 hover:border-line-strong hover:bg-surface"
                    }`}
                  >
                    <OutfitSketch picks={picks} top={worn} bottom={worn} wear={wearOf(picks, worn)} />
                    <OutfitText name={o.name} why={o.why} pieces={outfitPieces(o, picks, colours)} selected={on} />
                  </button>
                );
              })}
            </div>

            {faced && !["black", "midnight"].includes(cloth.id) && (
              <p className="mt-5 max-w-[62ch] rounded-[10px] border border-line-strong px-4 py-3 text-[0.92rem] font-medium">
                A dinner jacket in {clothName} is worn with black evening trousers, not with trousers in the same cloth. Order the trousers in black with the silk stripe.
              </p>
            )}

            {!isStand && !faced && (
              <>
                <h3 className="mt-10 text-xl font-semibold">Jacket and trousers apart</h3>
                {cloth.apart.length > 0 ? (
                  <>
                    <p className="mt-2 max-w-[62ch] text-[0.95rem] text-ink-soft">A suit is also two separate pieces. These pairings with another colour are worth knowing before you choose the cloth.</p>
                    <div className={`mt-5 grid gap-3 ${cloth.apart.length > 1 ? "sm:grid-cols-2" : ""}`}>
                      {cloth.apart.map((a) => {
                        const top = { ...inCloth(colours, a.jacket), shirt: a.shirt, tie: a.tie, square: "none", shoes: a.shoes };
                        const bottom = { ...inCloth(colours, a.trousers), shoes: a.shoes };
                        const neck: Wear["neck"] = a.bow ? "bow" : a.tie === "none" ? "open" : "tie";
                        return (
                          <div key={a.id} className={`${CARD} border-line bg-surface/55 ${cloth.apart.length > 1 ? "" : "sm:grid sm:grid-cols-[minmax(0,19rem)_1fr] sm:items-center sm:gap-3"}`}>
                            <OutfitSketch picks={picks} top={top} bottom={bottom} wear={{ neck, studs: a.bow }} />
                            <OutfitText name={a.name} why={a.why} pieces={apartPieces(a)} />
                          </div>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <p className="mt-2 max-w-[62ch] text-[0.95rem] text-ink-soft">{cloth.apartNote}</p>
                )}

                <p className="mt-8 max-w-[62ch] border-l-2 border-ink pl-4">
                  <span className="font-semibold">Leave out with {clothName}:</span> <span className="text-ink-soft">{sentence(cloth.avoid)}</span>
                </p>

                <h3 className="mt-10 text-xl font-semibold">The rules behind these</h3>
                <dl className="mt-5 grid gap-x-10 gap-y-5 sm:grid-cols-2">
                  {RULES.map((rule) => (
                    <div key={rule.name}>
                      <dt className="font-display text-[1.02rem] font-semibold">{rule.name}</dt>
                      <dd className="mt-1 text-[0.92rem] text-ink-soft">{rule.body}</dd>
                    </div>
                  ))}
                </dl>
              </>
            )}

            <p className="mt-7 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-sm text-ink-soft">
              In Vietnamese: <Vn>sơ mi</Vn> shirt, <Vn>cà vạt</Vn> tie, <Vn>nơ</Vn> bow tie, <Vn>khăn túi</Vn> pocket square, <Vn>giày</Vn> shoes, <Vn>thắt lưng</Vn> belt.
            </p>
          </Step>

          <Step title="Weave and pattern" lead={cloth.patternNote}>
            <div role="group" aria-label="Weave and pattern" className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 xl:grid-cols-6">
              {patterns.map((p) => {
                const on = p === colours.pattern;
                const suggested = cloth.patterns.includes(p);
                return (
                  <button
                    key={p}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setColour("pattern", p)}
                    className={`relative rounded-card border p-1.5 text-left transition-[border-color,background-color,opacity,transform] duration-300 ease-out-soft active:scale-[0.98] ${
                      on ? "border-ink bg-surface shadow-card" : `border-line hover:border-line-strong ${suggested ? "" : "opacity-70 hover:opacity-100"}`
                    }`}
                  >
                    <span className="block overflow-hidden rounded-[9px] ring-1 ring-line" style={{ "--swatch-ink": cloth.hex, "--swatch-ground": swatchYarn(cloth.hex, p) } as CSSProperties}>
                      <WeaveSwatch kind={p} cells={p === "glencheck" ? 64 : p === "windowpane" ? 50 : 40} />
                    </span>
                    <span className="mt-2 block px-1 font-display text-[0.92rem] leading-tight font-semibold">{PATTERN_NAMES[p]}</span>
                    <span className="mt-1 block min-h-[1.5rem] px-1 pb-1">{suggested && <Tag>Suggested</Tag>}</span>
                    {on && (
                      <span aria-hidden className="absolute top-3 right-3 flex h-5 w-5 items-center justify-center rounded-full bg-paper text-ink ring-1 ring-line-strong">
                        <Check size={12} weight="bold" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            {!(colours.pattern in GARMENT_SCALE) && <p className="mt-4 text-sm text-ink-soft">Plain weaves are drawn as a flat colour on the suit. Their texture only shows close up, as in the swatch.</p>}
          </Step>

          <Step
            title="Lining"
            lead={
              <>
                The first chips are the safe and the classic choices for {clothName}. In the guide you chose a {liningLook} lining{picks.liningStyle === "patterned" ? ", so it is drawn with a small motif" : ""}.
              </>
            }
          >
            <Chips label="Lining colour" all={LININGS} suggested={cloth.linings} current={colours.lining} hexOf={(s) => (s.id === "tonal" ? tonalLining(cloth.hex) : s.hex)} onPick={(id) => setColour("lining", id)} />
          </Step>

          <Step
            title="Buttons"
            lead={faced ? undefined : "Buttons should match the cloth or sit a shade darker. If you are torn between two, take the quieter one. Horn and corozo look deeper than moulded plastic."}
          >
            {faced ? (
              <p className="flex max-w-[62ch] flex-wrap items-center gap-x-2.5 gap-y-1.5 text-ink-soft">
                <Dot hex={facingHex(cloth.hex)} className="h-5 w-5" />
                Your jacket has {facingName} facings, so its buttons are covered in the same silk: <Vn>nút bọc</Vn>
              </p>
            ) : (
              <>
                <Chips label="Buttons" all={BUTTONS} suggested={cloth.buttons} current={colours.buttons} hexOf={(s) => (s.id === "covered" ? cloth.hex : s.hex)} onPick={(id) => setColour("buttons", id)} />
                <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1.5 text-sm text-ink-soft">
                  In Vietnamese: <Vn>nút sừng</Vn> horn, <Vn>nút xà cừ</Vn> mother-of-pearl, <Vn>nút kim loại</Vn> metal, <Vn>cúc bọc vải</Vn> cloth-covered.
                </p>
              </>
            )}
          </Step>

          <Step
            title="Piping"
            lead={hasPiping ? "The colour of the cord along the collar and front edge. It also colours the belt keepers and the piping inside the jacket." : undefined}
          >
            {hasPiping ? (
              <Chips label="Piping colour" all={TRIMS} suggested={cloth.trims} current={colours.trim} hexOf={(s) => s.hex} onPick={(id) => setColour("trim", id)} />
            ) : (
              <p className="max-w-[62ch] text-ink-soft">
                Your jacket has no contrast piping. To add it, choose Contrast piping under{" "}
                <a href="#jacket" className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
                  Jacket
                </a>{" "}
                in the guide.
              </p>
            )}
          </Step>
        </div>
      </div>
    </div>
  );
}
