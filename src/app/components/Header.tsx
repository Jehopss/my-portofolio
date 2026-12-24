"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useLenis } from "lenis/react";
import { Menu, X } from "lucide-react";

import ThemeToggle from "./ThemeToggle";
import { EASE } from "./motion";
import { useQuest } from "./QuestProvider";
import { navItems, socials } from "../data/portfolio";

/**
 * The scroll positions between which a section is being read: while it crosses a line a third of
 * the way down the screen. The last sections can't scroll that far up, so both stop at the page's end.
 */
function readingRange(id: string) {
  const { top, height } = document.getElementById(id)!.getBoundingClientRect();
  const from = window.scrollY + top - window.innerHeight * 0.35;
  const end = document.documentElement.scrollHeight - window.innerHeight;
  return [Math.min(from, end), Math.min(from + height, end)];
}

export default function Header() {
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const lenis = useLenis();
  const menuButton = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);
  const { unlock } = useQuest();
  const knocks = useRef<number[]>([]);

  // The secret quest's touch-friendly way in: five quick taps on the logo.
  const knock = () => {
    const now = Date.now();
    knocks.current = [...knocks.current.filter((time) => now - time < 2500), now];
    if (knocks.current.length < 5) return;
    knocks.current = [];
    unlock("cheat-code");
  };

  // Thin reading-progress line along the very top edge, for the whole page...
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  // ...and in the nav, how far the visitor has read through the current section.
  const read = useTransform(scrollY, () => {
    if (!active) return 0;
    const [from, to] = readingRange(active);
    return to > from ? Math.min(1, Math.max(0, (window.scrollY - from) / (to - from))) : 1;
  });

  // Scroll-spy: the current section is the last one the visitor has started reading.
  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 16);
    setActive(navItems.findLast(({ id }) => window.scrollY >= readingRange(id)[0] - 1)?.id ?? "");
  });

  // Mobile menu: freeze the page, close on Escape, manage focus.
  useEffect(() => {
    const root = document.documentElement;
    if (!open) {
      root.classList.remove("menu-open");
      lenis?.start();
      return;
    }
    root.classList.add("menu-open");
    lenis?.stop();
    firstLink.current?.focus({ preventScroll: true });

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  const goTo = (id: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setOpen(false);
    document.documentElement.classList.remove("menu-open");
    const target = document.getElementById(id);
    if (!target) return;
    if (lenis) {
      lenis.start();
      lenis.scrollTo(target, { duration: 1.4, force: true });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <motion.div
          aria-hidden
          style={{ scaleX: progress }}
          className="absolute inset-x-0 top-0 z-10 h-[2px] origin-left bg-accent"
        />
        <div
          className={`border-b transition-[background-color,border-color,backdrop-filter] duration-500 ${
            scrolled || open
              ? "border-line/80 bg-bg/75 backdrop-blur-xl"
              : "border-transparent bg-transparent"
          }`}
        >
          <div className="shell flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
            <a
              href="#top"
              onClick={(event) => {
                knock();
                if (open) goTo("top")(event);
              }}
              className="flex h-11 items-center text-xl leading-none font-semibold tracking-[-0.03em] text-fg"
              aria-label="Jonathan Hopi Pranata, back to top"
            >
              Jonathan<span className="text-accent">.</span>
            </a>

            <nav aria-label="Primary" className="hidden md:block">
              <ul className="flex items-center rounded-full border border-line bg-surface">
                {navItems.map((item) => {
                  const isActive = active === item.id;
                  return (
                    <li key={item.id} className="relative">
                      {isActive && (
                        // The pill fills from the left as the visitor reads through the section.
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-1 overflow-hidden rounded-full bg-accent-soft"
                          transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        >
                          <motion.span style={{ scaleX: read }} className="absolute inset-0 origin-left bg-accent/20" />
                        </motion.span>
                      )}
                      <a
                        href={`#${item.id}`}
                        aria-current={isActive ? "true" : undefined}
                        className={`relative flex h-11 items-center rounded-full px-5 text-sm transition-colors duration-300 ${
                          isActive ? "text-fg" : "text-muted hover:text-fg"
                        }`}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <button
                ref={menuButton}
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className="relative flex h-11 items-center gap-2 overflow-hidden rounded-full border border-line bg-surface pr-3.5 pl-4 text-sm font-medium text-fg md:hidden"
              >
                {open ? "Close" : "Menu"}
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.span
                    key={open ? "close" : "open"}
                    initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="grid place-items-center"
                  >
                    {open ? (
                      <X aria-hidden className="size-[18px]" strokeWidth={1.75} />
                    ) : (
                      <Menu aria-hidden className="size-[18px]" strokeWidth={1.75} />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ clipPath: "circle(0% at 92% 32px)" }}
            animate={{ clipPath: "circle(160% at 92% 32px)" }}
            exit={{ clipPath: "circle(0% at 92% 32px)" }}
            transition={{ duration: 0.75, ease: EASE }}
            className="fixed inset-0 z-40 bg-bg md:hidden"
          >
            <nav aria-label="Mobile" className="shell flex h-full flex-col justify-between pt-28 pb-10">
              <ul className="space-y-1">
                {navItems.map((item, index) => (
                  <li key={item.id} className="overflow-hidden">
                    <motion.a
                      ref={index === 0 ? firstLink : undefined}
                      href={`#${item.id}`}
                      onClick={goTo(item.id)}
                      initial={{ y: "105%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "105%" }}
                      transition={{ duration: 0.7, ease: EASE, delay: 0.12 + index * 0.06 }}
                      className={`block py-1 text-[2.6rem] leading-tight font-medium tracking-[-0.04em] ${
                        active === item.id ? "text-accent" : "text-fg"
                      }`}
                    >
                      {item.label}
                    </motion.a>
                  </li>
                ))}
              </ul>

              <motion.ul
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: 0.45 } }}
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                className="flex flex-wrap gap-2"
              >
                {socials.map(({ label, href, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-4 text-sm font-medium text-fg"
                    >
                      <Icon aria-hidden className="size-4" strokeWidth={1.75} />
                      {label}
                    </a>
                  </li>
                ))}
              </motion.ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
