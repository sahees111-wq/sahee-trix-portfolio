"use client";

import { useEffect, useRef } from "react";

export function HeroGlassElements() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const media = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!el || !media.matches) return;
    let frame = 0;
    let x = 0, y = 0;
    const update = () => {
      frame = 0;
      el.style.setProperty("--hero-pointer-x", `${x.toFixed(1)}px`);
      el.style.setProperty("--hero-pointer-y", `${y.toFixed(1)}px`);
      el.style.setProperty("--hero-scroll-depth", `${Math.min(window.scrollY * .08, 35).toFixed(1)}px`);
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    const move = (event: PointerEvent) => {
      x = (event.clientX / window.innerWidth - .5) * 20;
      y = (event.clientY / window.innerHeight - .5) * 16;
      queue();
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", queue, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", queue);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} className="hero-glass-field" aria-hidden="true">
    <div className="hero-glass-parallax">
      <div className="hero-glass-ring hero-glass-ring-left"><i /></div>
      <div className="hero-glass-ring hero-glass-ring-right"><i /></div>
      <div className="hero-glass-cube hero-glass-cube-left"><i /></div>
      <div className="hero-glass-cube hero-glass-cube-right"><i /></div>
      <div className="hero-glass-orbit" />
    </div>
  </div>;
}
