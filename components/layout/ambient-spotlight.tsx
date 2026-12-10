"use client";

import { useEffect, useRef } from "react";

const SIZE = 1300;

/**
 * A soft color glow that eases toward the pointer / finger and fades out when idle.
 * Only `transform` and `opacity` change (compositor-only), driven by requestAnimationFrame.
 * It also follows the portrait's one-time demo ("ambient-demo" event) so visitors see the whole page react.
 * Does nothing when the visitor prefers reduced motion.
 */
export function AmbientSpotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const s = { x: window.innerWidth / 2, y: window.innerHeight * 0.35, tx: 0, ty: 0, a: 0, ta: 0 };
    s.tx = s.x; s.ty = s.y;
    let raf = 0;
    let idle = 0;

    const frame = () => {
      raf = 0;
      s.x += (s.tx - s.x) * 0.1;
      s.y += (s.ty - s.y) * 0.1;
      s.a += (s.ta - s.a) * 0.08;
      const busy = Math.abs(s.tx - s.x) > 0.4 || Math.abs(s.ty - s.y) > 0.4 || Math.abs(s.ta - s.a) > 0.004;
      if (!busy) { s.x = s.tx; s.y = s.ty; s.a = s.ta; }
      el.style.transform = `translate3d(${(s.x - SIZE / 2).toFixed(1)}px, ${(s.y - SIZE / 2).toFixed(1)}px, 0)`;
      el.style.opacity = s.a.toFixed(3);
      if (busy) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

    const move = (x: number, y: number, hold: number) => {
      if (s.a < 0.02) { s.x = x; s.y = y; }
      s.tx = x; s.ty = y; s.ta = 1;
      window.clearTimeout(idle);
      idle = window.setTimeout(fade, hold);
      kick();
    };
    const fade = () => { s.ta = 0; kick(); };

    const onPointer = (e: PointerEvent) => move(e.clientX, e.clientY, e.pointerType === "mouse" ? 5000 : 1600);
    const onTouch = (e: TouchEvent) => { const t = e.touches[0]; if (t) move(t.clientX, t.clientY, 1600); };
    const onDemo = (e: Event) => {
      const d = (e as CustomEvent<{ x: number; y: number; a: number }>).detail;
      window.clearTimeout(idle);
      if (s.a < 0.02 && d.a > 0) { s.x = d.x; s.y = d.y; }
      s.tx = d.x; s.ty = d.y; s.ta = d.a;
      kick();
    };

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("ambient-demo", onDemo);
    document.documentElement.addEventListener("mouseleave", fade);
    window.addEventListener("blur", fade);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(idle);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("ambient-demo", onDemo);
      document.documentElement.removeEventListener("mouseleave", fade);
      window.removeEventListener("blur", fade);
    };
  }, []);

  return <div ref={ref} className="spotlight" aria-hidden="true" />;
}
