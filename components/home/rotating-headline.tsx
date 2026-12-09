"use client";

import { useEffect, useState } from "react";

/** "I build" + a line that cycles through `words`. All words share one grid cell so the layout never jumps. */
export function RotatingHeadline({ lead, words }: { lead: string; words: string[] }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (words.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % words.length), 2600);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <h1 className="h1 rotator" aria-label={`${lead} ${words[0]}`}>
      <span className="rotator-lead">{lead}</span>
      <span className="rotator-stack" aria-hidden="true">
        {words.map((w, n) => (
          <span key={w} className={n === i ? "rotator-word is-active" : "rotator-word"}>{w}</span>
        ))}
      </span>
    </h1>
  );
}
