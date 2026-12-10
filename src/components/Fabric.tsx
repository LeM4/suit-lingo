import fabricImg from "../assets/fabric-bolts.webp";
import WeaveSwatch, { type WeaveKind } from "../sketches/Weave";
import { Reveal, SectionHeading, Vn } from "./ui";

const SUPERS = [
  { n: "100s", um: "18.75" },
  { n: "120s", um: "17.75" },
  { n: "130s", um: "17.25" },
  { n: "150s", um: "16.25" },
];

const WEIGHTS = [
  { g: "210 to 265 g", oz: "7 to 9 oz", use: "Hot climates and high summer. Cool, but creases sooner." },
  { g: "280 to 340 g", oz: "9 to 12 oz", use: "The all-season middle. Hangs well and recovers overnight." },
  { g: "360 g and up", oz: "12.5 oz +", use: "Autumn and winter. Where flannel and tweed live." },
];

const FIBRES = [
  { name: "Wool", vn: "len", body: "Breathes, drapes, springs back from creases and lasts for years. The default for a suit. Worsted is the smooth, fine kind." },
  { name: "Wool and polyester", body: "Cheaper and hard-wearing, but hotter, shinier and prone to pilling. Common at the budget end and often simply called wool." },
  { name: "Linen", vn: "lanh", body: "The coolest fibre there is. It creases at once and that is the look. For relaxed summer suits." },
  { name: "Cotton", body: "Matte and casual. Comfortable, but it wrinkles and fades along the edges with wear." },
];

const TESTS = [
  { name: "Ask", body: "Ask for the fibre content and the weight in writing. Good mills weave their name and the composition into the edge of the cloth, so ask to see it." },
  { name: "Scrunch", body: "Crush a corner in your fist for five seconds. Wool springs back almost flat. Synthetic keeps sharp creases and feels slick." },
  { name: "Burn", body: "Ask them to burn a loose thread. Wool smoulders, smells of burnt hair and leaves ash that crumbles. Polyester melts into a hard bead and smells of plastic." },
];

const SWATCHES: { kind: WeaveKind; name: string; body: string }[] = [
  { kind: "twill", name: "Twill", body: "Fine diagonal ribs. The smooth, year-round business cloth." },
  { kind: "plain", name: "Tropical / fresco", body: "An open plain weave of high-twist yarn that lets air through. The hot-weather wool." },
  { kind: "hopsack", name: "Hopsack", body: "A loose basket weave. Airy and textured, a favourite for blazers." },
  { kind: "flannel", name: "Flannel", body: "Brushed until soft and slightly fuzzy. Warm, for cold climates." },
  { kind: "sharkskin", name: "Sharkskin", body: "Two tones woven in tiny steps. Plain from a distance, lively up close." },
  { kind: "birdseye", name: "Birdseye", body: "Tiny pale dots on a dark ground. Quiet texture, very businesslike." },
  { kind: "pinstripe", name: "Pinstripe", body: "Hairline stripes made of pin-sized dots. The classic city suit." },
  { kind: "chalkstripe", name: "Chalk stripe", body: "Wider, softer stripes, as if drawn with tailor's chalk. Bolder." },
  { kind: "herringbone", name: "Herringbone", body: "Twill that reverses direction in columns to make a zigzag." },
  { kind: "houndstooth", name: "Houndstooth", body: "Broken four-pointed checks. Small reads as texture, large is loud." },
  { kind: "glencheck", name: "Glen check", body: "Blocks of small and large checks, also called Prince of Wales." },
  { kind: "windowpane", name: "Windowpane", body: "Thin lines forming large open squares. Confident, and it widens the frame." },
];

