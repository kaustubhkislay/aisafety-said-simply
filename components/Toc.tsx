"use client";

import { useEffect, useState } from "react";

type Section = { id: string; label: string; sub?: boolean };

/** Fixed contents rail for an article; highlights the section in view.
 *  `intro` adds an "Introduction" entry for text above the first heading. */
export default function Toc({ sections, intro = true }: { sections: Section[]; intro?: boolean }) {
  const first = intro ? "top" : sections[0]?.id;
  const [active, setActive] = useState(first);

  useEffect(() => {
    const onScroll = () => {
      const passed = sections.filter(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top < window.innerHeight * 0.35;
      });
      setActive(passed.at(-1)?.id ?? first);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sections, first]);

  if (sections.length === 0) return null;

  return (
    <nav className="toc" aria-label="Contents">
      <ul>
        {[...(intro ? [{ id: "top", label: "Introduction" }] : []), ...sections].map(
          ({ id, label, sub }) => (
            <li
              key={id}
              className={[sub && "sub", id === active && "active"]
                .filter(Boolean)
                .join(" ") || undefined}
            >
              <a href={`#${id}`}>{label}</a>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}
