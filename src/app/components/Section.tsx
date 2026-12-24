import type { ReactNode } from "react";

export const headingClass =
  "text-[2.5rem] leading-[1.05] font-medium tracking-[-0.04em] text-balance text-fg md:text-5xl";

/**
 * Editorial section. Default: a sticky title on the left (with `aside` under it) and the content
 * on the right. `wide`: the title on top and the content across the full width.
 */
export default function Section({
  id,
  title,
  intro,
  aside,
  wide = false,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  aside?: ReactNode;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="py-16 md:py-24">
      <div className={wide ? "shell" : "shell grid gap-10 md:grid-cols-12 md:gap-8"}>
        {/* min-w-0 lets a wide `aside` scroll inside its column instead of stretching it. */}
        <div className={wide ? undefined : "min-w-0 md:col-span-4"}>
          <div className={wide ? undefined : "md:sticky md:top-28"}>
            <h2 id={`${id}-title`} className={headingClass}>
              {title}
            </h2>
            {intro && <p className="mt-4 max-w-sm text-pretty text-muted">{intro}</p>}
            {aside}
          </div>
        </div>
        <div className={wide ? "mt-10 md:mt-12" : "min-w-0 md:col-span-8"}>{children}</div>
      </div>
    </section>
  );
}