export default function Fabric() {
  return (
    <section id="fabric" className="mx-auto max-w-[1280px] px-5 py-20 md:px-10 md:py-28">
      <SectionHeading
        title="Cloth decides most of it"
        lead={
          <>
            Fabric, <Vn>vải</Vn>, sets the price, the comfort and how long the suit lasts. Choose for the climate where you will wear it, not for the heat outside the shop.
          </>
        }
      />

      <div className="mt-14 grid gap-4 lg:grid-cols-12">
        <Reveal className="overflow-hidden rounded-card lg:col-span-7 lg:row-span-2">
          <img
            src={fabricImg}
            alt="Bolts of wool suiting stacked on a shelf: navy, charcoal and grey solids, a navy pinstripe, a grey glen check and a brown herringbone"
            loading="lazy"
            decoding="async"
            className="h-full min-h-64 w-full object-cover"
          />
        </Reveal>

        <Reveal index={1} className="rounded-card bg-ink p-6 text-paper md:p-7 lg:col-span-5">
          <h3 className="text-2xl font-semibold">Super numbers</h3>
          <p className="mt-2 text-[0.95rem] opacity-80">
            A grade of how fine the wool fibre is, in microns. It is not a quality score. Higher is softer and silkier, but more delicate, quicker to crease and dearer.
          </p>
          <dl className="mt-6 grid grid-cols-4 gap-3">
            {SUPERS.map((s) => (
              <div key={s.n}>
                <dt className="font-display text-2xl leading-none font-semibold tracking-tight">{s.n}</dt>
                <dd className="mt-1.5 text-sm opacity-75">{s.um} µm</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-[0.95rem]">
            <span className="rounded-[5px] bg-accent px-1.5 py-0.5 font-semibold text-accent-ink">Super 100s to 130s</span> is the range for a suit you will actually wear.
          </p>
        </Reveal>

        <Reveal index={2} className="rounded-card border border-line p-6 md:p-7 lg:col-span-5">
          <h3 className="text-2xl font-semibold">Weight</h3>
          <p className="mt-2 text-[0.95rem] text-ink-soft">Quoted per running metre of cloth. Heavier hangs better and creases less. Lighter wears cooler.</p>
          <dl className="mt-5 space-y-3.5">
            {WEIGHTS.map((w) => (
              <div key={w.g} className="grid grid-cols-[7.5rem_1fr] gap-x-4">
                <dt>
                  <span className="block font-display text-[1.05rem] font-semibold">{w.g}</span>
                  <span className="text-sm text-ink-soft">{w.oz}</span>
                </dt>
                <dd className="text-[0.92rem] text-ink-soft">{w.use}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm text-ink-soft">Some shops quote grams per square metre instead: a 250 g cloth is about 165 gsm. Ask which one they mean.</p>
        </Reveal>

        <Reveal className="rounded-card border border-line p-6 md:p-7 lg:col-span-7">
          <h3 className="text-2xl font-semibold">Fibre</h3>
          <dl className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {FIBRES.map((f) => (
              <div key={f.name}>
                <dt className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-[1.05rem] font-semibold">{f.name}</span>
                  {f.vn && <Vn>{f.vn}</Vn>}
                </dt>
                <dd className="mt-1 text-[0.92rem] text-ink-soft">{f.body}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm text-ink-soft">Treat the word cashmere with suspicion at budget prices, and ask for the composition instead of the name.</p>
        </Reveal>

        <Reveal index={1} className="rounded-card bg-accent p-6 text-accent-ink md:p-7 lg:col-span-5">
          <h3 className="text-2xl font-semibold">Is it really wool?</h3>
          <dl className="mt-5 space-y-4">
            {TESTS.map((t) => (
              <div key={t.name}>
                <dt className="font-display text-[1.05rem] font-semibold">{t.name}</dt>
                <dd className="mt-0.5 text-[0.92rem]">{t.body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <Reveal className="mt-20">
        <h3 className="text-2xl font-semibold md:text-3xl">Weaves and patterns</h3>
        <p className="mt-2 max-w-[60ch] text-ink-soft">
          The first six are how the cloth is built, which decides how it breathes. The last six are patterns, which decide how loud it is. The{" "}
          <a href="#/colours" className="font-medium text-ink underline decoration-line-strong underline-offset-4 hover:decoration-ink">
            colour page
          </a>{" "}
          shows each one in the colour of your suit.
        </p>
      </Reveal>
      <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
        {SWATCHES.map((s, i) => (
          <Reveal as="li" key={s.kind} index={i % 6}>
            <div className="overflow-hidden rounded-card ring-1 ring-line">
              <WeaveSwatch kind={s.kind} cells={s.kind === "glencheck" ? 64 : s.kind === "windowpane" ? 50 : 40} />
            </div>
            <h4 className="mt-3 font-display text-[1.05rem] font-semibold">{s.name}</h4>
            <p className="mt-1 text-sm text-ink-soft">{s.body}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
