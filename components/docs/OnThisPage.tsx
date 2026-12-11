"use client";

import { useEffect, useRef, useState } from "react";

type TocItem = { id: string; label: string };

// A section counts as "being read" once its heading passes this line, just
// below the fixed site header and the headings' scroll margin (scroll-mt-28).
const READING_LINE = 140;

/**
 * The right-hand "On this page" list. It highlights the section being read
 * and follows the scroll position.
 */
export default function OnThisPage({ items }: { items: readonly TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  // A clicked link stays highlighted while the smooth scroll it started
  // settles, even if the page ends before its heading reaches the top.
  // The next scroll by the reader releases it.
  const clicked = useRef<string | null>(null);

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);
    if (headings.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      if (clicked.current) {
        setActive(clicked.current);
        return;
      }
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current = headings[0].id;
      if (atBottom) {
        current = headings[headings.length - 1].id;
      } else {
        for (const heading of headings) {
          if (heading.getBoundingClientRect().top > READING_LINE) break;
          current = heading.id;
        }
      }
      setActive(current);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const release = () => {
      clicked.current = null;
    };

    // A link to a section (#id) on first load.
    const fromHash = decodeURIComponent(window.location.hash.slice(1));
    if (headings.some((heading) => heading.id === fromHash)) clicked.current = fromHash;

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchstart", release, { passive: true });
    window.addEventListener("keydown", release);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchstart", release);
      window.removeEventListener("keydown", release);
    };
  }, [items]);

  return (
    <div className="sticky top-28 text-sm">
      <p className="mb-3 font-medium text-zinc-100">On this page</p>
      <ul className="space-y-1 border-l border-zinc-800">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => {
                  clicked.current = item.id;
                  setActive(item.id);
                }}
                className={`-ml-px block border-l py-1 pl-3 transition-colors ${
                  isActive
                    ? "border-zinc-100 font-medium text-zinc-100"
                    : "border-transparent text-zinc-500 hover:border-zinc-600 hover:text-zinc-200"
                }`}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
