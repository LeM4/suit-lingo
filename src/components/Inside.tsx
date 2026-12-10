import liningImg from "../assets/lining-inside-pocket.webp";
import { INSIDE_GROUPS } from "../data/options";
import JacketInside from "../sketches/JacketInside";
import { usePicks } from "../state";
import { Choice } from "./OptionGroup";
import { insideSpec } from "./optionSketch";
import { Bezel, Figure, Reveal, SectionHeading } from "./ui";

const TOUCHES = [
  { name: "Pick stitching", body: "A row of small visible stitches just inside the edge of the lapels and pocket flaps. It looks hand-sewn and is often done by machine, so ask which." },
  { name: "Milanese buttonhole", body: "The lapel buttonhole worked by hand over a silk cord, so it stands up raised and glossy." },
  { name: "Contrast buttonhole", body: "The last sleeve buttonhole, or the lapel one, sewn in a coloured thread. Easy to overdo." },
  { name: "Under-collar felt", body: "The felt beneath the collar in a second colour. It only shows when you turn the collar up." },
  { name: "Sleeve lining", body: "Sleeves usually get a striped lining of their own, so your arm slides in easily." },
  { name: "Satin facings", body: "Lapels covered in satin or ribbed grosgrain. This is what turns a suit jacket into a dinner jacket." },
];

export default function Inside() {
  const { picks } = usePicks();
  return (
    <section id="inside" className="mx-auto max-w-[1280px] px-5 py-20 md:px-10 md:py-28">
      <SectionHeading
        title="Inside the jacket"
        lead="This is the part tailors post pictures of and shops never offer off the rack: the lining, the inside pockets and your name. None of it shows when the jacket is closed, and all of it is cheap to add while the jacket is being made for you."
      />

      <Reveal className="mt-12">
        <Bezel innerClassName="grid gap-8 p-5 sm:p-8 md:grid-cols-[minmax(0,14rem)_1fr] md:gap-12 lg:p-10">
          <div className="mx-auto w-full max-w-[14rem]">
            <JacketInside {...insideSpec(picks)} />
            <p className="mt-3 text-center text-sm text-ink-soft">The left front, held open. Cloth facing on the right, lining on the left.</p>
          </div>
          <div className="grid content-start gap-x-10 gap-y-9 sm:grid-cols-2">
            {INSIDE_GROUPS.map((group) => (
              <Choice key={group.id} group={group} />
            ))}
          </div>
        </Bezel>
      </Reveal>

      <div className="mt-14 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 lg:order-1">
          <h3 className="text-2xl font-semibold md:text-3xl">More custom touches</h3>
          <p className="mt-3 max-w-[56ch] text-ink-soft">Small things a made-to-measure shop will do if you ask, and will not mention if you do not.</p>
          <dl className="mt-7 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {TOUCHES.map((touch) => (
              <div key={touch.name}>
                <dt className="font-display text-[1.05rem] font-semibold">{touch.name}</dt>
                <dd className="mt-1 text-[0.92rem] text-ink-soft">{touch.body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <Reveal index={1} className="order-1 lg:order-2">
          <Figure
            src={liningImg}
            alt="A navy jacket held open to show a burgundy paisley lining, a line of gold piping along the cloth facing, an inside pocket closed by a pointed flap with a horn button, a pen pocket and two embroidered initials"
            caption="A patterned lining, contrast piping, a button-tab pocket, a pen pocket and embroidered initials."
            ratio="3 / 2"
          />
        </Reveal>
      </div>
    </section>
  );
}
