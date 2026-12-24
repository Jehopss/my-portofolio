"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

import Outline, { type OutlineKind } from "./Outline";

export interface Segment {
  text: string;
  /** Draws a box around this part while its words light up. */
  box?: OutlineKind;
}

type Part = { text: string; at?: number };
type Range = [number, number];

/** Splits the segments into words (numbered in reading order) and the spaces between them. */
function split(segments: Segment[]) {
  let words = 0;
  const lines = segments.map(({ text, ...rest }) => {
    const from = words;
    const parts = text
      .split(/(\s+)/)
      .filter(Boolean)
      .map((part): Part => (part.trim() ? { text: part, at: words++ } : { text: part }));
    return { ...rest, parts, from, to: words };
  });
  return { lines, words };
}

function Word({ text, progress, range }: { text: string; progress: MotionValue<number>; range: Range }) {
  // Unlit words stay readable: below 0.62 they drop under 4.5:1 contrast on the light background.
  const opacity = useTransform(progress, range, [0.62, 1]);
  return <motion.span style={{ opacity }}>{text}</motion.span>;
}

/** Dragged out across its words, left to right, at the pace they light up. */
function DrawnBox({ kind, progress, range }: { kind: OutlineKind; progress: MotionValue<number>; range: Range }) {
  const right = useTransform(progress, range, ["100%", "0%"]);
  const opacity = useTransform(progress, (at) => (at > range[0] ? 1 : 0));
  return (
    <motion.span style={{ right, opacity }} className="absolute inset-y-[0.12em] left-0 text-accent motion-reduce:right-0!">
      <Outline kind={kind} />
    </motion.span>
  );
}

/**
 * A paragraph that lights up word by word as it scrolls up the screen, so the
 * eye follows the sentence. It is fully lit by the time it is mid-screen.
 */
export default function ScrollText({ segments, className }: { segments: Segment[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.55"] });
  const { lines, words } = split(segments);

  return (
    <p ref={ref} className={className}>
      {lines.map(({ parts, box, from, to }, l) => (
        <span key={l} className={box && "relative inline-block px-[0.2em]"}>
          {box && <DrawnBox kind={box} progress={scrollYProgress} range={[from / words, to / words]} />}
          {parts.map((part, i) =>
            part.at === undefined ? (
              part.text
            ) : (
              <Word
                key={i}
                text={part.text}
                progress={scrollYProgress}
                range={[part.at / words, (part.at + 1) / words]}
              />
            ),
          )}
        </span>
      ))}
    </p>
  );
}
