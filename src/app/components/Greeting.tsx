"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { EASE } from "./motion";
import { useQuest } from "./QuestProvider";
import { greetings } from "../data/portfolio";

function greetingsFor(date: Date) {
  const minutes = date.getHours() * 60 + date.getMinutes();
  if (minutes >= 301 && minutes <= 660) return greetings.morning;
  if (minutes >= 661 && minutes <= 960) return greetings.afternoon;
  if (minutes >= 961 && minutes <= 1140) return greetings.evening;
  return greetings.night;
}

/** Rolls through the languages once, comes home to Indonesian and rests there. A click moves on to the next one. */
export default function Greeting({ className = "" }: { className?: string }) {
  const [list, setList] = useState<string[]>(["Hello!"]);
  const [index, setIndex] = useState(0);
  const rolling = useRef(true);
  const reduceMotion = useReducedMotion();
  const { unlock } = useQuest();

  // The visitor's local time is only known in the browser.
  useEffect(() => setList(greetingsFor(new Date())), []);

  useEffect(() => {
    if (!rolling.current || list.length < 2) return;
    const last = list.length - 1;
    if (index === last) {
      rolling.current = false;
      return;
    }
    const timer = window.setTimeout(() => setIndex(reduceMotion ? last : index + 1), index === 0 ? 1100 : 420);
    return () => window.clearTimeout(timer);
  }, [list, index, reduceMotion]);

  const text = list[index];

  return (
    <button
      type="button"
      onClick={() => {
        rolling.current = false;
        setIndex((i) => (i + 1) % list.length);
        unlock("polyglot");
      }}
      title="Say hello in another language"
      className={`flex h-11 w-full max-w-sm items-center text-left transition-colors duration-300 hover:text-accent ${className}`}
    >
      <span className="sr-only">{list[0]} Show the greeting in another language.</span>
      <span aria-hidden className="relative block h-[1.35em] w-full overflow-hidden">
        <AnimatePresence initial={false}>
          <motion.span
            key={text}
            className="absolute inset-x-0 top-0 whitespace-nowrap"
            initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
            animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
            exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
            transition={{ duration: 0.55, ease: EASE }}
          >
            {text}
          </motion.span>
        </AnimatePresence>
      </span>
    </button>
  );
}
