import { useState, type ReactNode } from "react";
import { ArrowCounterClockwise, Check, Copy, Palette, Printer } from "@phosphor-icons/react";
import { PATTERN_NAMES, buttonHex, facingHex, findButton, findCloth, findLining, findTrim, liningHex, wornWith } from "../data/colours";
import { CONSTRUCTION_GROUP, INSIDE_GROUPS, JACKET_GROUPS, TROUSER_GROUPS, WAISTCOAT_GROUP, describe, findOption, isFaced, type Group } from "../data/options";
import { COLOURS_HREF } from "../route";
import { usePicks } from "../state";
import { Dot, SuitFigure } from "./ColouredSuit";
import { Bezel, Reveal, SectionHeading, Vn } from "./ui";

const QUESTIONS = [
  "What is the cloth made of, and how heavy is it?",
  "Is the jacket fused, half canvas or full canvas?",
  "What is the lining made of?",
  "How many fittings, and on which days?",
  "Are all alterations included until it fits?",
  "If it is not ready in time, can you ship it, and what does that cost?",
];

const JACKET_ROWS: Group[] = [...JACKET_GROUPS, CONSTRUCTION_GROUP];
const TROUSER_ROWS: Group[] = [...TROUSER_GROUPS, WAISTCOAT_GROUP];

type Row = { label: string; name: string; vn?: string; hex?: string };

function Table({ title, rows, children }: { title: string; rows: Row[]; children?: ReactNode }) {
  return (
    <div>
      <h3 className="border-b-2 border-ink pb-2 text-xl font-semibold print:text-base">{title}</h3>
      <dl>
        {rows.map((row) => (
          <div key={row.label} className="grid grid-cols-[8.5rem_1fr] gap-x-4 py-2.5 not-last:border-b not-last:border-line print:grid-cols-[6.2rem_1fr] print:gap-x-3 print:py-1">
            <dt className="text-sm text-ink-soft">{row.label}</dt>
            <dd className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              {row.hex && <Dot hex={row.hex} />}
              <span className="font-semibold">{row.name}</span>
              {row.vn && <Vn>{row.vn}</Vn>}
            </dd>
          </div>
        ))}
      </dl>
      {children}
    </div>
  );
}

export default function OrderCard() {
  const { picks, colours, reset } = usePicks();
  const [copied, setCopied] = useState(false);

  const rowsOf = (groups: Group[]): Row[] =>
    groups.flatMap((g) => {
      const d = describe(g.id, picks);
      return d ? [{ label: g.title, ...d }] : [];
    });

  const cloth = findCloth(colours.cloth);
  const button = findButton(colours.buttons);
  const faced = isFaced(picks);
  const silk = findOption("facing", picks.facing).name.split(" ")[0];
  const worn = wornWith(picks, colours);
  const colourRows: Row[] = [
    { label: "Cloth colour", name: cloth.name, vn: cloth.vn, hex: cloth.hex },
    { label: "Weave or pattern", name: PATTERN_NAMES[colours.pattern] },
    { label: "Lining colour", name: findLining(colours.lining).name, hex: liningHex(colours) },
    faced ? { label: "Buttons", name: `Covered in ${silk.toLowerCase()}`, vn: "nút bọc", hex: facingHex(cloth.hex) } : { label: "Buttons", name: button.name, vn: button.vn, hex: buttonHex(colours) },
    ...(picks.trim === "contrast" ? [{ label: "Piping colour", name: findTrim(colours.trim).name, hex: findTrim(colours.trim).hex }] : []),
    { label: "Worn with", name: worn.charAt(0).toUpperCase() + worn.slice(1) },
  ];
  const trouserRows: Row[] = [...(faced ? [{ label: "Side stripe", name: `${silk}, matching the lapels`, vn: "sọc lụa bên hông" }] : []), ...rowsOf(TROUSER_ROWS)];

  const tables: [string, Row[]][] = [
    ["Jacket", rowsOf(JACKET_ROWS)],
    ["Inside the jacket", rowsOf(INSIDE_GROUPS)],
    ["Trousers", trouserRows],
    ["Colours", colourRows],
  ];

  const asText = () =>
    [
      "SUIT ORDER",
      ...tables.flatMap(([title, rows]) => ["", title, ...rows.map((r) => `- ${r.label}: ${r.name}${r.vn ? ` (${r.vn})` : ""}`)]),
      "",
      "To ask",
      ...QUESTIONS.map((q) => `- ${q}`),
    ].join("\n");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(asText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const action =
    "flex h-11 items-center gap-2 rounded-full border border-line-strong px-4 text-[0.92rem] font-semibold whitespace-nowrap transition-colors duration-300 hover:bg-ink/[0.06] active:scale-[0.97]";

  return (
    <section id="order" className="mx-auto max-w-[1280px] px-5 py-20 md:px-10 md:py-28 print:p-0">
      <div data-noprint>
        <SectionHeading
          title="Your order card"
          lead="Everything you picked, in English and Vietnamese, with the colours from the colour page. Show it at the counter, print it, or copy it into your notes. It is saved on this device."
        />
      </div>

      <Reveal className="mt-12 print:mt-0 print:text-[0.76rem]">
        <Bezel className="print:bg-transparent print:p-0 print:ring-0" innerClassName="p-5 sm:p-8 lg:p-10 print:p-0">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,18rem)_1fr] lg:gap-12 print:grid-cols-[9.5rem_1fr] print:gap-5">
            <div>
              <p className="font-display text-3xl font-semibold tracking-tight print:text-xl">Suit order</p>
              <SuitFigure picks={picks} colours={colours} inside className="mx-auto mt-5 max-w-[20rem] print:mt-3" />
            </div>
            <div className="grid content-start gap-10 md:grid-cols-2 md:gap-x-12 print:grid-cols-2 print:gap-x-5 print:gap-y-4">
              <Table title={tables[0][0]} rows={tables[0][1]} />
              <div className="space-y-10 print:space-y-4">
                <Table title={tables[2][0]} rows={tables[2][1]} />
                <Table title={tables[1][0]} rows={tables[1][1]} />
              </div>
              <Table title={tables[3][0]} rows={tables[3][1]} />
              <div>
                <h3 className="border-b-2 border-ink pb-2 text-xl font-semibold print:text-base">Ask before the deposit</h3>
                <ul className="mt-3 space-y-2 text-[0.95rem] print:space-y-1 print:text-[0.76rem]">
                  {QUESTIONS.map((q) => (
                    <li key={q} className="flex gap-3">
                      <span className="mt-[0.3em] h-3.5 w-3.5 shrink-0 rounded-[4px] border border-line-strong" aria-hidden />
                      {q}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Bezel>
      </Reveal>

      <div data-noprint className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={() => window.print()} className="flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-[0.92rem] font-semibold text-paper transition-transform duration-300 ease-out-soft active:scale-[0.97]">
          <Printer size={17} />
          Print
        </button>
        <a href={COLOURS_HREF} className={action}>
          <Palette size={17} />
          Choose colours
        </a>
        <button type="button" onClick={copy} className={action}>
          {copied ? <Check size={17} weight="bold" /> : <Copy size={17} />}
          <span aria-live="polite">{copied ? "Copied" : "Copy as text"}</span>
        </button>
        <button type="button" onClick={reset} className={action}>
          <ArrowCounterClockwise size={17} />
          Reset picks
        </button>
      </div>
    </section>
  );
}
