"use client";

import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, Sparkles, ChevronDown, Layers, Printer, Shirt, MessageCircle, Gamepad2 } from "lucide-react";
import dynamic from "next/dynamic";
import { siteConfig } from "@/data/siteConfig";
import { Magnetic } from "@/components/effects/Magnetic";

const HeroScene = dynamic(
  () => import("@/components/3d/HeroScene").then((mod) => mod.HeroScene),
  { ssr: false }
);

export function HeroSection() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [showScene, setShowScene] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [tickerMotion, setTickerMotion] = useState(false);
  const portraitTiltX = useMotionValue(0);
  const portraitTiltY = useMotionValue(0);
  const smoothTiltX = useSpring(portraitTiltX, { stiffness: 180, damping: 22, mass: 0.65 });
  const smoothTiltY = useSpring(portraitTiltY, { stiffness: 180, damping: 22, mass: 0.65 });

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % siteConfig.primaryRoles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  // Keep the first paint light. The decorative 3D scene is loaded only on
  // capable desktop devices after the browser has finished the important UI.
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const hasEnoughMemory = !("deviceMemory" in navigator) || (navigator as Navigator & { deviceMemory?: number }).deviceMemory! >= 4;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const slowConnection = connection?.saveData || /2g|3g/.test(connection?.effectiveType ?? "");

    if (reduceMotion || coarsePointer || window.innerWidth < 900 || !hasEnoughMemory || slowConnection) return;

    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    const loadScene = () => setShowScene(true);

    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(loadScene, { timeout: 4200 });
    } else {
      timeoutId = globalThis.setTimeout(loadScene, 2500);
    }

    return () => {
      if (idleId !== undefined && "cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) globalThis.clearTimeout(timeoutId);
    };
  }, []);

  const handlePortraitMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    portraitTiltX.set(-y * 10);
    portraitTiltY.set(x * 12);
  };

  const resetPortraitTilt = () => {
    portraitTiltX.set(0);
    portraitTiltY.set(0);
  };

  return (
    <section className="hero-safe-screen fx-animated-section fx-hero-radiance relative w-full min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-12 overflow-hidden bg-[#060608]">
      {/* 3D Canvas Background */}
      {showScene && <HeroScene />}

      {/* Signature '+' Pattern Overlay from SAHEETRIX Flyer */}
      <div className="absolute inset-0 bg-plus-pattern pointer-events-none opacity-60 z-[2]" />

      {/* Large Crimson Radial Spotlight in Background */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-red-600/[0.18] rounded-full blur-[180px] pointer-events-none z-[1]" />
      <div className="absolute top-1/4 -left-40 w-80 h-80 bg-red-500/[0.12] rounded-full blur-[140px] pointer-events-none z-[1]" />


      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center min-h-[calc(100vh-140px)]">
        {/* LEFT COLUMN: Clean Full Name & Editorial Typography (No Overlap) */}
        <div className="order-1 lg:col-span-4 xl:col-span-4 flex flex-col items-center lg:items-start justify-center text-center lg:text-left space-y-6 sm:space-y-7 z-10 pr-0 lg:pr-2">
          {/* Top Brand Pill with Star Icon */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex max-w-full flex-wrap items-center justify-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 rounded-full border border-red-500/40 bg-red-950/40 backdrop-blur-md self-center lg:self-start shadow-[0_0_20px_rgba(229,9,20,0.25)]"
          >
            <img
              src="/images/saheetrix-logo-final.png"
              alt="SAHEETRIX logo"
              width={20}
              height={20}
              className="saheetrix-logo-image h-5 w-5 shrink-0"
            />
            <span className="font-mono text-[9px] sm:text-xs tracking-[0.12em] sm:tracking-[0.2em] leading-snug text-center uppercase text-red-100 font-bold">
              DESIGN • DEVELOPMENT • DIGITAL EXPERIENCES
            </span>
          </motion.div>

          {/* Full Name Typography */}
          <div className="space-y-1.5">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="w-full font-mono text-xs sm:text-sm uppercase tracking-[0.3em] text-red-500 font-extrabold flex items-center justify-center lg:justify-start gap-2"
            >
              <span className="h-[2px] w-8 sm:w-10 bg-red-500" />
              <span>AKA SAHEETRIX</span>
              <span className="h-[2px] w-8 sm:w-10 bg-red-500" />
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="font-display font-black tracking-tight leading-[0.95] text-4xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl"
            >
              <span className="block text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]">
                IDEAS INTO
              </span>
              <span className="block bg-gradient-to-r from-red-500 via-rose-400 to-white bg-clip-text text-transparent glow-red mt-1">
                VISUALS.
              </span>
              <span className="block text-white drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)] mt-2">
                VISIONS INTO
              </span>
              <span className="block bg-gradient-to-r from-red-500 via-rose-400 to-white bg-clip-text text-transparent glow-red mt-1">
                REALITY.
              </span>
            </motion.h1>
            <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.24em] text-zinc-400">
              THARMARAJA SAHEEVAN / SAHEETRIX
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Creative Positioning, Experience & Actions */}
        <div className="order-3 lg:col-span-4 xl:col-span-4 flex flex-col items-center lg:items-start justify-center text-center lg:text-left space-y-6 sm:space-y-7 z-10 pl-0 lg:pl-2">

          {/* Animated Role Badge Pill */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center justify-center lg:justify-start gap-3"
          >
            <div className="h-9 sm:h-10 px-4 sm:px-5 rounded-xl bg-red-950/60 border border-red-500/50 flex items-center shadow-[0_0_20px_rgba(229,9,20,0.3)] backdrop-blur-md">
              <motion.span
                key={currentRoleIndex}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="font-mono text-xs sm:text-sm font-bold tracking-wide text-white uppercase"
              >
                {siteConfig.primaryRoles[currentRoleIndex]}
              </motion.span>
            </div>
            <span className="text-red-400 font-mono text-xs font-bold hidden sm:inline-block">
              // NO: +94 75 473 9447
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.56 }}
            className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-black/25 px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-red-100 shadow-[0_0_18px_rgba(229,9,20,0.12)]"
          >
            <Sparkles className="h-3.5 w-3.5 text-red-400" />
            <span>5+ Years of Creative Experience</span>
          </motion.div>

          {/* Main Statement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="border-l-0 lg:border-l-4 border-t-4 lg:border-t-0 border-red-500 px-2 lg:pl-5 py-2 lg:py-1 bg-gradient-to-r from-red-950/20 to-transparent rounded-b-2xl lg:rounded-r-2xl"
          >
            <p className="font-display font-extrabold text-lg sm:text-xl lg:text-2xl text-white tracking-tight leading-snug">
              CREATIVE <span className="text-red-500">DESIGN &amp; DEVELOPMENT</span> FOR{" "}
              <span className="bg-gradient-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
                WORLDWIDE BRANDS.
              </span>
            </p>
            <p className="font-sans text-xs sm:text-sm text-zinc-300 mt-1.5 max-w-xl leading-relaxed">
              Building distinctive brand identities, intuitive digital experiences, and responsive websites that help worldwide brands stand out.
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="flex w-full flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1"
          >
            <a
              href="/products"
              className="saheetrix-products-cta group inline-flex w-full max-w-[360px] sm:w-[220px] justify-center items-center gap-2.5 px-6 py-4 rounded-full bg-gradient-to-r from-[#ff1a26] via-[#e50914] to-[#990000] text-white font-mono font-bold text-xs uppercase tracking-wider shadow-[0_0_26px_rgba(255,26,38,0.6)] transition-all duration-300 hover:shadow-[0_0_48px_rgba(255,26,38,0.95)] hover:scale-105 active:scale-95"
            >
              PRODUCTS <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>

            <Magnetic strength={0.16} className="w-full max-w-[360px] sm:w-auto">
              <a href="/play" aria-label="Open the SAHEETRIX Play With Me games portal" className="group inline-flex w-full max-w-[360px] sm:w-[220px] justify-center items-center gap-2 px-6 py-4 rounded-full border border-red-500/50 bg-red-950/35 text-red-100 font-mono font-bold text-xs uppercase tracking-wider hover:bg-red-600 hover:border-red-400 hover:text-white backdrop-blur-md shadow-[0_0_22px_rgba(229,9,20,0.16)] transition-all duration-300 hover:scale-105 active:scale-95">
                <Gamepad2 className="w-4 h-4 text-red-300 group-hover:text-white"/><span>PLAY WITH ME</span><ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1"/>
              </a>
            </Magnetic>


          </motion.div>

          {/* Micro Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.8 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-5 pt-1 text-[11px] font-mono text-zinc-300"
          >
            <div className="flex items-center gap-1.5">
              <Shirt className="w-3.5 h-3.5 text-red-500" />
              <span>Sublimation &amp; DTF</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-white" />
              <span>Brand Identity</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Printer className="w-3.5 h-3.5 text-red-400" />
              <span>RGB + CMYK</span>
            </div>
          </motion.div>
        </div>

        {/* CENTER COLUMN: Official Studio Portrait */}
        <div className="order-2 lg:order-2 lg:col-span-4 xl:col-span-4 flex items-center justify-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            onMouseMove={handlePortraitMove}
            onMouseLeave={resetPortraitTilt}
            style={{
              rotateX: smoothTiltX,
              rotateY: smoothTiltY,
              transformPerspective: 1000,
              transformStyle: "preserve-3d",
            }}
            className="hero-portrait-tilt saheetrix-animated-frame saheetrix-fast-pulse fx-neon-border relative mx-auto lg:ml-auto w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[360px] xl:max-w-[390px] rounded-3xl p-1.5 bg-gradient-to-b from-red-500 via-red-900 to-red-950 shadow-[0_0_50px_rgba(229,9,20,0.45)] backdrop-blur-xl group ml-auto flex flex-col"
          >
            {/* Glowing Red Backdrop */}
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-red-600/60 via-rose-600/40 to-red-900/50 blur-2xl opacity-80 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            <div className="relative w-full rounded-[20px] overflow-hidden bg-[#060608] border border-red-500/40 flex flex-col">
              {/* Top Registration Badge */}
              <div className="absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5 opacity-90 font-mono text-[10px] text-red-400 bg-black/70 px-2.5 py-1 rounded-full border border-red-500/40 backdrop-blur-sm shadow-md">
                <span className="registration-mark-red inline-block" />
                <span>SAHEETRIX // PORTFOLIO</span>
              </div>

              {/* Unobstructed Photo Viewport - 100% Face, Head, Neck, and Shoulders Fully Visible */}
              <div className="relative w-full aspect-[4/4.6] overflow-hidden bg-[#0a0a0f]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/sahee-portrait.jpg"
                  alt="Tharmaraja Saheevan of SAHEETRIX — graphic designer and web developer"
                  width={780}
                  height={897}
                  sizes="(max-width: 1024px) 88vw, 390px"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-[50%_50%] filter contrast-105 brightness-100 group-hover:scale-105 transition-transform duration-700"
                />
                {/* Subtle rim shadow along bottom edge only */}
                <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#060608] to-transparent pointer-events-none" />
              </div>

              {/* ID Card Tray Placed CLEANLY BENEATH the Photo (Zero Face Overlap) */}
              <div className="relative z-10 p-4 bg-[#0a0a0e] border-t border-red-500/30 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span className="font-mono text-[10px] uppercase text-red-300 font-bold tracking-wider">
                      OPEN TO SELECTED PROJECTS
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-zinc-400 font-medium">SRI LANKA</span>
                </div>

                <div className="flex items-baseline justify-between pt-0.5">
                  <div>
                    <h3 className="font-display font-extrabold text-lg text-white leading-tight">Tharmaraja Saheevan</h3>
                    <p className="font-mono text-[11px] text-red-400 font-semibold mt-0.5">Designer &amp; Developer</p>
                  </div>
                  <div className="text-right">
                    <span className="font-mono font-black text-sm text-white">SAHEETRIX</span>
                  </div>
                </div>

                {/* Red Gradient Bar */}
                <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-red-600 via-rose-500 to-amber-400 mt-2" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Opposing continuous brand statements */}
      <div className={`hero-brand-tickers ${tickerMotion ? "hero-brand-motion-enabled" : ""}`} aria-label="Your Trusted Brand Builder. Building Brands. Creating Impact.">
        <div className="hero-brand-ticker"><div className="hero-brand-track hero-brand-right" aria-hidden="true">{[0, 1].map((group) => <div className="hero-brand-group" key={group}>{[0, 1, 2, 3].map((item) => <span key={item}>YOUR TRUSTED <em>BRAND BUILDER.</em><b>✦</b></span>)}</div>)}</div></div>
        <div className="hero-brand-ticker hero-brand-ticker-second"><div className="hero-brand-track hero-brand-left" aria-hidden="true">{[0, 1].map((group) => <div className="hero-brand-group" key={group}>{[0, 1, 2, 3].map((item) => <span key={item}><em>BUILDING BRANDS.</em> CREATING IMPACT.<b>✦</b></span>)}</div>)}</div></div>
        {reducedMotion && <button type="button" className="hero-ticker-toggle" onClick={() => setTickerMotion((enabled) => !enabled)} aria-pressed={tickerMotion}>{tickerMotion ? "Pause moving text" : "Play moving text"}</button>}
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="relative mt-8 flex flex-col items-center gap-2 pointer-events-auto"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-1.5 text-zinc-400 hover:text-red-400 transition-colors group"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
            SCROLL TO EXPLORE
          </span>
          <ChevronDown className="w-4 h-4 animate-bounce text-red-500" />
        </a>
      </motion.div>
    </section>
  );
}
