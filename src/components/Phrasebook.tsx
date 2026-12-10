import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowsOutSimple, X } from "@phosphor-icons/react";
import { FIT_DEGREES, FIT_PARTS, FIT_PROBLEMS, SENTENCES, WORD_GROUPS, type Phrase } from "../data/phrases";
import { Bezel, Reveal, SectionHeading, Vn } from "./ui";

/* Full-screen card to hold up to the tailor: tones are hard to say, easy to read. */
function ShowCard({ phrase, onClose }: { phrase: Phrase | null; onClose: () => void }) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!phrase) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus();
    };
  }, [phrase, onClose]);

  return (
    <AnimatePresence>
      {phrase && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Phrase to show the tailor"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center bg-accent p-6 text-center text-accent-ink"
        >
          <motion.div initial={reduce ? false : { y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
            <p lang="vi" className="font-display text-[clamp(2.4rem,9vw,7rem)] leading-[1.12] font-semibold tracking-tight text-balance">
              {phrase.vn}
            </p>
            <p className="mt-6 text-lg opacity-75 md:text-2xl">{phrase.en}</p>
          </motion.div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-accent-ink text-accent transition-transform duration-300 ease-out-soft active:scale-95"
          >
            <X size={20} weight="bold" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const chip = (on: boolean) =>
  `rounded-full border px-3.5 py-1.5 text-[0.95rem] font-medium transition-colors duration-300 ease-out-soft active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-35 ${
    on ? "border-ink bg-ink text-paper" : "border-line-strong hover:bg-ink/[0.06]"
  }`;

function FitBuilder({ onShow }: { onShow: (p: Phrase) => void }) {
  const [part, setPart] = useState(0);
  const [problem, setProblem] = useState(0);
  const [degree, setDegree] = useState(0);
  const p = FIT_PARTS[part];
  const allowed = (i: number) => p.length || !FIT_PROBLEMS[i].length;
  const prob = FIT_PROBLEMS[allowed(problem) ? problem : 0];
  const deg = FIT_DEGREES[degree];
  const phrase: Phrase = { vn: deg.build(p.vn, prob.vn), en: deg.en(p.en, prob.en) };

  return (
    <Bezel innerClassName="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1fr_0.9fr] lg:gap-12">
      <div className="space-y-6">
        <fieldset>
          <legend className="text-sm font-semibold text-ink-soft">Where</legend>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {FIT_PARTS.map((x, i) => (
              <button key={x.vn} type="button" aria-pressed={i === part} onClick={() => setPart(i)} className={chip(i === part)}>
                {x.en.replace("the ", "")}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-semibold text-ink-soft">What is wrong</legend>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {FIT_PROBLEMS.map((x, i) => (
              <button key={x.vn} type="button" aria-pressed={x === prob} disabled={!allowed(i)} onClick={() => setProblem(i)} className={chip(x === prob)}>
                {x.en}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-semibold text-ink-soft">How much</legend>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {FIT_DEGREES.map((x, i) => (
              <button key={x.id} type="button" aria-pressed={i === degree} onClick={() => setDegree(i)} className={chip(i === degree)}>
                {x.label}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="flex flex-col justify-between rounded-[10px] bg-accent p-6 text-accent-ink">
        <div aria-live="polite">
          <p lang="vi" className="font-display text-4xl leading-[1.15] font-semibold tracking-tight md:text-5xl">
            {phrase.vn}
          </p>
          <p className="mt-3 text-lg opacity-80">{phrase.en}</p>
        </div>
        <button
          type="button"
          onClick={() => onShow(phrase)}
          className="group mt-8 flex h-12 items-center gap-3 self-start rounded-full bg-accent-ink py-1.5 pr-1.5 pl-5 font-semibold text-accent transition-transform duration-300 ease-out-soft active:scale-[0.97]"
        >
          Show the tailor
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/20 transition-transform duration-300 ease-out-soft group-hover:scale-110">
            <ArrowsOutSimple size={16} weight="bold" />
          </span>
        </button>
      </div>
    </Bezel>
  );
}

export default function Phrasebook() {
  const [shown, setShown] = useState<Phrase | null>(null);
  const close = useCallback(() => setShown(null), []);
  return (
    <section id="phrases" className="bg-paper-2">
      <div className="mx-auto max-w-[1280px] px-5 py-20 md:px-10 md:py-28">
        <SectionHeading
          eyebrow="Tap any phrase to enlarge it"
          title="The words, in Vietnamese"
          lead="Shops that work with travellers usually speak workable English, so these are for precision and goodwill. Vietnamese is tonal and hard to pronounce cold: tap a phrase and hold up the screen instead."
        />

        <Reveal className="mt-12">
          <h3 className="text-2xl font-semibold">Say exactly where it is wrong</h3>
          <p className="mt-2 mb-6 max-w-[62ch] text-ink-soft">
            Tailors name the part first, then the problem. <Vn>hơi</Vn> before the problem means a little, <Vn>quá</Vn> after it means too.
          </p>
          <FitBuilder onShow={setShown} />
        </Reveal>

        <div className="mt-16 grid gap-x-12 gap-y-12 lg:grid-cols-2">
          {[[SENTENCES[0], SENTENCES[2]], [SENTENCES[1]]].map((column, ci) => (
            <Reveal key={ci} index={ci} className="space-y-10">
              {column.map((group) => (
                <div key={group.title}>
                  <h3 className="text-xl font-semibold">{group.title}</h3>
                  <ul className="mt-4 space-y-2.5">
                    {group.phrases.map((p) => (
                      <li key={p.vn}>
                        <button
                          type="button"
                          onClick={() => setShown(p)}
                          className="group w-full rounded-card border border-line bg-surface/60 p-3.5 text-left transition-[border-color,background-color] duration-300 hover:border-line-strong hover:bg-surface active:scale-[0.99]"
                        >
                          <span lang="vi" className="font-display text-[1.15rem] leading-snug font-semibold">
                            {p.vn}
                          </span>
                          <span className="mt-1 block text-[0.92rem] text-ink-soft">{p.en}</span>
                          {p.note && <span className="mt-1 block text-sm text-ink-soft italic">{p.note}</span>}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-6">
          <p className="max-w-[72ch] text-sm text-ink-soft">
            <Vn>em</Vn> is how you say I to someone older than you, and <Vn>chị</Vn> addresses a woman a little older. Speaking to a man, say <Vn>anh</Vn> instead of chị. Numbers: <Vn>một</Vn> one, <Vn>hai</Vn> two,{" "}
            <Vn>ba</Vn> three. <Vn>một chút</Vn> means a little.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {WORD_GROUPS.map((group, gi) => (
            <Reveal key={group.title} index={gi}>
              <h3 className="border-t-2 border-ink pt-4 text-xl font-semibold">{group.title}</h3>
              <dl className="mt-4 space-y-2.5">
                {group.words.map((w) => (
                  <div key={w.vn} className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <dt>
                      <button type="button" onClick={() => setShown(w)} className="vn transition-transform duration-300 ease-out-soft hover:-translate-y-px active:scale-[0.97]" lang="vi">
                        {w.vn}
                      </button>
                    </dt>
                    <dd className="text-[0.95rem] text-ink-soft">
                      {w.en}
                      {w.note && <span className="italic"> ({w.note})</span>}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          ))}
        </div>
      </div>

      <ShowCard phrase={shown} onClose={close} />
    </section>
  );
}
