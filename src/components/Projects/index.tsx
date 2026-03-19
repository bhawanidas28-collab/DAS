"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { title: "Esports Brand Campaign", role: "Lead Editor", tag: "Commercial" },
  { title: "Indie Game Trailer", role: "Director & Edit", tag: "Gaming" },
  { title: "Doc Series Pilot", role: "DP & Editor", tag: "Documentary" },
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        }
      );
      const cardEls = cardsRef.current?.children;
      if (cardEls?.length) {
        gsap.fromTo(
          cardEls,
          { x: -80, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.2,
            ease: "power2.out",
            scrollTrigger: { trigger: cardsRef.current, start: "top 85%" },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative py-24 px-6 bg-[var(--bg-primary)]"
    >
      <div className="max-w-6xl mx-auto">
        <h2
          ref={titleRef}
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-12"
        >
          Projects / <span className="text-gradient-neon">Work</span>
        </h2>
        <div ref={cardsRef} className="space-y-8">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className="group relative flex flex-col md:flex-row gap-6 p-6 md:p-8 rounded-2xl glass border border-[var(--border)] hover:border-neon-blue/50 dark:hover:border-neon-blue/50 transition-all duration-500 overflow-hidden"
            >
              <div className="md:w-2/5 aspect-video rounded-xl bg-gradient-to-br from-dark-card to-dark-border dark:from-dark-card dark:to-dark-border flex items-center justify-center shrink-0">
                <span className="text-4xl opacity-40">🎬</span>
              </div>
              <div className="flex-1 flex flex-col justify-center">
                <span className="text-xs uppercase tracking-wider text-neon-blue dark:text-neon-blue font-display mb-1">
                  {p.tag}
                </span>
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  {p.title}
                </h3>
                <p className="text-[var(--text-secondary)] font-body mt-1">{p.role}</p>
                <button
                  type="button"
                  className="mt-4 inline-flex items-center gap-2 text-neon-blue dark:text-neon-blue font-display font-semibold hover:underline"
                >
                  View case study →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
