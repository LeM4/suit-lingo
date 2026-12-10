import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { CLOTHS, DEFAULT_COLOURS, PATTERN_ORDER, SHIRTS, SHOES, SQUARES, TIES, withCloth, withOutfit, type Colours, type Outfit } from "./data/colours";
import { ALL_GROUPS, DEFAULT_PICKS, INSIDE_GROUPS, type GroupId, type Picks } from "./data/options";
import type { StylePreset } from "./data/styles";

const PICKS_KEY = "suit-guide-picks";
const COLOURS_KEY = "suit-guide-colours";

type PicksContext = {
  picks: Picks;
  colours: Colours;
  setPick: (group: GroupId, option: string) => void;
  setColour: <K extends keyof Colours>(key: K, value: Colours[K]) => void;
  wear: (outfit: Outfit) => void;
  applyStyle: (style: StylePreset) => void;
  reset: () => void;
};

const Ctx = createContext<PicksContext | null>(null);

function loadPicks(): Picks {
  try {
    const raw = localStorage.getItem(PICKS_KEY);
    if (!raw) return DEFAULT_PICKS;
    const saved = JSON.parse(raw) as Partial<Record<GroupId, unknown>>;
    const picks = { ...DEFAULT_PICKS };
    // Only accept ids that still exist, so a stale save can never break a sketch.
    for (const group of ALL_GROUPS) {
      const value = saved[group.id];
      if (typeof value === "string" && group.options.some((o) => o.id === value)) picks[group.id] = value;
    }
    return picks;
  } catch {
    return DEFAULT_PICKS;
  }
}

function loadColours(): Colours {
  try {
    const raw = localStorage.getItem(COLOURS_KEY);
    if (!raw) return DEFAULT_COLOURS;
    const saved = JSON.parse(raw) as Partial<Record<keyof Colours, unknown>>;
    const text = (key: keyof Colours) => (typeof saved[key] === "string" ? (saved[key] as string) : DEFAULT_COLOURS[key]);
    const cloth = CLOTHS.some((c) => c.id === saved.cloth) ? (saved.cloth as string) : DEFAULT_COLOURS.cloth;
    const pattern = PATTERN_ORDER.find((p) => p === saved.pattern) ?? DEFAULT_COLOURS.pattern;
    const oneOf = (key: keyof Colours, list: readonly { id: string }[], none = false) =>
      list.some((s) => s.id === saved[key]) || (none && saved[key] === "none") ? (saved[key] as string) : DEFAULT_COLOURS[key];
    return {
      cloth,
      pattern,
      lining: text("lining"),
      buttons: text("buttons"),
      trim: text("trim"),
      shirt: oneOf("shirt", SHIRTS),
      tie: oneOf("tie", TIES, true),
      square: oneOf("square", SQUARES, true),
      shoes: oneOf("shoes", SHOES),
    };
  } catch {
    return DEFAULT_COLOURS;
  }
}

function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private mode or blocked storage: the choices simply last for this visit.
  }
}

export function PicksProvider({ children }: { children: ReactNode }) {
  const [picks, setPicks] = useState<Picks>(loadPicks);
  // Saves from before outfits existed, or edited by hand, are settled on an outfit that suits the cut.
  const [colours, setColours] = useState<Colours>(() => withOutfit(loadColours(), loadPicks()));
  const picksRef = useRef(picks);
  picksRef.current = picks;

  useEffect(() => save(PICKS_KEY, picks), [picks]);
  useEffect(() => save(COLOURS_KEY, colours), [colours]);

  const setPick = useCallback((group: GroupId, option: string) => {
    const next = { ...picksRef.current, [group]: option };
    picksRef.current = next;
    setPicks(next);
    // The collar and the silk decide whether a tie, a bow tie or nothing is worn, so the outfit follows them.
    if (group === "lapel" || group === "facing") setColours((c) => withOutfit(c, next));
  }, []);

  const setColour = useCallback(<K extends keyof Colours>(key: K, value: Colours[K]) => {
    setColours((c) => (key === "cloth" ? withCloth(c, value as string, picksRef.current) : { ...c, [key]: value }));
  }, []);

  const wear = useCallback((outfit: Outfit) => {
    setColours((c) => ({ ...c, shirt: outfit.shirt, tie: outfit.tie, square: outfit.square, shoes: outfit.shoes }));
  }, []);

  const applyStyle = useCallback((style: StylePreset) => {
    // A style replaces the cut, but what you chose for the inside of the jacket is yours to keep.
    const p = picksRef.current;
    const inside = Object.fromEntries(INSIDE_GROUPS.map((g) => [g.id, p[g.id]]));
    const next = { ...DEFAULT_PICKS, ...inside, ...style.picks } as Picks;
    picksRef.current = next;
    setPicks(next);
    setColours((c) => ({ ...withCloth(c, style.colours.cloth, next), ...style.colours }));
  }, []);

  const reset = useCallback(() => {
    picksRef.current = DEFAULT_PICKS;
    setPicks(DEFAULT_PICKS);
    setColours(DEFAULT_COLOURS);
  }, []);

  const value = useMemo(() => ({ picks, colours, setPick, setColour, wear, applyStyle, reset }), [picks, colours, setPick, setColour, wear, applyStyle, reset]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePicks() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("usePicks must be used inside PicksProvider");
  return ctx;
}
