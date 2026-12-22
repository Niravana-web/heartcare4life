"use client";
import { useEffect } from "react";

export default function SmoothScroll() {
  useEffect(() => {
    // Lenis only smooths the mouse wheel, so touch devices never download it.
    if (window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    let raf = 0, dead = false, destroy = () => {};
    const start = async () => {
      const { default: Lenis } = await import("lenis");
      if (dead) return;
      const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
      const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
      destroy = () => lenis.destroy();
    };
    // Loaded once the page has settled, so it never competes with hydration.
    const timer = window.setTimeout(start, 1500);
    return () => { dead = true; window.clearTimeout(timer); cancelAnimationFrame(raf); destroy(); };
  }, []);
  return null;
}
