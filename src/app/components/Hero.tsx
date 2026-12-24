"use client";

import { Fragment, useRef, type PointerEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import Greeting from "./Greeting";
import HiddenStar from "./HiddenStar";
import Magnetic from "./Magnetic";
import Portrait from "./Portrait";
import { useQuest } from "./QuestProvider";
import { EASE } from "./motion";
import { profile, socials } from "../data/portfolio";

/** Shared entrance: fade up out of a light blur. */
const intro = (delay: number) => ({
  initial: { opacity: 0, y: 18, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 1, ease: EASE, delay },
});

/**
 * The name, split into letters that rise and take the accent colour as the
 * mouse passes over them, strongest under the pointer and fading with distance.
 */
function Name() {
  const heading = useRef<HTMLHeadingElement>(null);
  const frame = useRef(0);
  const reduceMotion = useReducedMotion();
  const words = profile.name.split(" ");

  const letters = () => heading.current?.querySelectorAll<HTMLElement>("[data-letter]") ?? [];

  const onMove = (event: PointerEvent<HTMLHeadingElement>) => {
    if (reduceMotion || event.pointerType !== "mouse") return;
    const { clientX, clientY } = event;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      letters().forEach((letter) => {
        const box = letter.getBoundingClientRect();
        const distance = Math.hypot(clientX - (box.left + box.width / 2), clientY - (box.top + box.height / 2));
        const pull = Math.max(0, 1 - distance / 170);
        letter.style.transform = pull ? `translateY(${(-0.13 * pull).toFixed(3)}em)` : "";
        letter.style.color = pull > 0.02 ? `color-mix(in srgb, var(--accent) ${Math.round(pull * 100)}%, var(--fg))` : "";
      });
    });
  };

  const onLeave = () => {
    cancelAnimationFrame(frame.current);
    letters().forEach((letter) => {
      letter.style.transform = "";
      letter.style.color = "";
    });
  };

  return (
    <h1
      ref={heading}
      aria-label={profile.name}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="mt-2 text-[clamp(2.9rem,6.8vw,5.9rem)] leading-[1.02] font-medium tracking-[-0.045em] text-balance text-fg"
    >
      {words.map((word, i) => (
        <Fragment key={word}>
          {i > 0 && " "}
          <span aria-hidden className="-mt-[0.16em] -mb-[0.12em] inline-block overflow-hidden pt-[0.16em] pb-[0.12em] align-bottom">
            <motion.span
              className="inline-block"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.35 + i * 0.09 }}
            >
              {Array.from(word).map((char, j) => (
                <span
                  key={j}
                  data-letter
                  className="inline-block transition-[transform,color] duration-500 ease-out-expo"
                >
                  {char}
                </span>
              ))}
            </motion.span>
          </span>
        </Fragment>
      ))}
    </h1>
  );
}

export default function Hero() {
  const { unlock } = useQuest();

  return (
    <section id="top" className="relative isolate overflow-hidden">
      {/* Ambient light: two slow-drifting blurred glows, fading out before the section ends. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(black_70%,transparent)]"
      >
        <div className="aurora absolute -top-32 right-[-45%] size-[26rem] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] blur-3xl md:-top-48 md:right-[-12%] md:size-[38rem]" />
        <div className="aurora absolute bottom-[-20%] left-[-40%] size-[22rem] rounded-full bg-[radial-gradient(closest-side,var(--glow),transparent)] opacity-60 blur-3xl [animation-delay:-11s] md:bottom-[-25%] md:left-[-18%] md:size-[30rem]" />
      </div>

      {/* A little shorter than the screen, so the ribbon below shows there is more. Capped for tall tablets. */}
      <div className="shell grid min-h-[min(100svh-6rem,48rem)] items-center gap-12 pt-28 pb-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-7">
          <motion.div {...intro(0.25)}>
            <Greeting className="text-xl text-muted md:text-2xl" />
          </motion.div>

          <Name />

          <motion.p
            {...intro(0.75)}
            className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-pretty text-muted md:text-xl md:leading-relaxed"
          >
            {profile.summary} <HiddenStar id="hero" />
          </motion.p>

          <motion.div {...intro(0.9)} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href="#projects"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-fg pr-5 pl-6 text-sm font-medium text-bg transition-[translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-0.5 hover:shadow-soft active:scale-[0.97]"
              >
                View projects
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1"
                />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#contact"
                className="inline-flex h-12 items-center rounded-full border border-line-strong px-6 text-sm font-medium text-fg transition-[background-color,transform] duration-300 hover:bg-surface active:scale-[0.97]"
              >
                Get in touch
              </a>
            </Magnetic>
            {/* Kept in one group so the icons always wrap together on narrow screens. */}
            <div className="flex items-center gap-1">
              {socials.map(({ label, href, icon: Icon }) => (
                <Magnetic key={label} strength={0.45}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => unlock("networker")}
                    aria-label={label}
                    title={label}
                    className="grid size-12 place-items-center rounded-full text-muted transition-colors duration-300 hover:bg-surface hover:text-fg"
                  >
                    <Icon aria-hidden className="size-5" strokeWidth={1.6} />
                  </a>
                </Magnetic>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="md:col-span-5">
          <Portrait />
        </div>
      </div>
    </section>
  );
}
