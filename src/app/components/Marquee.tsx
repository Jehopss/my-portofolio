"use client";

import { motion, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";

import { expertise } from "../data/portfolio";

/** A ribbon of focus areas that travels, and leans, with the visitor's own scrolling and rests when they do. */
export default function Marquee() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const ride = useSpring(scrollY, { stiffness: 90, damping: 24, mass: 0.6 });
  const x = useTransform(ride, (y) => -y * 0.55);
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const skewX = useTransform(velocity, [-2500, 0, 2500], [7, 0, -7]);

  return (
    <div aria-hidden className="overflow-hidden [mask-image:linear-gradient(to_right,black_85%,transparent)]">
      {/* Starts on the same left edge as the text above it. */}
      <motion.div
        className="flex w-max gap-10 py-6 pl-5 sm:pl-[max(2rem,calc((100vw-72rem)/2+2rem))] md:gap-16"
        style={reduceMotion ? undefined : { x, skewX }}
      >
        {expertise.map(({ name }) => (
          <span key={name} className="text-2xl font-light tracking-[-0.02em] whitespace-nowrap text-muted md:text-[2rem]">
            {name}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
