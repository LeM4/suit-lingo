import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

/* Fades content up as it enters the viewport. One shared observer; content is visible by default without motion. */
let observer: IntersectionObserver | null = null;
function getObserver() {
  if (observer || typeof IntersectionObserver === "undefined") return observer;
  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer?.unobserve(entry.target);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
  );
  return observer;
}

export function Reveal({
  children,
  as: Tag = "div",
  index = 0,
  className = "",
}: {
  children: ReactNode;
  as?: ElementType;
  index?: number;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    const io = getObserver();
    if (!el) return;
    if (!io) {
      el.classList.add("is-in");
      return;
    }
    io.observe(el);
    return () => io.unobserve(el);
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ "--i": index } as CSSProperties}>
      {children}
    </Tag>
  );
}

/* Double-bezel frame: a tinted tray with the content panel set inside it on a concentric radius. */
export function Bezel({ children, className = "", innerClassName = "" }: { children: ReactNode; className?: string; innerClassName?: string }) {
  return (
    <div className={`rounded-[20px] bg-ink/[0.045] p-1.5 ring-1 ring-line ${className}`}>
      <div className={`overflow-hidden rounded-card bg-surface shadow-card ${innerClassName}`}>{children}</div>
    </div>
  );
}

export function SectionHeading({ title, lead, eyebrow }: { title: string; lead?: ReactNode; eyebrow?: string }) {
  return (
    <Reveal className="max-w-[46rem]">
      {eyebrow && (
        <p className="mb-5 inline-block rounded-full bg-ink/[0.06] px-3 py-1 text-[0.68rem] font-semibold tracking-[0.16em] text-ink-soft uppercase">{eyebrow}</p>
      )}
      <h2 className="text-[2.1rem] font-semibold md:text-5xl">{title}</h2>
      {lead && <p className="mt-5 max-w-[62ch] text-lg text-ink-soft">{lead}</p>}
    </Reveal>
  );
}

export function Vn({ children }: { children: ReactNode }) {
  return (
    <span className="vn" lang="vi">
      {children}
    </span>
  );
}

export function Figure({ src, alt, caption, ratio, className = "", eager = false }: { src: string; alt: string; caption?: string; ratio: string; className?: string; eager?: boolean }) {
  return (
    <figure className={className}>
      <Bezel>
        <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" className="block w-full object-cover" style={{ aspectRatio: ratio }} />
      </Bezel>
      {caption && <figcaption className="mt-3 px-1 text-sm text-ink-soft">{caption}</figcaption>}
    </figure>
  );
}
