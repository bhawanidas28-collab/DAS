"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import HeroBackground from "./HeroBackground";
import GridOverlay from "./GridOverlay";
import MagneticButton from "../ui/MagneticButton";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.3 }
      );
      gsap.fromTo(
        subRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.6 }
      );
      gsap.fromTo(
        ctaRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.9 }
      );
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
    >
      <HeroBackground />
      <GridOverlay />
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <h1
          ref={titleRef}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-[var(--text-primary)]"
        >
          <span className="text-gradient-neon">I Create</span> Cinematic
          <br />
          Experiences & Dominate
          <br />
          <span className="text-gradient-neon">Digital Worlds</span>
        </h1>
        <p
          ref={subRef}
          className="mt-6 text-lg sm:text-xl text-[var(--text-secondary)] font-body max-w-2xl mx-auto"
        >
          Gamer · Videographer · Video Editor — Crafting visuals that hit different.
        </p>
        <div ref={ctaRef} className="mt-10 flex flex-wrap gap-4 justify-center">
          <MagneticButton href="#work" variant="primary">
            View Work
          </MagneticButton>
          <MagneticButton href="#contact" variant="secondary">
            Get in Touch
          </MagneticButton>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <a href="#about" className="text-[var(--text-secondary)] hover:text-neon-blue transition-colors" aria-label="Scroll to about">
          ↓
        </a>
      </div>
    </section>
  );
}
