"use client";

import Image from "next/image";
import { useState } from "react";

import HiddenStar from "./HiddenStar";
import Outline from "./Outline";
import { useQuest } from "./QuestProvider";
import Section from "./Section";
import { expertise, skills, type Skill } from "../data/portfolio";

const areas = expertise.filter((area) => area.tools.length > 0);
const coursework = expertise.filter((area) => area.tools.length === 0).map((area) => area.name);
const toolsFor = (name: string | null): readonly string[] => areas.find((area) => area.name === name)?.tools ?? [];

/**
 * A tool: `found` when the chosen area uses it, `dimmed` when it doesn't. On phones the name sits
 * under the logo, so all of them fit on one screen with the areas.
 */
function Tool({ skill, state }: { skill: Skill; state: "idle" | "found" | "dimmed" }) {
  const Icon = skill.icon;
  const dimmed = state === "dimmed";
  return (
    <li className="relative flex flex-col items-center gap-2 px-0.5 py-2.5 text-center sm:flex-row sm:gap-3.5 sm:p-3 sm:text-left">
      <span
        className={`absolute inset-0 text-accent transition-[opacity,scale] duration-500 ease-out-expo ${
          state === "found" ? "" : "scale-[1.2] opacity-0"
        }`}
      >
        <Outline kind="detection" />
      </span>
      <span
        className={`grid size-11 shrink-0 place-items-center rounded-xl bg-chip transition-opacity duration-300 ${
          dimmed ? "opacity-30" : ""
        }`}
      >
        {skill.logo ? (
          <Image src={skill.logo} alt="" className={`object-contain ${skill.wide ? "h-6 w-8" : "size-6"}`} />
        ) : Icon ? (
          <Icon aria-hidden className="size-[1.35rem] text-[#2f6690]" strokeWidth={1.75} />
        ) : null}
      </span>
      {/* The label only turns grey: faded like the logo, it would be too faint to read. */}
      <span className={`min-w-0 transition-colors duration-300 ${dimmed ? "text-subtle" : "text-fg"}`}>
        <span className="block text-xs leading-snug font-medium sm:text-[0.95rem]">{skill.name}</span>
        <span className={`mt-0.5 block text-xs leading-snug max-sm:sr-only ${dimmed ? "" : "text-muted"}`}>
          {skill.kind}
        </span>
      </span>
    </li>
  );
}

/** Choosing an area of expertise boxes the tools behind it. Pointing at one with a mouse previews it. */
export default function Skills() {
  const { unlock } = useQuest();
  const [picked, setPicked] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const shown = toolsFor(hovered ?? picked);

  return (
    <Section
      id="skills"
      title="Skills & Expertise"
      intro="Pick an area to see the tools I use for it."
      aside={
        <>
          {/* A row that scrolls sideways on phones, so the tools stay on screen; a list from tablets up. */}
          <ul
            onPointerLeave={() => setHovered(null)}
            className="-mx-5 mt-5 flex overflow-x-auto px-2 py-1.5 [scrollbar-width:none] sm:-mx-8 sm:px-5 md:mx-0 md:-ml-3 md:flex-col md:items-start md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
          >
            {areas.map(({ name }) => (
              <li key={name} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={picked === name}
                  onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(name)}
                  onClick={() => {
                    setPicked(picked === name ? null : name);
                    setHovered(null);
                    unlock("toolbox");
                  }}
                  className={`relative flex h-11 items-center px-3 text-lg whitespace-nowrap transition-colors duration-300 ${
                    picked === name ? "font-medium text-accent" : "text-muted hover:text-fg"
                  }`}
                >
                  {picked === name && (
                    <span className="absolute inset-x-0 inset-y-1">
                      <Outline kind="frame" />
                    </span>
                  )}
                  {name}
                </button>
              </li>
            ))}
          </ul>
          <p aria-live="polite" className="sr-only">
            {picked ? `${picked}: ${toolsFor(picked).join(", ")}` : ""}
          </p>
        </>
      }
    >
      <ul className="grid grid-cols-4 gap-x-1.5 gap-y-2 sm:grid-cols-2 sm:gap-x-4 lg:grid-cols-3">
        {skills.map((skill) => (
          <Tool
            key={skill.name}
            skill={skill}
            state={shown.length === 0 ? "idle" : shown.includes(skill.name) ? "found" : "dimmed"}
          />
        ))}
      </ul>
      <p className="mt-8 max-w-md text-sm leading-relaxed text-pretty text-muted sm:px-3">
        Also from my coursework: {coursework.join(", and ")}. <HiddenStar id="expertise" />
      </p>
    </Section>
  );
}
