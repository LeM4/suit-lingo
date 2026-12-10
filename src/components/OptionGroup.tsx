import { Check } from "@phosphor-icons/react";
import { findOption, inapplicable, type Group } from "../data/options";
import { usePicks } from "../state";
import { optionSketch } from "./optionSketch";
import { Reveal, Vn } from "./ui";

const COLS: Record<number, string> = {
  2: "sm:grid-cols-2 sm:max-w-[42rem]",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4",
};

/* One decision: a short explanation and a row of sketched options the reader can pick from. */
export default function OptionGroup({ group }: { group: Group }) {
  const { picks, setPick } = usePicks();
  const current = picks[group.id];
  const setAside = inapplicable(group.id, picks);
  return (
    <Reveal className="border-t border-line py-10 first:border-t-0 first:pt-0 md:py-12">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <h3 className="text-2xl font-semibold md:text-[1.7rem]">{group.title}</h3>
        {group.vn && <Vn>{group.vn}</Vn>}
      </div>
      <p className="mt-2 max-w-[60ch] text-ink-soft">{group.intro}</p>
      {setAside && <p className="mt-4 max-w-[60ch] rounded-[10px] border border-line-strong px-4 py-3 text-[0.92rem] font-medium">{setAside}</p>}

      <div role="group" aria-label={group.title} className={`mt-6 grid grid-cols-1 gap-3 ${COLS[group.options.length] ?? COLS[3]} ${setAside ? "opacity-45" : ""}`}>
        {group.options.map((option) => {
          const selected = !setAside && option.id === current;
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={selected}
              disabled={Boolean(setAside)}
              onClick={() => setPick(group.id, option.id)}
              className={`group relative flex gap-4 rounded-card border p-3 text-left transition-[border-color,background-color,transform] duration-300 ease-out-soft enabled:active:scale-[0.985] disabled:cursor-not-allowed sm:flex-col sm:gap-3 ${
                selected ? "border-ink bg-surface shadow-card" : "border-line bg-surface/55 enabled:hover:border-line-strong enabled:hover:bg-surface"
              }`}
            >
              <span
                className={`flex w-[38%] max-w-40 shrink-0 items-center justify-center self-start rounded-[10px] p-2 transition-colors duration-300 sm:w-full sm:max-w-none ${
                  selected ? "bg-accent/20" : "bg-ink/[0.04]"
                }`}
              >
                {optionSketch(group.id, option.id, picks)}
              </span>
              <span className="min-w-0 flex-1 sm:px-1 sm:pb-1">
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-display text-[1.05rem] leading-tight font-semibold">{option.name}</span>
                  {option.safe && <span className="rounded-full border border-line-strong px-2 py-px text-[0.66rem] font-semibold tracking-wide text-ink-soft uppercase">Safe pick</span>}
                </span>
                {option.vn && (
                  <span className="mt-1.5 block text-sm">
                    <Vn>{option.vn}</Vn>
                  </span>
                )}
                <span className="mt-2 block text-[0.92rem] leading-relaxed text-ink-soft">{option.changes}</span>
              </span>
              <span
                aria-hidden
                className={`absolute top-2.5 right-2.5 flex h-6 w-6 items-center justify-center rounded-full bg-ink text-paper transition-[opacity,transform] duration-300 ease-out-soft ${
                  selected ? "scale-100 opacity-100" : "scale-50 opacity-0"
                }`}
              >
                <Check size={14} weight="bold" />
              </span>
            </button>
          );
        })}
      </div>
      {group.note && <p className="mt-4 max-w-[68ch] text-sm text-ink-soft">{group.note}</p>}
    </Reveal>
  );
}

/* A compact version of the same decision: a segmented control with the chosen option explained beneath it. */
export function Choice({ group }: { group: Group }) {
  const { picks, setPick } = usePicks();
  const current = findOption(group.id, picks[group.id]);
  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
        <h3 className="text-xl font-semibold">{group.title}</h3>
        {group.vn && <Vn>{group.vn}</Vn>}
      </div>
      <div role="group" aria-label={group.title} className="mt-3 inline-flex flex-wrap gap-1 rounded-[22px] bg-ink/[0.06] p-1">
        {group.options.map((option) => (
          <button
            key={option.id}
            type="button"
            aria-pressed={option.id === current.id}
            onClick={() => setPick(group.id, option.id)}
            className={`rounded-full px-3.5 py-1.5 text-[0.92rem] font-semibold transition-colors duration-300 ease-out-soft active:scale-[0.97] ${
              option.id === current.id ? "bg-ink text-paper" : "text-ink-soft hover:text-ink"
            }`}
          >
            {option.name}
          </button>
        ))}
      </div>
      <p className="mt-3 text-[0.92rem] text-ink-soft" aria-live="polite">
        {current.vn && (
          <>
            <Vn>{current.vn}</Vn>{" "}
          </>
        )}
        {current.changes}
      </p>
    </div>
  );
}
