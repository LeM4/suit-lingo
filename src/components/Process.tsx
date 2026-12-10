import { Reveal, SectionHeading } from "./ui";

const STEPS = [
  {
    when: "Day 1",
    title: "Choose and get measured",
    body: "Pick the cloth and the style, then a dozen or more measurements. This is the decision that matters most, so do not rush it. Leave a photo of what you want.",
  },
  {
    when: "Day 2",
    title: "First fitting",
    body: "The suit is only tacked together with loose white basting thread, so it can still be opened up. The tailor pins and chalks. Say everything that feels off.",
  },
  {
    when: "Day 2 to 3",
    title: "Alterations",
    body: "The workshop takes it apart and refines shoulders, waist, sleeves and lengths. Nothing for you to do except stay in town.",
  },
  {
    when: "Day 3",
    title: "Final fitting and collection",
    body: "Sit, reach, button it, walk. Alterations are included, so ask for them. Only pay the balance once it is right.",
  },
];

const PRICES = [
  {
    range: "$80 to $150",
    name: "Budget",
    body: "Synthetic or polyester-blend cloth, machine finished, usually one quick fitting. Fine in photos, hot to wear, and it will not last.",
  },
  {
    range: "$150 to $350",
    name: "Mid-range",
    body: "Imported wool or wool blend with some hand finishing and proper fittings. Where most travellers land, and where half canvas starts to be offered.",
  },
  {
    range: "$350 to $800+",
    name: "Premium",
    body: "Pure wool from named Italian or English mills, hand-canvassed, several fittings. Needs the most time.",
  },
];

const BRING = [
  "A photo of the exact style you want, front and back.",
  "A jacket or trousers that already fit you well. \"Like this\" beats any description.",
  "The shirt and shoes you will wear with the suit, for the fittings.",
  "Two or three nights in town. A 24-hour suit means one fitting and often a 10 to 20% rush fee.",
];

export default function Process() {
  return (
    <section id="process" className="mx-auto max-w-[1280px] px-5 py-20 md:px-10 md:py-28">
      <SectionHeading
        title="Three days, two fittings"
        lead="Hoi An is the country's tailoring town, and Hanoi and Saigon work the same way. The fit is made at the fittings, so the one thing you cannot buy back is time."
      />

      <ol className="mt-14 grid gap-x-8 gap-y-10 md:grid-cols-4">
        {STEPS.map((step, i) => (
          <Reveal as="li" key={step.title} index={i} className="relative border-t-2 border-ink pt-5">
            <span className="absolute -top-[7px] left-0 h-3 w-3 rounded-full bg-accent ring-2 ring-ink" aria-hidden />
            <p className="text-sm font-semibold text-ink-soft">{step.when}</p>
            <h3 className="mt-1 text-xl font-semibold">{step.title}</h3>
            <p className="mt-3 text-[0.95rem] text-ink-soft">{step.body}</p>
          </Reveal>
        ))}
      </ol>

      <div className="mt-20 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <Reveal>
          <h3 className="text-2xl font-semibold">What a two-piece suit costs</h3>
          <p className="mt-2 max-w-[56ch] text-ink-soft">2026 guide prices in US dollars. Cloth drives most of the difference, then construction. If a price looks too good, the cloth is synthetic.</p>
          <dl className="mt-7 grid gap-3 sm:grid-cols-3">
            {PRICES.map((p, i) => (
              <div key={p.name} className={`rounded-card border p-5 ${i === 1 ? "border-ink bg-surface shadow-card" : "border-line"}`}>
                <dt className="text-sm font-semibold text-ink-soft">{p.name}</dt>
                <dd className="mt-1 font-display text-[1.4rem] leading-tight font-semibold tracking-tight whitespace-nowrap">{p.range}</dd>
                <dd className="mt-3 text-[0.9rem] text-ink-soft">{p.body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal index={1}>
          <h3 className="text-2xl font-semibold">Before you walk in</h3>
          <ul className="mt-6 space-y-4">
            {BRING.map((item) => (
              <li key={item} className="flex gap-3.5">
                <span className="mt-[0.55em] h-1.5 w-4 shrink-0 rounded-full bg-accent" aria-hidden />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
