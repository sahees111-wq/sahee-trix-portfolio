"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Crosshair, Sparkles } from "lucide-react";
import { Magnetic } from "@/components/effects/Magnetic";

const story = [
  {
    id: "01",
    eyebrow: "SIGNAL",
    title: "A clear visual system.",
    copy: "The first scroll establishes the brand signal: bold type, deliberate contrast and a hierarchy that is easy to remember.",
    accent: "#ff2635",
  },
  {
    id: "02",
    eyebrow: "MOTION",
    title: "Movement with purpose.",
    copy: "Every reveal, parallax shift and hover response guides attention to the next useful decision — never motion for motion’s sake.",
    accent: "#ff7b84",
  },
  {
    id: "03",
    eyebrow: "SYSTEM",
    title: "Built for every screen.",
    copy: "Desktop gets depth and interaction. Mobile keeps the same visual confidence with lighter, touch-friendly motion.",
    accent: "#ffb0b5",
  },
  {
    id: "04",
    eyebrow: "IMPACT",
    title: "Made to be remembered.",
    copy: "The result is a crisp digital presence that feels premium, moves smoothly and stays focused on your work.",
    accent: "#ffffff",
  },
];

const bento = [
  ["SCROLL STORY", "Pinned chapters and progressive reveals", "large"],
  ["KINETIC TYPE", "Editorial text with rhythm", "small"],
  ["LIQUID GLASS", "Depth without visual noise", "small"],
  ["MICRO RESPONSE", "Magnetic controls and sharp hover states", "wide"],
] as const;

export function MotionStudioSection() {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [typed, setTyped] = useState("");
  const label = "DESIGN IN MOTION";

  useEffect(() => {
    let character = 0;
    let timeout: ReturnType<typeof setTimeout>;
    const write = () => {
      character += 1;
      setTyped(label.slice(0, character));
      if (character < label.length) timeout = setTimeout(write, 95);
    };
    timeout = setTimeout(write, 450);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const chapters = Array.from(document.querySelectorAll<HTMLElement>("[data-motion-chapter]"));
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.motionChapter));
      }),
      { rootMargin: "-38% 0px -48% 0px", threshold: 0.02 },
    );
    chapters.forEach((chapter) => observer.observe(chapter));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="motion" className="motion-studio fx-animated-section relative overflow-hidden border-t border-white/5 px-4 py-24 sm:px-6 lg:px-12">
      <div className="motion-grid" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl">
        <header className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-bold uppercase tracking-[.3em] text-red-400">// DIGITAL MOTION LANGUAGE</p>
            <h2 className="mt-4 font-display text-4xl font-extrabold leading-[.9] tracking-tight text-white sm:text-6xl">
              DESIGN THAT <span className="motion-word text-red-500">MOVES.</span><br />
              WITHOUT LOSING <span className="text-zinc-400">FOCUS.</span>
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs leading-6 text-zinc-400">{typed}<span className="motion-caret">_</span></p>
        </header>

        <div className="grid gap-7 lg:grid-cols-[.75fr_1.25fr]">
          <aside className="motion-console lg:sticky lg:top-28 lg:h-fit">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono text-[10px] uppercase tracking-[.2em] text-zinc-400">
              <span>Live sequence</span><span>{story[active].id} / 04</span>
            </div>
            <div className="relative mt-8 aspect-square overflow-hidden rounded-[2rem] border border-red-500/25 bg-[#0b090b] p-7 shadow-[0_25px_80px_-38px_rgba(229,9,20,.7)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_48%,rgba(255,26,38,.24),transparent_32%),linear-gradient(135deg,transparent_35%,rgba(255,255,255,.04))]" />
              <svg className="motion-line-art absolute inset-0 h-full w-full" viewBox="0 0 400 400" fill="none" aria-hidden="true">
                <path d="M-10 270 C80 210 95 330 173 252 S286 145 410 88" />
                <path d="M-10 310 C92 255 139 362 230 271 S324 152 410 168" className="motion-line-art-secondary" />
                <circle cx="204" cy="202" r="86" />
                <circle cx="204" cy="202" r="5" className="motion-line-art-dot" />
              </svg>
              <div className="relative flex h-full flex-col justify-between">
                <Crosshair className="h-6 w-6 text-red-400" />
                <AnimatePresence mode="wait">
                  <motion.div key={story[active].id} initial={{ opacity: 0, y: 12, filter: "blur(8px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -8, filter: "blur(5px)" }} transition={{ duration: .38 }}>
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[.22em] text-red-300">{story[active].eyebrow}</p>
                    <h3 className="mt-3 font-display text-3xl font-extrabold leading-none text-white">{story[active].title}</h3>
                  </motion.div>
                </AnimatePresence>
                <div className="flex gap-2">{story.map((item, index) => <span key={item.id} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${index === active ? "bg-red-500 shadow-[0_0_12px_#ff1a26]" : "bg-white/15"}`} />)}</div>
              </div>
            </div>
          </aside>

          <div className="space-y-4">
            {story.map((chapter, index) => (
              <motion.article key={chapter.id} data-motion-chapter={index} layout onClick={() => setExpanded(expanded === chapter.id ? null : chapter.id)} className={`motion-chapter group cursor-pointer ${active === index ? "is-active" : ""}`}>
                <div className="flex items-start gap-4 sm:gap-7">
                  <span className="font-mono text-xs font-bold text-red-400">{chapter.id}</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[9px] uppercase tracking-[.24em] text-zinc-500">{chapter.eyebrow}</p>
                    <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">{chapter.title}</h3>
                    <AnimatePresence initial={false}>{(active === index || expanded === chapter.id) && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .35 }} className="overflow-hidden pt-3 text-sm leading-6 text-zinc-400">{chapter.copy}</motion.p>}</AnimatePresence>
                  </div>
                  <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full transition-transform duration-500 group-hover:scale-150" style={{ backgroundColor: chapter.accent, boxShadow: `0 0 14px ${chapter.accent}` }} />
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        <div className="motion-bento mt-16" aria-label="SAHEETRIX motion capabilities">
          {bento.map(([title, detail, size], index) => <motion.article layout key={title} whileHover={{ y: -5 }} transition={{ type: "spring", stiffness: 250, damping: 22 }} className={`motion-bento-card motion-bento-${size}`}>
            <span className="font-mono text-[10px] text-red-400">0{index + 1}</span><Sparkles className="h-4 w-4 text-red-300" />
            <div><h3 className="font-display text-xl font-extrabold text-white">{title}</h3><p className="mt-2 text-sm text-zinc-400">{detail}</p></div>
          </motion.article>)}
        </div>

        <div className="motion-rail mt-7" aria-label="Interactive motion principles">
          {["PARALLAX DEPTH", "HORIZONTAL FLOW", "WORD REVEAL", "FLIP RESPONSE", "MAGNETIC DETAIL"].map((item, index) => <div key={item} className="motion-rail-card"><span>0{index + 1}</span><strong>{item}</strong><ArrowUpRight className="h-4 w-4" /></div>)}
        </div>

        <div className="mt-10 flex justify-center">
          <Magnetic strength={0.13}><a href="#contact" className="motion-project-cta">START A PROJECT <ArrowUpRight className="h-4 w-4" /></a></Magnetic>
        </div>
      </div>
    </section>
  );
}
