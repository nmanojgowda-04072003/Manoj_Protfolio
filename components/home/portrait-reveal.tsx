"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

type Props = { src: string; colorSrc: string; alt: string; sizes: string; demo?: boolean };

const DEMO_MS = 3800;
const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Sketch portrait with the original color photo revealed inside a soft circle around the pointer / finger.
 *
 * Smoothness: the circle is a small layer with a *static* radial mask. We move that layer with `transform`
 * and move the photo inside it the opposite way, so the mask is never re-rasterized. Only transform and
 * opacity change per frame (compositor-only), and the rAF loop sleeps once everything has settled.
 */
export function PortraitReveal({ src, colorSrc, alt, sizes, demo = false }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const clip = clipRef.current;
    const inner = innerRef.current;
    if (!root || !clip || !inner) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; // calm: plain sketch

    let rect = root.getBoundingClientRect();
    let R = 150;
    const s = { x: 0, y: 0, tx: 0, ty: 0, a: 0, ta: 0 };
    let raf = 0;
    let idle = 0;
    let interacted = false;
    let demoStart = 0; // performance.now() when the demo began; 0 = not running
    const timers: number[] = [];

    const measure = () => {
      rect = root.getBoundingClientRect();
      R = Math.round(Math.max(125, Math.min(205, rect.width * 0.31)));
      clip.style.width = clip.style.height = `${R * 2}px`;
      inner.style.width = `${rect.width}px`;
      inner.style.height = `${rect.height}px`;
    };

    const paint = () => {
      clip.style.transform = `translate3d(${(s.x - R).toFixed(1)}px, ${(s.y - R).toFixed(1)}px, 0)`;
      inner.style.transform = `translate3d(${(R - s.x).toFixed(1)}px, ${(R - s.y).toFixed(1)}px, 0)`;
      clip.style.opacity = s.a.toFixed(3);
    };

    const announce = (a: number) =>
      window.dispatchEvent(new CustomEvent("ambient-demo", { detail: { x: rect.left + s.x, y: rect.top + s.y, a } }));

    const frame = (now: number) => {
      raf = 0;
      let busy = false;
      if (demoStart) {
        // One continuous curve (no stop-and-go): drift down the face and body while fading in and out.
        const t = Math.min(1, (now - demoStart) / DEMO_MS);
        const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        s.x = rect.width * (0.5 + 0.09 * Math.sin(t * Math.PI * 2));
        s.y = rect.height * (0.22 + 0.42 * ease);
        s.a = smooth(0, 0.2, t) * (1 - smooth(0.7, 1, t));
        announce(s.a);
        if (t >= 1) { demoStart = 0; s.tx = s.x; s.ty = s.y; s.ta = 0; s.a = 0; announce(0); }
        busy = true;
      } else {
        s.x += (s.tx - s.x) * 0.2;
        s.y += (s.ty - s.y) * 0.2;
        s.a += (s.ta - s.a) * 0.14;
        busy = Math.abs(s.tx - s.x) > 0.3 || Math.abs(s.ty - s.y) > 0.3 || Math.abs(s.ta - s.a) > 0.004;
        if (!busy) { s.x = s.tx; s.y = s.ty; s.a = s.ta; }
      }
      paint();
      if (busy) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

    const stopDemo = () => {
      interacted = true;
      timers.forEach(window.clearTimeout);
      if (demoStart) { demoStart = 0; s.tx = s.x; s.ty = s.y; s.ta = s.a; announce(0); }
    };

    // Aim at viewport coordinates. Reveals when the pointer is over, or just near, the portrait.
    const aim = (cx: number, cy: number) => {
      const x = cx - rect.left;
      const y = cy - rect.top;
      const pad = 48;
      const near = x > -pad && x < rect.width + pad && y > -pad && y < rect.height + pad;
      if (near) stopDemo();
      if (demoStart && !near) return; // let the demo finish while the pointer is elsewhere on the page
      if (near) {
        if (s.a < 0.02) { s.x = x; s.y = y; }
        s.tx = x; s.ty = y; s.ta = 1;
      } else {
        s.ta = 0;
      }
      kick();
    };
    const hide = () => { if (demoStart) return; s.ta = 0; kick(); };

    const onPointer = (e: PointerEvent) => { if (e.pointerType !== "touch") aim(e.clientX, e.clientY); };
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      window.clearTimeout(idle);
      aim(t.clientX, t.clientY);
    };
    const onTouchEnd = () => { window.clearTimeout(idle); idle = window.setTimeout(hide, 900); };

    // Plays on every load of the page that asks for it (the home page), including refreshes.
    const runDemo = () => {
      if (interacted) return;
      measure();
      demoStart = performance.now();
      kick();
    };
    let io: IntersectionObserver | undefined;
    if (demo) {
      io = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io?.disconnect();
          timers.push(window.setTimeout(runDemo, 1100));
        }
      }, { threshold: 0.6 });
      io.observe(root);
    }

    measure();
    paint();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("mouseleave", hide);
    window.addEventListener("blur", hide);
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchEnd, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(idle);
      timers.forEach(window.clearTimeout);
      io?.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", measure);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("mouseleave", hide);
      window.removeEventListener("blur", hide);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
    };
  }, [demo]);

  return (
    <div ref={rootRef} className="avatar avatar--lg portrait">
      <Image src={src} alt={alt} fill sizes={sizes} priority className="avatar-img" />
      <div className="portrait-fade" aria-hidden="true">
        <div ref={clipRef} className="portrait-clip">
          <div ref={innerRef} className="portrait-inner">
            <Image src={colorSrc} alt="" fill sizes={sizes} loading="eager" className="portrait-color-img" />
          </div>
        </div>
      </div>
    </div>
  );
}
