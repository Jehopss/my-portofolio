import { ArrowUp } from "lucide-react";

import HiddenStar from "./HiddenStar";
import { profile } from "../data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    // The space underneath is for the quest button, so it never sits on top of "Back to top".
    <footer className="shell flex flex-col gap-2 pt-4 pb-24 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <p>
        © {year} {profile.name} <HiddenStar id="footer" className="-my-2" />
      </p>
      <p>Built with Next.js, Tailwind CSS and Framer Motion.</p>
      <a href="#top" className="group inline-flex h-11 items-center gap-2 self-start transition-colors hover:text-fg sm:self-auto">
        Back to top
        <ArrowUp
          aria-hidden
          className="size-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-1"
          strokeWidth={1.75}
        />
      </a>
    </footer>
  );
}
