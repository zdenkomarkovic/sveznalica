"use client";

import { Children, cloneElement, isValidElement, useCallback, useEffect, useRef } from "react";

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/** Slajder: jedan utisak u fokusu, susedni se delimično vide. Automatski ide u krug, a može i ručno. */
export function TestimonialCarousel({ children, interval = 5500 }: { children: React.ReactNode; interval?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const raf = useRef(0);
  const settle = useRef<ReturnType<typeof setTimeout>>(undefined);

  // Tri kopije niza: prikazuje se srednja, pa se krug nastavlja bez vraćanja na početak
  const items = Children.toArray(children).filter(isValidElement) as React.ReactElement<Record<string, unknown>>[];
  const n = items.length;
  const slides = n > 1
    ? [0, 1, 2].flatMap((copy) => items.map((c) => cloneElement(c, { key: `${copy}-${c.key}`, "aria-hidden": copy !== 1 || undefined })))
    : items;

  const markActive = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const mid = el.scrollLeft + el.clientWidth / 2;
    let best: Element | null = null;
    let bestD = Infinity;
    for (const c of Array.from(el.children) as HTMLElement[]) {
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
      if (d < bestD) { bestD = d; best = c; }
    }
    for (const c of Array.from(el.children)) c.toggleAttribute("data-active", c === best);
  }, []);

  const stepOf = (el: HTMLElement) => (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft;

  // Neprimetan skok nazad u srednju kopiju
  const normalize = useCallback(() => {
    const el = ref.current;
    if (!el || n < 2) return;
    const step = stepOf(el);
    const i = Math.round(el.scrollLeft / step);
    const shift = i < n ? n : i >= 2 * n ? -n : 0;
    if (!shift) return;
    el.classList.add("no-anim");
    el.style.scrollSnapType = "none";
    el.scrollLeft += shift * step;
    markActive();
    void el.offsetWidth;
    el.style.scrollSnapType = "";
    requestAnimationFrame(() => el.classList.remove("no-anim"));
  }, [n, markActive]);

  const animateTo = useCallback((target: number, duration = 900) => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    const from = el.scrollLeft;
    const dist = target - from;
    if (Math.abs(dist) < 2) return;
    el.style.scrollSnapType = "none";
    const t0 = performance.now();
    const d = Math.min(1600, duration + Math.abs(dist) / 4);
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / d);
      el.scrollLeft = from + dist * easeInOut(p);
      if (p < 1) raf.current = requestAnimationFrame(tick);
      else el.style.scrollSnapType = "";
    };
    raf.current = requestAnimationFrame(tick);
  }, []);

  const go = useCallback((dir: 1 | -1) => {
    const el = ref.current;
    if (!el || n < 2) return;
    cancelAnimationFrame(raf.current);
    normalize();
    const step = stepOf(el);
    animateTo((Math.round(el.scrollLeft / step) + dir) * step);
  }, [n, normalize, animateTo]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Start od srednje kopije
    const toStart = () => {
      if (n > 1) el.scrollLeft = n * stepOf(el);
      markActive();
    };
    toStart();
    let ticking = false;
    const onScroll = () => {
      clearTimeout(settle.current);
      settle.current = setTimeout(normalize, 160);
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { ticking = false; markActive(); });
    };
    // Korisnik preuzima kontrolu: prekini animaciju
    const stop = () => { cancelAnimationFrame(raf.current); el.style.scrollSnapType = ""; };
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("wheel", stop, { passive: true });
    el.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("resize", toStart);
    return () => {
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("wheel", stop);
      el.removeEventListener("touchstart", stop);
      window.removeEventListener("resize", toStart);
      clearTimeout(settle.current);
      cancelAnimationFrame(raf.current);
    };
  }, [n, markActive, normalize]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!paused.current && !document.hidden) go(1);
    }, interval);
    return () => clearInterval(id);
  }, [go, interval]);

  const pause = () => { paused.current = true; };
  const resume = () => { paused.current = false; };

  return (
    <div className="[container-type:inline-size]" onMouseEnter={pause} onMouseLeave={resume} onTouchStart={pause} onTouchEnd={() => setTimeout(resume, 3000)} onFocus={pause} onBlur={resume}>
      <div
        ref={ref}
        className="carousel relative flex snap-x snap-mandatory gap-4 overflow-x-auto px-[calc((100cqw-var(--w))/2)] pb-3 pt-1 [--w:84cqw] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:[--w:64cqw] lg:[--w:68cqw]"
      >
        {slides}
      </div>
      <div className="mt-3 flex items-center justify-center gap-4">
        <button type="button" onClick={() => go(-1)} aria-label="Prethodni utisak" className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-300 bg-white text-rose-800 transition hover:bg-champagne">←</button>
        <button type="button" onClick={() => go(1)} aria-label="Sledeći utisak" className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-300 bg-white text-rose-800 transition hover:bg-champagne">→</button>
      </div>
    </div>
  );
}
