"use client";

import { useEffect } from "react";

/**
 * A lightweight page-wide motion layer. It relies on CSS variables and a
 * single requestAnimationFrame loop rather than scroll-linked libraries, so
 * the cinematic movement stays fluid on desktop while remaining calm on
 * mobile and for people who prefer reduced motion.
 */
export function CinematicMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section"));
    const interactiveElements = Array.from(
      document.querySelectorAll<HTMLElement>("main a, main button"),
    );

    root.classList.add("cinematic-motion-ready");
    sections.forEach((section, index) => {
      section.classList.add("cinematic-section");
      section.style.setProperty("--cinematic-index", String(index));
    });
    interactiveElements.forEach((element) => element.classList.add("cinematic-interaction"));

    if (prefersReducedMotion.matches) return;

    let frame = 0;
    let lastScrollY = window.scrollY;

    const updateMotion = () => {
      frame = 0;
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      root.style.setProperty("--site-scroll-progress", progress.toFixed(4));
      root.dataset.scrollDirection = window.scrollY >= lastScrollY ? "down" : "up";
      lastScrollY = window.scrollY;
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateMotion);
    };

    const onResize = () => onScroll();

    updateMotion();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (frame) window.cancelAnimationFrame(frame);
      root.classList.remove("cinematic-motion-ready");
      delete root.dataset.scrollDirection;
      root.style.removeProperty("--site-scroll-progress");
      sections.forEach((section) => {
        section.classList.remove("cinematic-section");
        section.style.removeProperty("--cinematic-index");
      });
      interactiveElements.forEach((element) => element.classList.remove("cinematic-interaction"));
    };
  }, []);

  return (
    <>
      <div className="cinematic-vignette" aria-hidden="true" />
      <div className="cinematic-progress" aria-hidden="true">
        <span />
      </div>
      <div className="cinematic-index" aria-hidden="true">SAHEETRIX / MOTION</div>
    </>
  );
}
