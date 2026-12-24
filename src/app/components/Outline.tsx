const corners = {
  frame: ["-top-1 -left-1", "-top-1 -right-1", "-bottom-1 -left-1", "-right-1 -bottom-1"].map(
    (place) => `size-2 border bg-bg ${place}`,
  ),
  detection: [
    "-top-px -left-px rounded-tl-[3px] border-t-2 border-l-2",
    "-top-px -right-px rounded-tr-[3px] border-t-2 border-r-2",
    "-bottom-px -left-px rounded-bl-[3px] border-b-2 border-l-2",
    "-right-px -bottom-px rounded-br-[3px] border-r-2 border-b-2",
  ].map((place) => `size-3 ${place}`),
};

export type OutlineKind = keyof typeof corners;

/**
 * The page's one motif: a box is a frame in Figma (a handle on each corner) and a detection in
 * OpenCV (a mark on each corner). Fills its nearest positioned ancestor, in the text colour.
 */
export default function Outline({ kind }: { kind: OutlineKind }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute inset-0 border ${
        kind === "frame" ? "border-current" : "rounded-[3px] border-current/40"
      }`}
    >
      {corners[kind].map((corner) => (
        <span key={corner} className={`absolute border-current ${corner}`} />
      ))}
    </span>
  );
}
