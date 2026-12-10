import { useEffect, useState } from "react";
import { ArrowRight, Check } from "@phosphor-icons/react";
import standImg from "../assets/stand-collar-jacket.webp";
import { STYLES, coloursOf, picksOf } from "../data/styles";
import { usePicks } from "../state";
import { SuitFigure } from "./ColouredSuit";
import { Bezel, Figure, Reveal, SectionHeading, Vn } from "./ui";

const LIMITS = [
  { name: "Keep the shoulders and proportions classic.", body: "An unusual collar on a jacket that fits is a style. On one that does not, it is a costume." },
  { name: "One loud detail per suit.", body: "If the collar is the statement, keep the pockets, buttons and length plain." },
  { name: "Keep the cloth quiet.", body: "Black, navy, charcoal and dark green carry odd shapes well. A bright cloth in a strange cut is hard to wear twice." },
  { name: "Count the wears.", body: "Ask how many times a year you will put it on. Twice is a fine answer, as long as you know it before you pay." },
];

export default function Styles() {
  const { applyStyle } = usePicks();
  const [active, setActive] = useState(0);
  const [loaded, setLoaded] = useState<string | null>(null);
  const style = STYLES[active];

  useEffect(() => {
    if (!loaded) return;
    const timer = setTimeout(() => setLoaded(null), 2600);
    return () => clearTimeout(timer);
  }, [loaded]);

  return (
    <section id="styles" className="mx-auto max-w-[1280px] px-5 py-20 md:px-10 md:py-28">
      <SectionHeading
        title="Beyond the business suit"
        lead="Nine complete suits that a tailor can make and a shop rail rarely has, from a smoking to a 1930s pinstripe. Pick one to see it drawn, then load it into the builder below and change whatever you like."
      />

      <div className="mt-12 grid items-start gap-6 lg:grid-cols-[minmax(0,16rem)_1fr] lg:gap-10">
        <div role="group" aria-label="Styles" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0 lg:pb-0">
          {STYLES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={`shrink-0 rounded-full px-4 py-2.5 text-left font-display text-[1.02rem] font-semibold whitespace-nowrap transition-colors duration-300 ease-out-soft active:scale-[0.98] lg:rounded-[12px] lg:px-4 lg:py-3 ${
                i === active ? "bg-ink text-paper" : "bg-ink/[0.05] text-ink-soft hover:bg-ink/[0.09] hover:text-ink"
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>

        <Reveal>
          <Bezel innerClassName="grid gap-8 p-5 sm:p-8 md:grid-cols-[minmax(0,18rem)_1fr] md:gap-10 lg:p-10">
            <div className="mx-auto w-full max-w-[18rem]">
              <SuitFigure picks={picksOf(style)} colours={coloursOf(style)} />
              {style.photo && (
                <figure className="mt-6">
                  <img src={style.photo.src} alt={style.photo.alt} loading="lazy" decoding="async" className="block aspect-[4/5] w-full rounded-[10px] object-cover object-top" />
                  <figcaption className="mt-2.5 text-sm text-ink-soft">{style.photo.caption}</figcaption>
                </figure>
              )}
            </div>

            <div aria-live="polite">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                <h3 className="text-3xl font-semibold">{style.name}</h3>
                {style.vn && <Vn>{style.vn}</Vn>}
              </div>
              <p className="mt-1.5 font-display text-lg font-medium text-ink-soft">{style.tagline}</p>
              <p className="mt-4 max-w-[60ch] text-ink-soft">{style.body}</p>

              <h4 className="mt-7 font-display text-[1.05rem] font-semibold">Tell the tailor</h4>
              <ul className="mt-3 space-y-2">
                {style.ask.map((line) => (
                  <li key={line} className="flex gap-3 text-[0.95rem]">
                    <span className="mt-[0.6em] h-1.5 w-4 shrink-0 rounded-full bg-accent" aria-hidden />
                    {line}
                  </li>
                ))}
              </ul>

              <dl className="mt-7 grid gap-x-8 gap-y-4 border-t border-line pt-6 sm:grid-cols-2">
                <div>
                  <dt className="text-sm text-ink-soft">Cloth</dt>
                  <dd className="mt-1 text-[0.95rem]">{style.cloth}</dd>
                </div>
                <div>
                  <dt className="text-sm text-ink-soft">Wear it to</dt>
                  <dd className="mt-1 text-[0.95rem]">{style.when}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-sm text-ink-soft">Goes best with</dt>
                  <dd className="mt-1 text-[0.95rem]">{style.pair}</dd>
                </div>
              </dl>
              {style.more && (
                <a href={style.more.href} className="mt-6 inline-block font-semibold underline decoration-line-strong underline-offset-4 transition-colors duration-300 hover:decoration-ink">
                  {style.more.label}
                </a>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    applyStyle(style);
                    setLoaded(style.id);
                  }}
                  className="group flex h-12 items-center gap-3 rounded-full bg-ink py-1.5 pr-1.5 pl-5 font-semibold whitespace-nowrap text-paper transition-transform duration-300 ease-out-soft active:scale-[0.97]"
                >
                  {loaded === style.id ? "Loaded into the builder" : "Use this style"}
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-paper/15 transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5">
                    {loaded === style.id ? <Check size={16} weight="bold" /> : <ArrowRight size={16} weight="bold" />}
                  </span>
                </button>
                <a href="#/colours" className="flex h-12 items-center rounded-full border border-line-strong px-5 font-semibold whitespace-nowrap transition-colors duration-300 hover:bg-ink/[0.06] active:scale-[0.97]">
                  Choose colours
                </a>
              </div>
            </div>
          </Bezel>
        </Reveal>
      </div>

      <div className="mt-16 grid items-center gap-10 md:grid-cols-[minmax(0,19rem)_1fr] md:gap-14 lg:gap-20">
        <Reveal className="mx-auto w-full max-w-[19rem]">
          <Figure
            src={standImg}
            alt="A matte black jacket with a standing mandarin collar on a dress form: no lapels, a hidden button front edged in thin bronze piping, and jetted pockets"
            caption="A mandarin collar, a concealed placket, bronze piping and jetted pockets."
            ratio="2 / 3"
          />
        </Reveal>
        <Reveal index={1}>
          <h3 className="text-2xl font-semibold md:text-3xl">How far to go</h3>
          <p className="mt-3 max-w-[58ch] text-ink-soft">Vietnamese tailors separate a suit that is renewed in one detail from one that is restyled all over. The first gets worn. These four limits keep you on the right side.</p>
          <dl className="mt-7 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {LIMITS.map((limit) => (
              <div key={limit.name}>
                <dt className="font-display text-[1.05rem] font-semibold">{limit.name}</dt>
                <dd className="mt-1 text-[0.92rem] text-ink-soft">{limit.body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
