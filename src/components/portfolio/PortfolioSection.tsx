"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioProjects, Project } from "@/data/portfolioData";
import { ArrowUpRight, Eye, Search, X } from "lucide-react";
import { CaseStudyModal } from "./CaseStudyModal";
import { optimizeImageUrl } from "@/lib/imageOptimization";

const CATEGORIES = [
  "ALL",
  "BRANDING",
  "SOCIAL MEDIA",
  "JERSEY DESIGN",
  "PRINTING",
  "PACKAGING",
  "MARKETING",
  "AI CREATIVE",
] as const;

function PortfolioImage({ project }: { project: Project }) {
  const [loaded, setLoaded] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (imageRef.current?.complete) setLoaded(true);
  }, []);
  return (
    <div className="site-image-reveal relative w-full aspect-[16/10] overflow-hidden bg-zinc-900">
      {!loaded && <div className="portfolio-image-skeleton absolute inset-0" aria-hidden="true" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imageRef}
        src={optimizeImageUrl(project.heroImage, 1600)}
        alt={`${project.title} — ${project.services.slice(0, 2).join(" and ")} portfolio case study visual`}
        loading="lazy"
        fetchPriority="low"
        sizes="(max-width: 768px) 100vw, 50vw"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`w-full h-full ${loaded ? "opacity-100" : "opacity-0"} ${project.slug === "valkyrie-esports-championship-kit" ? "object-contain bg-[#050507] p-2 sm:p-4 group-hover:scale-[1.02]" : "object-cover object-center group-hover:scale-105"} transition-[opacity,transform] duration-700 ease-out`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c10] via-transparent to-black/20 opacity-80 group-hover:opacity-60 transition-opacity" />
    </div>
  );
}

