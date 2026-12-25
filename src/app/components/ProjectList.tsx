"use client";

import Image from "next/image";
import { Fragment, useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { Figma, Github, type LucideIcon } from "lucide-react";

import Gallery, { type GalleryItem } from "./Gallery";
import HiddenStar from "./HiddenStar";
import { useQuest } from "./QuestProvider";
import { EASE, fadeUp } from "./motion";
import { projectAreas, projects, type Project, type ProjectArea } from "../data/portfolio";

type Filter = "All" | ProjectArea;
const filters: Filter[] = ["All", ...projectAreas];

/** Each row fades up a beat after the one above it (`custom` is its place in the list). */
const row: Variants = {
  hidden: fadeUp.hidden,
  show: (place: number) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: EASE, delay: place * 0.08 },
  }),
};

const countFor = (filter: Filter) =>
  filter === "All" ? projects.length : projects.filter((project) => project.areas.includes(filter)).length;

/** The project's pictures, ready for the gallery. */
function galleryFor(project: Project): GalleryItem[] {
  return (project.gallery ?? []).map((frame) => ({
    key: `${project.title}-${frame.id}`,
    alt: frame.alt,
    thumb: frame.thumb,
    full: frame.full,
  }));
}

/** The title in letters, so it can act out its project (see "Project titles" in globals.css). */
function ActingTitle({ title, act }: Pick<Project, "title" | "act">) {
  let i = 0;
  return (
    <span aria-hidden className={`act act--${act}`}>
      {title.split(" ").map((word, w) => (
        <Fragment key={word}>
          {w > 0 && " "}
          <span className="inline-block whitespace-nowrap">
            {Array.from(word).map((char) => (
              <span key={i} className="act-letter" style={{ "--i": i++ } as CSSProperties}>
                {char}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  );
}

export function TextLink({ href, icon: Icon, name, about }: { href: string; icon: LucideIcon; name: string; about: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-accent transition-[background-color,scale] duration-300 hover:bg-accent-soft active:scale-[0.97]"
    >
      <Icon aria-hidden className="size-4" strokeWidth={1.75} />
      {name}
      <span className="sr-only">: {about}</span>
    </a>
  );
}

/** Thumbnails that wrap on wide screens and scroll sideways on phones; each opens the gallery at that picture. */
function Thumbnails({
  items,
  onOpen,
}: {
  items: GalleryItem[];
  onOpen: (index: number, button: HTMLButtonElement) => void;
}) {
  return (
    <ul className="focus-dim relative z-10 -mx-1 flex gap-2 overflow-x-auto px-1 pt-1 pb-2 [scrollbar-width:none] max-sm:[mask-image:linear-gradient(to_right,black_85%,transparent)] sm:flex-wrap sm:overflow-visible md:col-span-7 [&::-webkit-scrollbar]:hidden">
      {items.map((item, i) => (
        <li key={item.key} className="shrink-0">
          <button
            type="button"
            onClick={(event) => onOpen(i, event.currentTarget)}
            aria-label={`View larger: ${item.alt}`}
            className="relative block h-[4.5rem] cursor-zoom-in overflow-hidden rounded-lg border border-line bg-surface transition-[border-color,translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-soft"
          >
            <motion.div layoutId={`gallery-${item.key}`} className="h-full">
              <Image src={item.thumb} alt="" sizes="200px" className="h-full w-auto max-w-none" />
            </motion.div>
          </button>
        </li>
      ))}
    </ul>
  );
}

/**
 * The projects as big type: each title acts out what it is about while its row
 * has the focus. Also a filter by kind of work, and thumbnails that open each
 * project's gallery.
 */
export default function ProjectList() {
  const [filter, setFilter] = useState<Filter>("All");
  const { unlock } = useQuest();
  // Rows animate on their own state rather than inheriting it from the list, so
  // rows that come back after a filter change still fade in.
  const [revealed, setRevealed] = useState(false);
  const [open, setOpen] = useState<{ project: number; index: number; origin: number } | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const list = useRef<HTMLUListElement>(null);

  // Touch screens have no hover, so the row crossing the middle of the screen
  // takes the focus instead (see .focus-list in globals.css).
  useEffect(() => {
    const rows = list.current;
    if (!rows || !window.matchMedia("(hover: none)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.target.toggleAttribute("data-current", entry.isIntersecting)),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    rows.querySelectorAll(":scope > li").forEach((row) => observer.observe(row));
    return () => observer.disconnect();
  }, [filter]);

  const close = () => {
    setOpen(null);
    // Earned on the way out: while the gallery is open, it covers the quest button that says so.
    unlock("close-up");
    // Hand keyboard focus back to the thumbnail that opened the gallery.
    window.setTimeout(() => opener.current?.focus({ preventScroll: true }), 0);
  };

  const shown = projects
    .map((project, number) => ({ project, number }))
    .filter(({ project }) => filter === "All" || project.areas.includes(filter));
  const openProject = open ? projects[open.project] : null;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <div
          role="group"
          aria-label="Filter projects"
          className="inline-flex rounded-full border border-line bg-surface"
        >
          {filters.map((option) => {
            const selected = filter === option;
            return (
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setFilter(option);
                  if (option !== "All") unlock("curator");
                }}
                className={`relative h-11 px-3 text-sm transition-colors duration-300 min-[380px]:px-4 ${
                  selected ? "text-bg" : "text-muted hover:text-fg"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-1 rounded-full bg-fg"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                  />
                )}
                <span className="relative">
                  {option}
                  <span className="ml-1.5 text-xs tabular-nums">{countFor(option)}</span>
                </span>
              </button>
            );
          })}
        </div>
        <HiddenStar id="projects" className="ml-2" />
      </div>

      <motion.ul
        ref={list}
        className="focus-list mt-4 md:mt-6"
        onViewportEnter={() => setRevealed(true)}
        viewport={{ once: true, amount: 0.15 }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map(({ project, number }, place) => {
            const items = galleryFor(project);
            return (
              <motion.li
                key={project.title}
                layout
                variants={row}
                custom={place}
                initial="hidden"
                animate={revealed ? "show" : "hidden"}
                exit={{ opacity: 0, scale: 0.98, filter: "blur(4px)", transition: { duration: 0.25 } }}
                transition={{ layout: { type: "spring", stiffness: 320, damping: 34 } }}
                className="group focus-item relative border-b border-line last:border-b-0"
              >
                <div className="relative grid gap-x-8 gap-y-5 py-10 md:grid-cols-12 md:py-14">
                  <h3 className="focus-dim text-[clamp(2.75rem,6.4vw,5.25rem)] leading-none font-medium tracking-[-0.045em] text-fg md:col-span-7">
                    {/* The whole row opens the code; the links and pictures sit above it. */}
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title}, code on GitHub`}
                      className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-accent"
                    >
                      <ActingTitle title={project.title} act={project.act} />
                    </a>
                  </h3>

                  <div className="md:col-span-5 md:row-span-2 md:pt-2">
                    <p className="text-lg leading-relaxed text-pretty text-fg">{project.description}</p>
                    <p className="mt-2 text-sm text-muted">
                      {project.areas.join(" and ")}, {project.year}
                    </p>
                    <div className="relative z-10 mt-3 -ml-3 inline-flex flex-wrap">
                      {project.figma && (
                        <TextLink href={project.figma} icon={Figma} name="Design in Figma" about={project.title} />
                      )}
                      <TextLink href={project.repo} icon={Github} name="Code on GitHub" about={project.title} />
                    </div>
                  </div>

                  {items.length > 0 && (
                    <Thumbnails
                      items={items}
                      onOpen={(index, button) => {
                        opener.current = button;
                        setOpen({ project: number, index, origin: index });
                      }}
                    />
                  )}
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>

      <AnimatePresence>
        {open && openProject && (
          <Gallery
            key="gallery"
            title={openProject.title}
            items={galleryFor(openProject)}
            index={open.index}
            origin={open.origin}
            onIndex={(index) => setOpen((state) => (state ? { ...state, index, origin: -1 } : state))}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
