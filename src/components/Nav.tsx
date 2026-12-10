import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Moon, Sun } from "@phosphor-icons/react";
import { COLOURS_HREF, type Route } from "../route";

const LINKS = [
  { href: "#process", label: "Process" },
  { href: "#anatomy", label: "Parts" },
  { href: "#fabric", label: "Fabric" },
  { href: "#build", label: "Build" },
  { href: "#styles", label: "Styles" },
  { href: "#jacket", label: "Jacket" },
  { href: "#inside", label: "Inside" },
  { href: "#trousers", label: "Trousers" },
  { href: "#fitting", label: "Fitting" },
  { href: "#phrases", label: "Phrases" },
];

function useTheme() {
  const [dark, setDark] = useState(() => {
    const forced = document.documentElement.dataset.theme;
    if (forced) return forced === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try {
      localStorage.setItem("suit-guide-theme", next ? "dark" : "light");
    } catch {
      // Storage blocked: the choice still applies for this visit.
    }
  };
  return { dark, toggle };
}

export default function Nav({ route }: { route: Route }) {
  const [open, setOpen] = useState(false);
  const { dark, toggle } = useTheme();
  const reduce = useReducedMotion();
  const onColours = route === "colours";

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header data-noprint className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-3 pt-3 md:pt-4">
      <nav
        aria-label="Sections"
        className="pointer-events-auto flex h-14 w-full max-w-[1200px] items-center gap-1 rounded-full border border-line bg-paper/80 pr-2 pl-5 shadow-card backdrop-blur-xl"
      >
        <a href="#top" className="mr-auto font-display text-[1.05rem] font-bold tracking-tight whitespace-nowrap xl:mr-3">
          Suit Lingo
        </a>
        <ul className="mr-auto hidden items-center xl:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-full px-2.5 py-2 text-[0.88rem] font-medium text-ink-soft transition-colors duration-300 hover:bg-ink/[0.06] hover:text-ink">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={toggle}
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          className="flex h-10 w-10 items-center justify-center rounded-full text-ink-soft transition-colors duration-300 hover:bg-ink/[0.06] hover:text-ink"
        >
          {dark ? <Sun size={19} /> : <Moon size={19} />}
        </button>
        <a
          href={COLOURS_HREF}
          aria-current={onColours ? "page" : undefined}
          className={`hidden h-10 items-center rounded-full border px-4 text-[0.9rem] font-semibold whitespace-nowrap transition-colors duration-300 active:scale-[0.97] sm:flex ${
            onColours ? "border-ink bg-accent text-accent-ink" : "border-line-strong hover:bg-ink/[0.06]"
          }`}
        >
          Colours
        </a>
        <a
          href="#order"
          className="group flex h-10 items-center gap-2 rounded-full bg-ink pr-1.5 pl-4 text-[0.9rem] font-semibold whitespace-nowrap text-paper transition-transform duration-300 ease-out-soft active:scale-[0.97]"
        >
          Order card
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-paper/15 transition-transform duration-300 ease-out-soft group-hover:translate-x-0.5">
            <ArrowRight size={14} weight="bold" />
          </span>
        </a>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="relative ml-1 flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 hover:bg-ink/[0.06] xl:hidden"
        >
          <span className={`absolute h-[1.5px] w-[18px] bg-ink transition-transform duration-300 ease-out-soft ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
          <span className={`absolute h-[1.5px] w-[18px] bg-ink transition-transform duration-300 ease-out-soft ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto fixed inset-0 -z-10 overflow-y-auto bg-paper/95 px-6 pt-22 pb-8 backdrop-blur-2xl xl:hidden"
          >
            <ul className="mx-auto grid max-w-md grid-cols-2 gap-x-6">
              {[...LINKS, { href: COLOURS_HREF, label: "Colours" }, { href: "#order", label: "Order card" }].map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={reduce ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.03 * i, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-line"
                >
                  <a href={l.href} onClick={() => setOpen(false)} className="block py-3.5 font-display text-2xl font-semibold tracking-tight">
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
