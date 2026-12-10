import fittingImg from "../assets/fitting-chalk.webp";
import { Figure, Reveal, SectionHeading, Vn } from "./ui";

type Check = { name: string; right: string; wrong: string; say?: { vn: string; en: string } };

const CHECKS: Check[] = [
  {
    name: "Shoulders",
    right: "The seam ends at the edge of your shoulder bone and the sleeve drops away clean.",
    wrong: "A dent below the seam means too wide. A ridge and a tight upper arm means too narrow. Get this fixed first: it can barely be altered later.",
    say: { vn: "Vai hơi chật.", en: "The shoulders are a little tight." },
  },
  {
    name: "Collar",
    right: "The jacket collar hugs your shirt collar all the way round, with a little shirt showing above it at the back.",
    wrong: "A gap opening behind your neck, or a roll of cloth bunching just below the collar.",
  },
  {
    name: "Chest and waist",
    right: "Buttoned, the fronts lie flat and the lapels rest on your chest. A flat hand slides inside.",
    wrong: "Creases pulling in an X from the button, or lapels bowing outward, mean too tight. Loose folds mean too big.",
    say: { vn: "Bóp eo vào hai phân.", en: "Take the waist in two centimetres." },
  },
  {
    name: "Jacket length",
    right: "It covers your seat. With arms relaxed, the hem sits about level with your thumb knuckle.",
    wrong: "Seat showing below the hem is too short. A hem past your fingertips shortens your legs.",
  },
  {
    name: "Sleeve length",
    right: "The sleeve ends at the wrist bone, so 1 to 1.5 cm of shirt cuff shows.",
    wrong: "No shirt showing, or the jacket sleeve resting on your hand.",
    say: { vn: "Tay dài quá.", en: "The sleeves are too long." },
  },
  {
    name: "Back and sleeves",
    right: "The back lies smooth and the sleeves hang without twisting when you stand naturally.",
    wrong: "Horizontal pulls across the upper back mean too tight. Spiral wrinkles on the sleeve mean it is set at the wrong angle for your arm.",
  },
  {
    name: "Seat and thighs",
    right: "A clean line over the seat. The side pockets lie closed and flat.",
    wrong: "Pockets flaring open or creases radiating from the crotch mean too tight. Sagging folds under the seat mean too much cloth.",
    say: { vn: "Đùi hơi chật.", en: "The thighs are a little tight." },
  },
  {
    name: "Trouser length",
    right: "Judged in the shoes you will wear, with the break you chose, the same on both legs.",
    wrong: "Cloth pooling on the shoe, or ankle showing while you stand.",
    say: { vn: "Lên lai ba phân.", en: "Take the hem up three centimetres." },
  },
];

export default function Fitting() {
  return (
    <section id="fitting" className="mx-auto max-w-[1280px] px-5 py-20 md:px-10 md:py-28">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <SectionHeading
          title="At the fitting, check eight things"
          lead="Wear the shirt and shoes you will wear with the suit. Then sit down, reach forward, button it, raise your arms and walk. Ask someone to photograph your back, because the mirror hides it."
        />
        <Reveal index={1}>
          <Figure
            src={fittingImg}
            alt="A tailor pinning and chalking the shoulder of a basted navy jacket on a customer seen from behind, in front of a mirror"
            caption="Pins and chalk at the first fitting. Nothing is final yet, which is why this is the moment to speak up."
            ratio="3 / 2"
          />
        </Reveal>
      </div>

      <ul className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {CHECKS.map((c, i) => (
          <Reveal as="li" key={c.name} index={i % 4} className="border-t-2 border-ink pt-4">
            <h3 className="text-xl font-semibold">{c.name}</h3>
            <p className="mt-3 text-[0.92rem]">
              <span className="font-semibold">Right. </span>
              <span className="text-ink-soft">{c.right}</span>
            </p>
            <p className="mt-2 text-[0.92rem]">
              <span className="font-semibold">Wrong. </span>
              <span className="text-ink-soft">{c.wrong}</span>
            </p>
            {c.say && (
              <p className="mt-3 text-[0.92rem]">
                <Vn>{c.say.vn}</Vn>
                <span className="mt-1 block text-sm text-ink-soft">{c.say.en}</span>
              </p>
            )}
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
