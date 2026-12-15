"use client";

import { useEffect, useState } from "react";

/** Ispisuje tekst slovo po slovo. Pun tekst ostaje u DOM-u (SEO, čitači, bez skakanja rasporeda). */
export function TypeWriter({ text, speed = 45, delay = 300 }: { text: string; speed?: number; delay?: number }) {
  const [n, setN] = useState(text.length);
  const [done, setDone] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    setDone(false);
    let i = 0;
    let t: ReturnType<typeof setTimeout>;
    const tick = () => {
      i++;
      setN(i);
      if (i >= text.length) {
        setTimeout(() => setDone(true), 1200);
        return;
      }
      t = setTimeout(tick, speed);
    };
    t = setTimeout(tick, delay);
    return () => clearTimeout(t);
  }, [text, speed, delay]);

  return (
    <span className="relative block">
      <span className="invisible">{text}</span>
      <span aria-hidden="true" className="absolute inset-0">
        {text.slice(0, n)}
        {!done && <span className="type-caret" />}
      </span>
    </span>
  );
}
