"use client";

import type { MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star } from "lucide-react";

import { burst } from "./confetti";
import { EASE } from "./motion";
import { useQuest, useQuestState } from "./QuestProvider";

const SPARKS = ["#2f6690", "#3a7ca5", "#81c3d7"];

/**
 * A small star tucked into the page. It twinkles for a moment each time it
 * scrolls into view, and clicking it collects it; find all of them for the
 * Stargazer quest. Collected stars stay gone on later visits.
 */
export default function HiddenStar({ id, className = "" }: { id: string; className?: string }) {
  const { findStar } = useQuest();
  const { ready, progress } = useQuestState();
  const visible = ready && !progress.stars.includes(id);

  const collect = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    burst(rect.left + rect.width / 2, rect.top + rect.height / 2, { count: 22, power: 5, colors: SPARKS });
    findStar(id);
  };

  return (
    // Its place is kept before it appears and after it is collected, so the text around it never moves.
    <span className={`inline-grid size-7 align-middle ${className}`}>
      <AnimatePresence initial={false}>
        {visible && (
          <motion.button
            key="star"
            type="button"
            onClick={collect}
            aria-label="A hidden star. Collect it."
            title="A hidden star"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 2, opacity: 0, rotate: 90, transition: { duration: 0.45, ease: EASE } }}
            transition={{ duration: 0.6, ease: EASE }}
            className="tap-area grid size-7 place-items-center rounded-full text-accent transition-colors hover:bg-accent-soft"
          >
            <motion.span
              className="grid"
              whileInView={{ scale: [1, 1.35, 1, 1.35, 1], rotate: [0, 24, 0, 24, 0] }}
              transition={{ duration: 4, ease: "easeInOut" }}
            >
              <Star aria-hidden className="size-3.5" strokeWidth={2} fill="currentColor" />
            </motion.span>
          </motion.button>
        )}
      </AnimatePresence>
    </span>
  );
}
