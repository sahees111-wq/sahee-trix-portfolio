"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Heart, Menu, Search, Sparkles } from "lucide-react";

const titles = ["Toggle squash", "Hold to confirm", "Magnetic button", "Tab pill glide", "Skeleton handoff", "Button to progress", "Origin-aware menu", "Search expand", "Velocity tilt", "Liquid heart"];

export function InteractionLab() {
  const [enabled, setEnabled] = useState(false);
  const [period, setPeriod] = useState("Month");
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [liked, setLiked] = useState(false);
  const [holdDone, setHoldDone] = useState(false);
  const [holding, setHolding] = useState(false);
  const [magnet, setMagnet] = useState({ x: 0, y: 0 });
  const [tilt, setTilt] = useState(50);
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const progressTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => () => {
    if (holdTimer.current) clearTimeout(holdTimer.current);
    if (progressTimer.current) clearInterval(progressTimer.current);
  }, []);

  const startHold = () => {
    setHoldDone(false);
    setHolding(true);
    holdTimer.current = setTimeout(() => { setHoldDone(true); setHolding(false); }, 900);
  };
  const stopHold = () => {
    if (holdTimer.current) clearTimeout(holdTimer.current);
    setHolding(false);
  };
  const startProgress = () => {
    if (progressTimer.current) clearInterval(progressTimer.current);
    setProgress(1);
    let value = 1;
    progressTimer.current = setInterval(() => {
      value = Math.min(100, value + 5);
      setProgress(value);
      if (value === 100 && progressTimer.current) clearInterval(progressTimer.current);
    }, 55);
  };

  return <section id="interaction-lab" className="relative overflow-hidden border-t border-white/10 px-4 py-24 sm:px-6 lg:px-12" aria-labelledby="interaction-lab-title">
    <div className="mx-auto max-w-7xl">
      <p className="font-mono text-xs font-bold uppercase tracking-[.28em] text-red-400">// SAHEETRIX DIGITAL CRAFT</p>
      <h2 id="interaction-lab-title" className="mt-3 font-display text-3xl font-black uppercase text-white sm:text-5xl">INTERACTIONS YOU CAN FEEL.</h2>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400">A hands-on collection of motion details. Tap, hover and drag the controls.</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {titles.map((title, i) => <article key={title} className="interaction-card">
          <span className="font-mono text-[10px] font-bold tracking-[.2em] text-red-400">{String(i + 1).padStart(2, "0")} / 10</span>
          <h3 className="mt-2 font-display text-lg font-black uppercase text-white">{title}</h3>
          <div className="interaction-stage">
            {i === 0 && <button type="button" role="switch" aria-checked={enabled} aria-label="Toggle creative mode" onClick={() => setEnabled(v => !v)} className={`interaction-toggle ${enabled ? "is-on" : ""}`}><span /></button>}
            {i === 1 && <button type="button" onPointerDown={startHold} onPointerUp={stopHold} onPointerLeave={stopHold} onPointerCancel={stopHold} onKeyDown={e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!e.repeat) startHold(); } }} onKeyUp={stopHold} className={`interaction-hold ${holding ? "is-holding" : ""}`}>{holdDone ? "Confirmed ✓" : "Hold to confirm"}</button>}
            {i === 2 && <a href="#work" onPointerMove={e => { if (e.pointerType === "touch") return; const r = e.currentTarget.getBoundingClientRect(); setMagnet({ x: (e.clientX - r.left - r.width / 2) * .22, y: (e.clientY - r.top - r.height / 2) * .22 }); }} onPointerLeave={() => setMagnet({ x: 0, y: 0 })} style={{ transform: `translate(${magnet.x}px, ${magnet.y}px)` }} className="interaction-button">Explore work <ArrowRight size={16} /></a>}
            {i === 3 && <div className="interaction-tabs" role="tablist" aria-label="Preview period">{["Day", "Week", "Month", "Year"].map(p => <button key={p} role="tab" aria-selected={period === p} className={period === p ? "is-active" : ""} onClick={() => setPeriod(p)}>{p}</button>)}</div>}
            {i === 4 && <button type="button" onClick={() => setLoaded(v => !v)} className={`interaction-skeleton ${loaded ? "is-loaded" : ""}`} aria-label={loaded ? "Show loading preview" : "Reveal preview"}>{loaded ? <><Sparkles size={22} /> SAHEETRIX visual</> : <><span /><span /><span /></>}</button>}
            {i === 5 && <button type="button" onClick={startProgress} className="interaction-progress"><span style={{ width: `${progress}%` }} /> <b>{progress === 100 ? "Ready ✓" : progress ? `${progress}%` : "Start project →"}</b></button>}
            {i === 6 && <div className="interaction-menu-wrap"><button type="button" aria-label="Toggle quick menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)} className="interaction-icon"><Menu size={20} /></button><div className={`interaction-popover ${menuOpen ? "is-open" : ""}`}><a href="#work">Work</a><a href="#services">Services</a><a href="#contact">Contact</a></div></div>}
            {i === 7 && <div className="interaction-search-wrap"><div className={`interaction-search ${searchOpen ? "is-open" : ""}`}><button type="button" aria-label="Open search" onClick={() => setSearchOpen(v => !v)}><Search size={20} /></button>{searchOpen && <input autoFocus aria-label="Search site sections" placeholder="Work, services..." value={query} onChange={e => setQuery(e.target.value)} />}</div>{searchOpen && query.trim() && <div className="interaction-search-results">{[["Work","#work"],["Services","#services"],["Products","/products"],["Contact","#contact"]].filter(([name]) => name.toLowerCase().includes(query.trim().toLowerCase())).map(([name,href]) => <a key={name} href={href}>{name} <ArrowRight size={12}/></a>)}</div>}</div>}
            {i === 8 && <div className="interaction-tilt"><output style={{ transform: `translateX(${(tilt - 50) * .35}px) rotate(${(tilt - 50) * .12}deg)` }}>{tilt}</output><input type="range" min="0" max="100" value={tilt} onChange={e => setTilt(Number(e.target.value))} aria-label="Tilt velocity" /></div>}
            {i === 9 && <button type="button" onClick={() => setLiked(v => !v)} aria-label={liked ? "Unlike motion" : "Like motion"} aria-pressed={liked} className={`interaction-heart ${liked ? "is-liked" : ""}`}><Heart size={52} strokeWidth={1.5} fill={liked ? "currentColor" : "none"} /></button>}
          </div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">{i === 4 ? "Click to reveal" : i === 8 ? "Drag the slider" : i === 1 ? "Press and hold" : "Try it"}</p>
        </article>)}
      </div>
    </div>
  </section>;
}
