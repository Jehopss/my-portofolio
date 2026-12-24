"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import { motion } from "framer-motion";

import portrait from "../assets/portrait.webp";
import Outline from "./Outline";
import { useQuest } from "./QuestProvider";
import { EASE } from "./motion";
import { FACE, HIT, overlap, type Box } from "../data/face";

type Point = Pick<Box, "x" | "y">;

/** Where a box drawn with the keyboard starts. */
const STARTER: Box = { x: 6, y: 42, w: 30, h: 24 };
/** Anything smaller than this (in percent of the photo) was a click, not a drag. */
const TINY = 4;
const STEPS: Record<string, [number, number]> = {
  ArrowLeft: [-2, 0],
  ArrowRight: [2, 0],
  ArrowUp: [0, -2],
  ArrowDown: [0, 2],
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const place = ({ x, y, w, h }: Box) => ({ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` });

/** The box between two corners, whichever way it was drawn. */
const between = (a: Point, b: Point): Box => ({
  x: Math.min(a.x, b.x),
  y: Math.min(a.y, b.y),
  w: Math.abs(a.x - b.x),
  h: Math.abs(a.y - b.y),
});

/**
 * The portrait, with the box OpenCV put around the face. Visitors can draw their own and see how
 * well the two overlap: drag (or click two corners) with a mouse, press the button first on a
 * touch screen so the page doesn't scroll away, or press it from the keyboard for a box that
 * follows the arrow keys.
 */
export default function Portrait() {
  const { unlock } = useQuest();
  const corner = useRef<Point | null>(null);
  const [mode, setMode] = useState<"idle" | "pointer" | "keys">("idle");
  const [box, setBox] = useState<Box | null>(null);
  const [score, setScore] = useState<number | null>(null);
  // OpenCV's box steps aside while the visitor draws, so it doesn't give the answer away.
  const drawing = mode !== "idle" || (box !== null && score === null);

  const restart = (next: typeof mode, first: Box | null) => {
    corner.current = null;
    setMode(next);
    setBox(first);
    setScore(null);
  };

  const finish = (drawn: Box) => {
    const result = overlap(drawn, FACE);
    corner.current = null;
    setMode("idle");
    setBox(drawn);
    setScore(result);
    if (result >= HIT) unlock("identity");
  };

  const pointOf = (event: PointerEvent<HTMLDivElement>): Point => {
    const rect = event.currentTarget.getBoundingClientRect();
    return {
      x: clamp(((event.clientX - rect.left) / rect.width) * 100, 0, 100),
      y: clamp(((event.clientY - rect.top) / rect.height) * 100, 0, 100),
    };
  };

  const onDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || (event.pointerType === "touch" && mode !== "pointer")) return;
    const point = pointOf(event);
    if (corner.current) {
      const drawn = between(corner.current, point);
      if (drawn.w > TINY && drawn.h > TINY) finish(drawn);
      return;
    }
    event.currentTarget.setPointerCapture(event.pointerId);
    restart(mode === "keys" ? "idle" : mode, { ...point, w: 0, h: 0 });
    corner.current = point;
  };

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (corner.current) setBox(between(corner.current, pointOf(event)));
  };

  // Letting go ends a drag. After a plain click the first corner stays, waiting for the second.
  const onUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!corner.current) return;
    const drawn = between(corner.current, pointOf(event));
    if (drawn.w > TINY && drawn.h > TINY) finish(drawn);
  };

  const onLeave = (event: PointerEvent<HTMLDivElement>) => {
    if (corner.current && event.pointerType === "mouse") restart(mode, null);
  };

  const onButton = (event: MouseEvent<HTMLButtonElement>) => {
    if (mode === "keys" && box) finish(box);
    else if (mode === "pointer") restart("idle", null);
    // A click that no mouse or finger made (detail 0) came from the keyboard.
    else if (event.detail === 0) restart("keys", STARTER);
    else restart("pointer", null);
  };

  const onKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (mode !== "keys" || !box) return;
    if (event.key === "Escape") return restart("idle", null);
    const step = STEPS[event.key];
    if (!step) return;
    event.preventDefault();
    const [dx, dy] = step;
    setBox(
      event.shiftKey
        ? { ...box, w: clamp(box.w + dx, TINY, 100 - box.x), h: clamp(box.h + dy, TINY, 100 - box.y) }
        : { ...box, x: clamp(box.x + dx, 0, 100 - box.w), y: clamp(box.y + dy, 0, 100 - box.h) },
    );
  };

  let caption = "OpenCV found my face. Can you?";
  if (mode === "keys") caption = "Arrow keys move your box. Hold Shift to resize it.";
  else if (drawing) caption = "Draw a box around my face.";
  else if (score === 0) caption = "0% overlap. That’s not my face.";
  else if (score !== null && score < HIT) caption = `${score}% overlap. ${HIT}% counts as a match.`;
  else if (score !== null) caption = `${score}% overlap with OpenCV. That’s a match!`;

  let action = score === null ? "Draw a box" : "Try again";
  if (mode === "keys") action = "Check my box";
  else if (mode === "pointer") action = "Cancel";

  return (
    // On short laptop screens the photo shrinks with the height, so all of it fits above the fold.
    <div className="mx-auto w-full max-w-[26rem] md:max-w-[clamp(16rem,calc((100svh-17rem)*0.8),26rem)]">
      <div
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={() => corner.current && restart("idle", null)}
        onPointerLeave={onLeave}
        style={{ touchAction: mode === "pointer" ? "none" : undefined }}
        className="relative aspect-[4/5] cursor-crosshair select-none"
      >
        {/* The panel starts below the top of the photo, so the head rises out of it. */}
        <div className="absolute inset-0 overflow-hidden rounded-b-[2rem]">
          <motion.div
            className="absolute inset-x-0 top-[17%] bottom-0 bg-panel"
            initial={{ clipPath: "inset(100% 0% 0% 0% round 2rem)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0% round 2rem)" }}
            transition={{ duration: 1.1, ease: EASE, delay: 0.25 }}
          />
          <motion.div
            className="absolute inset-0"
            initial={{ y: "22%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 1.2, ease: EASE, delay: 0.45 }}
          >
            <Image
              src={portrait}
              alt="Portrait of Jonathan Hopi Pranata"
              fill
              priority
              fetchPriority="high"
              draggable={false}
              sizes="(min-width: 768px) 416px, 100vw"
              className="object-cover dark:brightness-[0.94]"
            />
          </motion.div>
        </div>

        {/* The halo keeps both boxes visible over hair, skin and shirt alike. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 [filter:drop-shadow(0_0_1px_#ffffffb3)]">
          <motion.div
            className="absolute text-[#2f6690] dark:text-[#d3eaf1]"
            style={place(FACE)}
            initial={{ opacity: 0, scale: 1.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE, delay: 1.3 }}
          >
            <div
              className={`absolute inset-0 transition-[opacity,scale] duration-500 ease-out-expo ${
                drawing ? "scale-110 opacity-0" : ""
              }`}
            >
              <Outline kind="detection" />
              <span className="absolute bottom-full -left-px mb-1.5 rounded-[4px] bg-current px-1.5 py-1 text-xs leading-none font-medium">
                <span className="text-white dark:text-[#0c1211]">Jonathan</span>
              </span>
            </div>
            <motion.span
              className="absolute inset-x-1 h-0.5 rounded-full bg-current motion-reduce:hidden"
              initial={{ top: "4%", opacity: 0 }}
              animate={{ top: ["4%", "96%", "40%"], opacity: [0, 0.9, 0] }}
              transition={{ duration: 1.3, ease: "easeInOut", delay: 1.5 }}
            />
          </motion.div>

          {box && (
            <div className="absolute text-mark" style={place(box)}>
              <Outline kind="frame" />
              <span className="absolute top-full left-1/2 mt-2 -translate-x-1/2 rounded-[4px] bg-current px-1.5 py-1 text-xs leading-none font-medium whitespace-nowrap tabular-nums">
                <span className="text-bg">
                  {score === null
                    ? `${Math.round((box.w / 100) * portrait.width)} × ${Math.round((box.h / 100) * portrait.height)}`
                    : `${score}%`}
                </span>
              </span>
            </div>
          )}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: 1.9 }}
        className="mt-4 flex items-center justify-between gap-4"
      >
        <p aria-live="polite" className="text-sm leading-snug text-pretty text-muted">
          {caption}
        </p>
        <button
          type="button"
          onClick={onButton}
          onKeyDown={onKey}
          className="h-11 shrink-0 rounded-full border border-line-strong px-4 text-sm font-medium text-fg transition-[background-color,scale] duration-300 hover:bg-surface active:scale-[0.97]"
        >
          {action}
        </button>
      </motion.div>
    </div>
  );
}
