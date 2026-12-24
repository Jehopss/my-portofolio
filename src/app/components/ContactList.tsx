"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";

import Magnetic from "./Magnetic";
import { EASE, fadeUp, stagger } from "./motion";
import { useQuest } from "./QuestProvider";
import { contacts, socials } from "../data/portfolio";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Older browsers / insecure contexts: fall back to a hidden textarea.
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const { unlock } = useQuest();
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onCopy = async () => {
    if (!(await copyText(value))) return;
    unlock("networker");
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <>
      <button
        type="button"
        onClick={onCopy}
        className={`relative inline-flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-full border border-line-strong text-sm font-medium text-fg transition-colors duration-300 hover:bg-surface sm:w-24 ${
          copied ? "bg-surface" : ""
        }`}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={copied ? "copied" : "copy"}
            initial={{ y: 14, opacity: 0, filter: "blur(4px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            exit={{ y: -14, opacity: 0, filter: "blur(4px)" }}
            transition={{ duration: 0.35, ease: EASE }}
            className="inline-flex items-center gap-1.5"
          >
            {copied ? (
              <Check aria-hidden className="size-4 sm:size-3.5" strokeWidth={2} />
            ) : (
              <Copy aria-hidden className="size-4 sm:size-3.5" strokeWidth={1.75} />
            )}
            <span className="max-sm:sr-only">{copied ? "Copied" : "Copy"}</span>
          </motion.span>
        </AnimatePresence>
        <span className="sr-only"> {label.toLowerCase()}</span>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? `${label} copied to clipboard` : ""}
      </span>
    </>
  );
}

export default function ContactList() {
  const { unlock } = useQuest();
  const reachOut = () => unlock("networker");

  return (
    <>
      <motion.ul
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {contacts.map((contact) => {
          const [name, domain] = contact.value.split("@");
          return (
            <motion.li
              key={contact.label}
              variants={fadeUp}
              className="flex items-center justify-between gap-4 border-b border-line py-4 first:pt-0"
            >
              <span className="min-w-0">
                <span className="block text-sm text-muted">{contact.label}</span>
                <a
                  href={contact.href}
                  onClick={reachOut}
                  className="tap-area link-draw inline-block max-w-full text-[clamp(1rem,4.6vw,1.125rem)] leading-7 break-words text-fg sm:text-xl"
                >
                  {name}
                  {/* On the narrowest phones an address breaks after its @, not in the middle of a word. */}
                  {domain && (
                    <>
                      @<wbr />
                      {domain}
                    </>
                  )}
                </a>
              </span>
              <CopyButton value={contact.copy} label={contact.label} />
            </motion.li>
          );
        })}
      </motion.ul>

      <motion.ul
        className="mt-8 flex flex-wrap gap-3"
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
      >
        {socials.map(({ label, href, icon: Icon }) => (
          <motion.li key={label} variants={fadeUp}>
            <Magnetic>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={reachOut}
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-fg px-6 text-sm font-medium text-bg transition-[translate,scale] duration-300 hover:-translate-y-0.5 active:scale-[0.97]"
              >
                <Icon aria-hidden className="size-4" strokeWidth={1.75} />
                {label}
              </a>
            </Magnetic>
          </motion.li>
        ))}
      </motion.ul>
    </>
  );
}
