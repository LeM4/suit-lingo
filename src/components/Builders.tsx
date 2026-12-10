import cuffImg from "../assets/cuff-buttons.webp";
import turnUpImg from "../assets/trouser-turn-up.webp";
import { JACKET_GROUPS, TROUSER_GROUPS, WAISTCOAT_GROUP, describe, type GroupId, type Picks } from "../data/options";
import JacketFront from "../sketches/JacketFront";
import JacketBack from "../sketches/JacketBack";
import Trousers from "../sketches/Trousers";
import { COLOURS_HREF } from "../route";
import { usePicks } from "../state";
import OptionGroup from "./OptionGroup";
import { backSpec, jacketSpec, trouserSpec } from "./optionSketch";
import { Bezel, Figure, Reveal, SectionHeading } from "./ui";

const summarise = (groups: GroupId[], picks: Picks) =>
  groups
    .map((g) => describe(g, picks)?.name)
    .filter(Boolean)
    .join(", ");

function PreviewShell({ title, summary, children, colourLink = false }: { title: string; summary: string; children: React.ReactNode; colourLink?: boolean }) {
  return (
    <Bezel innerClassName="p-5">
      <p className="font-display text-lg font-semibold">{title}</p>
      <div className="mt-3">{children}</div>
      <p className="mt-4 border-t border-line pt-3 text-sm text-ink-soft" aria-live="polite">
        {summary}
      </p>
      {colourLink && (
        <a href={COLOURS_HREF} className="mt-3 inline-block text-sm font-semibold underline decoration-line-strong underline-offset-4 transition-colors duration-300 hover:decoration-ink">
          See it in colour
        </a>
      )}
    </Bezel>
  );
}

export function JacketPreview() {
  const { picks } = usePicks();
  return (
    <PreviewShell colourLink title="Your jacket" summary={summarise(["lapel", "front", "closure", "shoulder", "pockets", "vents", "trim", "facing", "military"], picks)}>
      <div className="grid grid-cols-2 gap-2">
        <JacketFront {...jacketSpec(picks)} label="Your jacket, front view" />
        <JacketBack {...backSpec(picks)} label="Your jacket, back view" />
      </div>
    </PreviewShell>
  );
}

export function TrouserPreview() {
  const { picks } = usePicks();
  return (
    <PreviewShell title="Your trousers" summary={summarise(["rise", "pleats", "waistband", "leg", "hem", "waistcoat"], picks)}>
      <div className="mx-auto max-w-[11.5rem]">
        <Trousers {...trouserSpec(picks)} label="Your trousers, front view" />
      </div>
    </PreviewShell>
  );
}

export function JacketBuilder() {
  return (
    <section id="jacket" className="bg-paper-2">
      <div className="mx-auto max-w-[1280px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow="Tap to choose"
          title="The jacket, decision by decision"
          lead="Every choice below is drawn on your own jacket, so the only thing that changes between two sketches is the option itself. Your picks collect on the order card at the end."
        />
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[minmax(0,21rem)_1fr] lg:gap-14">
          <div className="mx-auto w-full max-w-[24rem] lg:sticky lg:top-24 lg:max-w-none">
            <JacketPreview />
          </div>
          <div>
            {JACKET_GROUPS.map((group) => (
              <OptionGroup key={group.id} group={group} />
            ))}
            <Reveal className="grid items-center gap-6 border-t border-line pt-10 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-10">
              <Figure src={cuffImg} alt="A navy jacket cuff with four horn buttons set touching each other, each with a stitched buttonhole, and a band of white shirt cuff showing below" ratio="1 / 1" />
              <div>
                <h3 className="text-2xl font-semibold">What a finished cuff looks like</h3>
                <p className="mt-3 max-w-[52ch] text-ink-soft">
                  Four buttons set so they just touch, each with its own buttonhole, and a centimetre or so of shirt cuff showing below the sleeve. That sliver of shirt is the quickest way to tell a sleeve is the right
                  length.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function TrouserBuilder() {
  return (
    <section id="trousers" className="bg-paper-2">
      <div className="mx-auto max-w-[1280px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          title="The trousers"
          lead="Trousers get less attention than the jacket and cause more regret. Rise and length decide comfort, and both are decided standing in front of the mirror."
        />
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-[1fr_minmax(0,19rem)] lg:gap-14">
          <div className="order-2 lg:order-1">
            {[...TROUSER_GROUPS, WAISTCOAT_GROUP].map((group) => (
              <OptionGroup key={group.id} group={group} />
            ))}
            <Figure
              src={turnUpImg}
              alt="Charcoal wool trousers with a pressed crease and a turn-up at the hem, resting on brown leather oxford shoes"
              caption="Turn-ups with a slight break: one soft fold where the crease meets the shoe."
              ratio="1 / 1"
              className="mx-auto max-w-[20rem] lg:hidden"
            />
          </div>
          <div className="order-1 mx-auto w-full max-w-[20rem] lg:order-2 lg:max-w-none lg:self-stretch">
            <Figure
              src={turnUpImg}
              alt="Charcoal wool trousers with a pressed crease and a turn-up at the hem, resting on brown leather oxford shoes"
              caption="Turn-ups with a slight break: one soft fold where the crease meets the shoe."
              ratio="1 / 1"
              className="mb-6 hidden lg:block"
            />
            {/* Only the preview sticks, so the column never grows taller than the viewport. */}
            <div className="lg:sticky lg:top-24">
              <TrouserPreview />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
