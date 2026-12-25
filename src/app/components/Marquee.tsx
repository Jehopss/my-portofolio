"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

import { expertise } from "../data/portfolio";

/**
 * An endless ribbon that carries every focus area past, so nobody has to scroll to see them all.
 * With reduced motion it is a plain list that wraps.
 */
export default function Marquee() {
  const [paused, setPaused] = useState(false);
  const Icon = paused ? Play : Pause;
  const label = paused ? "Play moving text" : "Pause moving text";

  return (
    // Within the page margins, so it doesn't run underneath the quest button. On phones it needs the whole width.
    <div className="shell flex items-center motion-safe:max-sm:pr-0">
      {/* The negative margin puts the icon, not its touch area, on the same left edge as the text above. */}
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={label}
        title={label}
        className="-ml-3.5 grid size-11 shrink-0 place-items-center rounded-full text-muted transition-colors duration-300 hover:bg-surface hover:text-fg motion-reduce:hidden"
      >
        <Icon aria-hidden className="size-4" strokeWidth={1.75} />
      </button>
      <div
        aria-hidden
        className="min-w-0 flex-1 overflow-hidden motion-safe:[mask-image:linear-gradient(to_right,transparent,black_1.5rem,black_92%,transparent)] motion-safe:pl-6"
      >
        {/* The list twice: the track slides exactly one list along, then starts over unseen. */}
        <div
          className="flex flex-wrap py-6 motion-safe:w-max motion-safe:animate-[marquee_35s_linear_infinite]"
          style={{ animationPlayState: paused ? "paused" : "running" }}
        >
          {[...expertise, ...expertise].map(({ name }, i) => (
            <span
              key={i}
              className={`pr-10 text-xl font-light tracking-[-0.02em] whitespace-nowrap text-muted md:pr-16 md:text-[2rem] ${i < expertise.length ? "" : "motion-reduce:hidden"}`}
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
