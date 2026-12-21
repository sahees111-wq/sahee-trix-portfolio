"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const orbitSystems = [
  [4, 12, 150, -22, 19], [24, 7, 105, 27, 26], [48, 13, 130, -14, 22],
  [72, 9, 170, 20, 29], [91, 20, 110, -24, 18], [9, 42, 210, 24, 32],
  [30, 38, 110, -18, 23], [67, 38, 125, 15, 25], [90, 48, 200, -20, 31],
  [15, 72, 140, -12, 21], [38, 79, 120, 19, 27], [62, 73, 165, -28, 30], [83, 78, 140, 25, 24],
];

export function HeroGlassElements() {
  const ref = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(true);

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

  return <>
  <div ref={ref} className={`hero-glass-field ${playing ? "" : "hero-motion-paused"}`} aria-hidden="true">
    <div className="hero-glass-parallax">
      {orbitSystems.map(([x, y, size, tilt, duration], index) => <div key={index} className="hero-universe-system" style={{ left: `${x}%`, top: `${y}%`, width: size, transform: `translate(-50%, -50%) rotate(${tilt}deg)` }}>
        <div className="hero-universe-rotor" style={{ "--orbit-duration": `${duration / 2.5}s`, animationDirection: index % 2 ? "reverse" : "normal", animationDelay: `${-index * 1.3}s` } as CSSProperties}><span className="hero-universe-planet" /><span className="hero-universe-moon" /></div>
        <span className="hero-universe-core" />
      </div>)}
      <div className="hero-glass-ring hero-glass-ring-left"><i /></div>
      <div className="hero-glass-ring hero-glass-ring-right"><i /></div>
      <div className="hero-glass-cube hero-glass-cube-left"><i /></div>
      <div className="hero-glass-cube hero-glass-cube-right"><i /></div>
      <div className="hero-glass-orbit" />
    </div>
  </div>
  <button type="button" className="hero-motion-toggle" aria-pressed={playing} onClick={() => setPlaying(value => !value)}>
    {playing ? "Pause universe motion" : "Play universe motion"}
  </button>
  </>;
}
