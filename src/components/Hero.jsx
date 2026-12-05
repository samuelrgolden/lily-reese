import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal.jsx";
import CutReveal from "./CutReveal.jsx";
import useTilt from "./useTilt.js";

const WORDS = ["Writer", "Reporter", "Editor", "Storyteller"];

const BEATS = [
  "Climate",
  "Food",
  "Community",
  "Culture",
  "Activism",
  "Oregon",
  "Sustainability",
  "Arts",
  "Environment",
  "Long-form",
];

const DISPATCH = {
  title: "Master’s Alum Finds Meaning in Community Impact Work",
  pub: "SOJC",
  date: "November 17, 2026",
  tag: "Profiles",
  img: "/work/symone-sparrow.webp",
  href: "https://journalism.uoregon.edu/news/symone-sparrow-community-impact-work",
};

function ArrowUpRight({ className = "" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="square"
      className={`h-[0.9375rem] w-[0.9375rem] ${className}`}
      aria-hidden="true"
    >
      <path d="M7 17 17 7M7 7h10v10" />
    </svg>
  );
}

function RotatingWord() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setIndex((i) => (i + 1) % WORDS.length), 1700);
    return () => clearInterval(timer);
  }, []);

  return (
    /* text-left is load-bearing, not decoration: the cell is as wide as
       "Storyteller." always, so under the centred mobile hero a short word gets
       centred in that cell and half the slack shows up as a gap after "a".
       Anchoring to the start puts all of it after the word, at the end of the
       line, where there's nothing to push against. */
    <span className="inline-grid whitespace-nowrap text-left align-baseline text-[hsl(var(--ink))]">
      {/* invisible stack reserves the width of the longest word */}
      {WORDS.map((word) => (
        <span key={word} className="invisible col-start-1 row-start-1" aria-hidden="true">
          {word}.
        </span>
      ))}
      <span key={WORDS[index]} className="word-rotate col-start-1 row-start-1">
        {WORDS[index]}.
      </span>
    </span>
  );
}

