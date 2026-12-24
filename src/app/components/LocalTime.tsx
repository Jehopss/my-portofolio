"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const format = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit" });

/** Jonathan's local time (Western Indonesia Time) and whether it's day or night there, so visitors know when to expect a reply. */
export default function LocalTime({ className = "" }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(format.format(new Date()));
    tick();
    const timer = window.setInterval(tick, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const hour = Number(time?.slice(0, 2));
  const Icon = hour >= 6 && hour < 18 ? Sun : Moon;

  return (
    <p className={`flex items-center gap-2.5 text-muted ${className}`}>
      {time ? (
        <>
          <Icon aria-hidden className="size-5 shrink-0 text-fg" strokeWidth={1.75} />
          <span>
            It’s <time className="font-medium text-fg tabular-nums">{time}</time> for me in Indonesia{" "}
            <span className="whitespace-nowrap">(WIB, UTC+7).</span>
          </span>
        </>
      ) : (
        <span>Based in Indonesia (WIB, UTC+7).</span>
      )}
    </p>
  );
}
