import canvasImg from "../assets/canvas-pad-stitching.webp";
import { CONSTRUCTION_GROUP } from "../data/options";
import { ConstructionPanel, type Construction } from "../sketches/Details";
import { usePicks } from "../state";
import { Bezel, Figure, Reveal, SectionHeading, Vn } from "./ui";

const FACTS: Record<Construction, { label: string; value: string }[]> = {
  fused: [
    { label: "Chest and lapel", value: "Flat, pressed to a crease" },
    { label: "Over the years", value: "Glue can bubble, for good" },
    { label: "Price and time", value: "Lowest, fastest" },
  ],
  half: [
    { label: "Chest and lapel", value: "Shaped, with a soft roll" },
    { label: "Over the years", value: "Bubbling only possible below the waist" },
    { label: "Price and time", value: "Moderate" },
  ],
  full: [
    { label: "Chest and lapel", value: "Shaped, soft roll, moulds to you" },
    { label: "Over the years", value: "No glue to fail" },
    { label: "Price and time", value: "Highest, slowest" },
  ],
};

export default function Build() {
  const { picks, setPick } = usePicks();
  const kind = picks.construction as Construction;
  const option = CONSTRUCTION_GROUP.options.find((o) => o.id === kind)!;

  return (
    <section id="build" className="bg-paper-2">
      <div className="mx-auto max-w-[1280px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          title="What is inside the jacket"
          lead="Between the cloth and the lining sits a hidden layer that gives the chest its shape. You cannot see it, and it is the biggest quality difference between two suits that look the same on the hanger."
        />

        <Reveal className="mt-12">
          <Bezel innerClassName="grid gap-8 p-5 sm:p-8 md:grid-cols-[minmax(0,17rem)_1fr] md:gap-12 lg:p-10">
            <div className="mx-auto w-full max-w-[17rem]">
              <ConstructionPanel kind={kind} />
              <ul className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-ink-soft">
                <li className="flex items-center gap-2">
                  <span className="h-3.5 w-3.5 rounded-[4px] bg-accent ring-1 ring-line-strong" aria-hidden />
                  Stitched canvas
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-3.5 w-3.5 rounded-[4px] bg-[radial-gradient(circle,var(--ink)_1px,transparent_1.4px)] bg-[length:5px_5px] ring-1 ring-line-strong" aria-hidden />
                  Glued (fused)
                </li>
              </ul>
            </div>

            <div>
              <div role="group" aria-label="Construction type" className="inline-flex flex-wrap gap-1 rounded-full bg-ink/[0.06] p-1">
                {CONSTRUCTION_GROUP.options.map((o) => (
                  <button
                    key={o.id}
                    type="button"
                    aria-pressed={o.id === kind}
                    onClick={() => setPick("construction", o.id)}
                    className={`rounded-full px-4 py-2 text-[0.95rem] font-semibold transition-colors duration-300 ease-out-soft active:scale-[0.97] ${
                      o.id === kind ? "bg-ink text-paper" : "text-ink-soft hover:text-ink"
                    }`}
                  >
                    {o.name}
                  </button>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2">
                <h3 className="text-3xl font-semibold">{option.name}</h3>
                {option.vn && <Vn>{option.vn}</Vn>}
                {option.safe && <span className="rounded-full border border-line-strong px-2 py-px text-[0.66rem] font-semibold tracking-wide text-ink-soft uppercase">Safe pick</span>}
              </div>
              <p className="mt-3 max-w-[58ch] text-ink-soft">{option.changes}</p>

              <dl className="mt-7 grid gap-x-8 gap-y-5 border-t border-line pt-6 sm:grid-cols-3">
                {FACTS[kind].map((f) => (
                  <div key={f.label}>
                    <dt className="text-sm text-ink-soft">{f.label}</dt>
                    <dd className="mt-1 font-display text-[1.05rem] leading-snug font-semibold">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Bezel>
        </Reveal>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Figure
              src={canvasImg}
              alt="An unfinished navy jacket opened flat on a cutting table, with beige canvas laid over the chest and lapels and stitched in place, beside chalk, a thimble, shears and thread"
              caption="Canvas laid over the chest and lapels and stitched in place, before the lining covers it."
              ratio="3 / 2"
            />
          </Reveal>
          <Reveal index={1}>
            <h3 className="text-2xl font-semibold md:text-3xl">How to check, and what to ask</h3>
            <div className="mt-5 space-y-5 text-ink-soft">
              <p>
                <strong className="font-semibold text-ink">The pinch test.</strong> Pinch the outer cloth and the inner facing apart, first at the chest, then below the bottom button. A third layer floating between
                your fingers is canvas. Canvas at the chest only is half canvas. At both, full canvas. Nowhere, fused.
              </p>
              <p>
                <strong className="font-semibold text-ink">The lapel.</strong> Look at it edge-on. A canvassed lapel rolls away from the chest in a soft curve. A fused one is pressed to a flat, sharp crease.
              </p>
              <p>
                <strong className="font-semibold text-ink">In the shop.</strong> Most budget suits are fused, <Vn>dán keo</Vn>, unless you ask. Say the word canvas, ask whether it is half or full, and ask to see a
                jacket in progress. Canvas needs more time than a one-day order.
              </p>
              <p>
                <strong className="font-semibold text-ink">Interfacing.</strong> The general word for any stiffening layer inside a garment, <Vn>mex</Vn> in Vietnamese. It is also what keeps a collar firm, so a
                standing collar needs a firm one.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
