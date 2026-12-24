"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { FileText } from "lucide-react";

import Outline from "./Outline";
import { TextLink } from "./ProjectList";
import Section from "./Section";
import { EASE } from "./motion";
import { paper, profile } from "../data/portfolio";

const ME = paper.authors.indexOf(profile.name);

/** The detector from the portrait again: it checks the authors one by one and stops at Jonathan. */
function Authors() {
  const list = useRef<HTMLOListElement>(null);
  const inView = useInView(list, { once: true, amount: 0.9 });
  const reduceMotion = useReducedMotion();
  const [at, setAt] = useState(-1);

  useEffect(() => {
    if (!inView || at === ME) return;
    const timer = window.setTimeout(() => setAt(reduceMotion ? ME : at + 1), 450);
    return () => window.clearTimeout(timer);
  }, [inView, at, reduceMotion]);

  return (
    <ol ref={list} className="mt-3 -ml-2 text-muted">
      {paper.authors.map((name, i) => (
        <li key={name} className={`relative w-fit px-2 py-1.5 ${i === ME ? "font-medium text-fg" : ""}`}>
          {i === at && (
            <motion.span
              layoutId="author-box"
              transition={{ duration: 0.4, ease: EASE }}
              className="absolute inset-0 text-accent"
            >
              <Outline kind="detection" />
            </motion.span>
          )}
          {name}{" "}
          {i === ME && at === ME && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.35 }}
              className="absolute top-1/2 left-full ml-2 -translate-y-1/2 rounded-[4px] bg-accent px-1.5 py-1 text-xs leading-none text-accent-fg"
            >
              me
            </motion.span>
          )}
        </li>
      ))}
    </ol>
  );
}

export default function Paper() {
  return (
    <Section id="paper" title="Published paper">
      <h3 className="text-2xl font-medium tracking-tight text-balance text-fg md:text-[1.75rem]">
        <a href={paper.url} target="_blank" rel="noopener noreferrer" className="link-draw">
          {paper.title}
        </a>
      </h3>
      <p className="mt-2 text-lg text-balance text-accent">{paper.conference}</p>
      <p className="mt-1 text-balance text-muted">{paper.where}</p>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div>
          <p className="max-w-lg leading-relaxed text-pretty text-fg">{paper.summary}</p>
          <div className="mt-3 -ml-3">
            <TextLink href={paper.url} icon={FileText} name="View on IEEE Xplore" about={paper.title} />
          </div>
        </div>
        <div>
          <h4 className="font-medium text-fg">Authors</h4>
          <Authors />
        </div>
      </div>
    </Section>
  );
}