export default function Hero() {
  const dispatchTilt = useTilt();

  return (
    /* pt-16 is exactly the nav's h-16, so the ticker lands flush against the
       bottom of the bar instead of floating below it. */
    <section className="flex min-h-[100svh] flex-col pb-5 pt-16">
      {/* Full-bleed marquee ticker — sits at the very top, just under the nav */}
      <div className="overflow-hidden bg-[hsl(var(--paper-deep)/0.55)] py-4">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {BEATS.map((beat) => (
                <span key={beat} className="serif flex items-center text-[1.6rem] text-[hsl(var(--ink))] md:text-[2rem]">
                  <span className="px-7 md:px-9">{beat}</span>
                  <span className="text-[hsl(var(--oxblood))]" aria-hidden="true">
                    ·
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Full-bleed rule under the ticker, with the masthead line beneath it —
          two labels pushed to the page corners, no closing rule. */}
      <div className="rule-strong" />
      <div className="smallcaps flex w-full items-center justify-between gap-4 px-6 py-3 text-[hsl(var(--muted-warm))] md:px-6">
        <span>A Portfolio</span>
        <span>5 Years in Journalism</span>
      </div>

      <div className="mx-auto w-full max-w-[90rem] px-6 md:px-12">
        {/* The masthead bar is pinned under the nav now, so this grid carries
            the hero's breathing room itself rather than inheriting it from the
            section's top padding — more space above the name than before. */}
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 pb-10 pt-20 md:gap-x-10 md:pb-12 md:pt-28">
          {/* Left: masthead heading. Centred on a phone, where a left-ragged
              column under a full-bleed rule reads as a stray margin. */}
          <div className="col-span-12 text-center md:col-span-8 md:text-left">
            {/* The one heading above the fold, so it runs on load rather than
                waiting for a scroll that already happened. */}
            {/* Only the floor moved: 13vw still governs from tablet up, so the
                name is bigger on a phone and unchanged everywhere else. */}
            <h1 className="display text-[clamp(4rem,13vw,13rem)]">
              <CutReveal immediate delay={120}>
                Lily <span className="italic text-[hsl(var(--oxblood))]">Reese</span>
              </CutReveal>
            </h1>

            <Reveal delay={120}>
              <p className="serif mt-6 text-[1.6rem] text-[hsl(var(--ink-soft))] md:text-3xl">
                A journalist who is a <RotatingWord />
              </p>
            </Reveal>

            <Reveal delay={200}>
              <p className="smallcaps mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[hsl(var(--muted-warm))] md:justify-start">
                {/* On a phone the line keeps where she reports from and how many
                    read her — the byline is redundant under a name this size. */}
                <span className="hidden md:block">
                  By <span className="text-[hsl(var(--ink))]">Lily Reese</span>
                </span>
                <span className="hidden h-3.5 w-px bg-[hsl(var(--ink)/0.25)] md:block" aria-hidden="true" />
                <span>
                  Reporting from <span className="text-[hsl(var(--ink))]">Eugene, OR</span>
                </span>
                <span className="block h-3.5 w-px bg-[hsl(var(--ink)/0.25)]" aria-hidden="true" />
                {/* A conservative estimate, mostly Eugene Weekly print readers
                    (print run x pickup x pass-along x share who read her piece).
                    About a 9-in-10 chance the real number is higher. */}
                <span>
                  Read by <span className="text-[hsl(var(--ink))]">60,000+</span>
                </span>
                <span className="hidden h-3.5 w-px bg-[hsl(var(--ink)/0.25)] md:block" aria-hidden="true" />
                <span className="hidden md:block">Honored — ACP 2025</span>
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 md:justify-start">
                {/* .dl-arrow is a two-glyph mask: the ↓ falls out the bottom as a
                    fresh one drops in behind it. Below the breakpoint the class
                    is inert and the arrow is just a static ↓. */}
                <a
                  href="#about"
                  className="group dl lift order-2 inline-flex items-center gap-2 smallcaps text-[hsl(var(--ink))] hover:text-[hsl(var(--oxblood))] md:order-none"
                >
                  Scroll for more information
                  <span aria-hidden="true" className="dl-arrow">
                    ↓
                  </span>
                </a>

                {/* The two buttons travel as a pair, so on a phone they share the
                    first row and Scroll for more information drops below them. */}
                <div className="order-1 flex items-center gap-3 md:order-none">
                  {/* Relocated from the nav, and routed to the standalone contact
                      page rather than the anchor at the foot of this one. The
                      hover:bg utility is what still runs on touch and under the
                      breakpoint; .btn-flow overrides it on desktop with the disc
                      fill. */}
                  <Link
                    to="/contact"
                    className="smallcaps lift btn-flow whitespace-nowrap rounded-full border border-[hsl(var(--ink))] px-5 py-2.5 [--flow:hsl(var(--oxblood))] hover:bg-[hsl(var(--ink))] hover:text-[hsl(var(--paper))]"
                  >
                    Get in touch
                  </Link>
                  <Link
                    to="/resume"
                    className="smallcaps lift btn-flow whitespace-nowrap rounded-full border border-[hsl(var(--ink))] px-5 py-2.5 [--flow:hsl(var(--oxblood))] hover:bg-[hsl(var(--ink))] hover:text-[hsl(var(--paper))]"
                  >
                    Resume
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: Latest Dispatch card */}
          <div className="col-span-12 md:col-span-4 md:self-start">
            <Reveal delay={180}>
              <a
                ref={dispatchTilt}
                href={DISPATCH.href}
                target="_blank"
                rel="noreferrer"
                className="group tilt lift-card block rounded-xl border border-[hsl(var(--ink)/0.2)] bg-[hsl(var(--paper))] p-4"
              >
                <span className="flex items-center justify-between gap-4">
                  <span className="smallcaps text-[hsl(var(--oxblood))]">Latest Dispatch</span>
                  <ArrowUpRight className="text-[hsl(var(--muted-warm))] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[hsl(var(--oxblood))]" />
                </span>
                {/* The frame stays 3:2 so the card's height, and the ticker pinned
                    under it, never move. object-contain shows the whole image
                    inside it: a 3:2 lead photo still fills the frame, and square
                    podcast art sits centred on paper instead of losing its top
                    and bottom (and its title text) to a crop. The tag sits in
                    the bottom corner because cover art puts its headline in the
                    top-left, which is where the tag used to cover it. */}
                <span className="relative mt-3 block aspect-[3/2] overflow-hidden rounded-lg bg-[hsl(var(--paper-deep))]">
                  <img src={DISPATCH.img} alt="" className="h-full w-full object-contain" />
                  <span className="smallcaps absolute bottom-3 left-3 rounded-sm border border-[hsl(var(--ink)/0.15)] bg-[hsl(var(--paper))] px-2.5 py-1 text-[0.6rem] text-[hsl(var(--ink))]">
                    {DISPATCH.tag}
                  </span>
                </span>
                <span className="smallcaps mt-3.5 block text-[hsl(var(--muted-warm))]">
                  {DISPATCH.pub} <span className="text-[hsl(var(--oxblood))]">•</span> {DISPATCH.date}
                </span>
                <span className="serif mt-1.5 block text-[1.25rem] leading-snug text-[hsl(var(--ink))] transition-colors duration-300 group-hover:text-[hsl(var(--oxblood))]">
                  {DISPATCH.title}
                </span>
              </a>
            </Reveal>
          </div>
        </div>
      </div>

    </section>
  );
}
