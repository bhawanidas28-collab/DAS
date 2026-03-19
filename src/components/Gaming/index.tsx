"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const cards = [
  { title: "Highlight Reels", stat: "500+", desc: "Clips that hit", gradient: "from-neon-blue to-neon-cyan" },
  { title: "Stream Hours", stat: "2K+", desc: "Live experience", gradient: "from-neon-purple to-neon-pink" },
  { title: "Ranked Grind", stat: "Top 1%", desc: "Competitive edge", gradient: "from-neon-pink to-neon-blue" },
];

export default function Gaming() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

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
      const listEls = listRef.current?.children;
      if (listEls?.length) {
        gsap.fromTo(
          listEls,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.15,
            ease: "power2.out",
            scrollTrigger: { trigger: listRef.current, start: "top 85%" },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="gaming"
      className="relative py-24 px-6 bg-[var(--bg-primary)]"
    >
      <div className="max-w-6xl mx-auto">
        <h2
          ref={titleRef}
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-12"
        >
          Gaming <span className="text-gradient-neon">Highlights</span>
        </h2>
        <div ref={listRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div
              key={card.title}
              className="group relative p-6 rounded-xl glass border border-[var(--border)] hover:border-neon-blue/50 dark:hover:border-neon-blue/50 transition-all duration-500 hover:shadow-neon-blue hover:-translate-y-2"
            >
              <div
                className={`absolute inset-0 rounded-xl bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
              />
              <p className="font-display text-sm uppercase tracking-wider text-neon-blue dark:text-neon-blue mb-2">
                {card.title}
              </p>
              <p className="font-display text-4xl font-bold text-[var(--text-primary)]">
                {card.stat}
              </p>
              <p className="text-[var(--text-secondary)] font-body mt-1">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