export function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLocaleLowerCase();
  const filteredProjects = portfolioProjects.filter((project) => {
    if (selectedCategory !== "ALL" && project.category !== selectedCategory) return false;
    if (!normalizedQuery) return true;
    return [project.title, project.tagline, project.category, ...project.services]
      .join(" ")
      .toLocaleLowerCase()
      .includes(normalizedQuery);
  });

  return (
    <section id="work" className="fx-animated-section fx-pulse-glow fx-streak relative w-full py-28 px-4 sm:px-6 lg:px-12 bg-[#08080a] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="font-mono text-xs text-[#ff1a26] uppercase tracking-widest font-bold">
                // SELECTED WORK
              </span>
              <div className="h-[1px] w-12 bg-[#ff1a26]/30" />
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight">
              DESIGN IN MOTION. <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-[#ff1a26] via-[#cc1623] to-[#ff6b75] bg-clip-text text-transparent">
                BUILT WITH PURPOSE.
              </span>
            </h2>
          </div>

          <div className="flex max-w-md flex-col items-start gap-4">
            <p className="font-sans text-sm text-zinc-400">
              Click any project to inspect the in-depth case study, challenge analysis, creative strategy, and physical print prepress specs.
            </p>
            <button type="button" onClick={() => { setSearchOpen(!searchOpen); if (searchOpen) setQuery(""); }} aria-expanded={searchOpen} aria-controls="portfolio-search" className="site-press-button inline-flex items-center gap-2 rounded-full border border-red-500/35 bg-red-950/20 px-4 py-2.5 font-mono text-xs font-bold uppercase tracking-wider text-red-100 hover:bg-red-900/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-400">
              {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
              {searchOpen ? "CLOSE SEARCH" : "SEARCH WORK"}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {searchOpen && <motion.div id="portfolio-search" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: .25 }} className="overflow-hidden">
            <div className="mb-7 flex items-center gap-3 rounded-2xl border border-red-500/30 bg-black/45 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,.1)] backdrop-blur-md">
              <Search className="h-5 w-5 shrink-0 text-red-400" aria-hidden="true" />
              <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects, services or categories" aria-label="Search portfolio projects" className="min-w-0 w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500" />
              <span role="status" className="shrink-0 font-mono text-[10px] text-zinc-400">{filteredProjects.length} FOUND</span>
            </div>
          </motion.div>}
        </AnimatePresence>

          <p className="mt-5 max-w-3xl rounded-2xl border border-red-500/20 bg-red-950/15 px-5 py-4 text-xs leading-6 text-zinc-300 sm:text-sm">
            Portfolio note: these pages are creative showcases and concept studies. They are not presented as commissioned client projects, endorsements or verified campaign results.
          </p>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`site-filter-pill relative px-4 py-2 rounded-full font-mono text-xs uppercase tracking-wider whitespace-nowrap transition-all duration-300 ${
                  isActive
                    ? "text-[#08080a] font-bold"
                    : "text-zinc-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.08] border border-white/5"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeFilterBubble"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ff1a26] to-[#cc1623]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <motion.div layout className="portfolio-swipe-row flex md:grid md:grid-cols-2 gap-5 sm:gap-8 overflow-x-auto md:overflow-visible pb-5 md:pb-0 snap-x snap-mandatory no-scrollbar">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                onClick={() => setActiveModalProject(project)}
                onKeyDown={(event) => {
                  if (event.target !== event.currentTarget) return;
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setActiveModalProject(project);
                  }
                }}
                onPointerMove={(event) => {
                  if (event.pointerType !== "mouse") return;
                  const rect = event.currentTarget.getBoundingClientRect();
                  event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
                  event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
                }}
                role="button"
                tabIndex={0}
                aria-label={`Explore ${project.title} case study`}
                
                className="portfolio-card site-velocity-card group relative w-[86vw] sm:w-[70vw] md:w-auto min-w-[86vw] sm:min-w-[70vw] md:min-w-0 snap-start rounded-3xl overflow-hidden glass-panel border border-white/10 cursor-pointer flex flex-col justify-between"
              >
                {/* Image Container with Zoom */}
                <div className="relative">
                  <PortfolioImage project={project} />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[#ff1a26] border border-white/10">
                      {project.category}
                    </span>

                    <span className="font-mono text-[11px] text-white/80 bg-black/50 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/5">
                      CONCEPT STUDY
                    </span>
                  </div>

                  {/* Quick View Floating Prompt */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="px-5 py-2.5 rounded-full bg-[#ff1a26] text-[#08080a] font-mono font-bold text-xs flex items-center gap-2 shadow-[0_0_25px_rgba(0,229,255,0.6)] transform translate-y-3 group-hover:translate-y-0 transition-transform">
                      <Eye className="w-4 h-4" />
                      <span>EXPLORE CASE STUDY</span>
                    </div>
                  </div>
                </div>

                {/* Card Content & Details */}
                <div className="p-6 sm:p-7 space-y-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-xs text-zinc-300 uppercase">
                      PROJECT CONTEXT: INDEPENDENT SHOWCASE
                    </span>
                    <span className="font-mono text-xs text-zinc-300">
                      {project.software.slice(0, 2).join(" • ")}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-2xl text-white group-hover:text-[#ff1a26] transition-colors leading-snug">
                    {project.title}
                  </h3>

                  <p className="font-sans text-xs sm:text-sm text-zinc-400 line-clamp-2 leading-relaxed">
                    {project.tagline}
                  </p>

                  <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {project.services.slice(0, 2).map((s) => (
                        <span key={s} className="text-[10px] font-mono text-zinc-400 bg-white/5 px-2 py-0.5 rounded">
                          {s}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-1 font-mono text-xs text-[#ff1a26] group-hover:translate-x-1 transition-transform">
                      <span>VIEW</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>

                  <a
                    href={`/work/${project.slug}`}
                    onClick={(event) => event.stopPropagation()}
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 transition-colors hover:text-[#ff1a26]"
                  >
                    Open indexable case study
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        {filteredProjects.length === 0 && <div className="rounded-2xl border border-white/10 bg-white/[.03] p-8 text-center text-sm text-zinc-300" role="status">No projects match this search. Try another term or select ALL.</div>}
      </div>

      {/* Full Screen Interactive Case Study Modal */}
      <CaseStudyModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
        onSelectProject={(p) => setActiveModalProject(p)}
        allProjects={portfolioProjects}
      />
    </section>
  );
}
