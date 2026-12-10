import { ArrowDown } from "@phosphor-icons/react";
import heroImg from "../assets/hero-basted-jacket.webp";
import { Bezel } from "./ui";

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid min-h-[100dvh] max-w-[1280px] items-center gap-10 px-5 pt-24 pb-12 md:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14 lg:pb-16">
      <div>
        <p className="hero-in mb-6 inline-block rounded-full bg-ink/[0.06] px-3 py-1 text-[0.68rem] font-semibold tracking-[0.16em] text-ink-soft uppercase">
          A field guide for the tailor shop
        </p>
        <h1 className="hero-in max-w-[13em] text-[2.6rem] font-semibold [--d:80ms] sm:text-6xl lg:text-[2.85rem] xl:text-[3.5rem]">Know your suit before the tailor asks.</h1>
        <p className="hero-in mt-6 max-w-[48ch] text-lg text-ink-soft [--d:160ms] md:text-xl">
          Every part, option and term of a tailored suit, sketched side by side, with the Vietnamese for the fitting.
        </p>
        <div className="hero-in mt-9 flex flex-wrap items-center gap-2.5 [--d:240ms]">
          <a
            href="#process"
            className="group flex h-13 items-center gap-3 rounded-full bg-ink py-1.5 pr-1.5 pl-5 font-semibold whitespace-nowrap text-paper transition-transform duration-300 ease-out-soft active:scale-[0.97] sm:pl-6"
          >
            Start the guide
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-paper/15 transition-transform duration-300 ease-out-soft group-hover:translate-y-0.5">
              <ArrowDown size={16} weight="bold" />
            </span>
          </a>
          <a
            href="#order"
            className="flex h-13 items-center rounded-full border border-line-strong px-5 font-semibold whitespace-nowrap transition-colors duration-300 hover:bg-ink/[0.06] active:scale-[0.97] sm:px-6"
          >
            Order card
          </a>
        </div>
      </div>

      <div className="hero-in mx-auto w-full max-w-[30rem] [--d:200ms] lg:max-w-none">
        <Bezel>
          <img
            src={heroImg}
            alt="A navy suit jacket on a tailor's dress form, held together with white basting stitches, in a workshop with yellow walls"
            fetchPriority="high"
            className="block aspect-[4/5] max-h-[calc(100dvh-9rem)] w-full object-cover object-[50%_30%]"
          />
        </Bezel>
      </div>
    </section>
  );
}
