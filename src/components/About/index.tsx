"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const skills = [
  { name: "Video Editing", level: 95, color: "from-neon-blue to-neon-cyan" },
  { name: "Videography", level: 90, color: "from-neon-purple to-neon-pink" },
  { name: "Motion Graphics", level: 85, color: "from-neon-pink to-neon-blue" },
  { name: "Gaming & Streaming", level: 92, color: "from-neon-cyan to-neon-purple" },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const barsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
        }
      );
      gsap.fromTo(
        textRef.current,
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
          delay: 0.2,
        }
      );
      barsRef.current.forEach((bar, i) => {
        if (!bar) return;
        const fill = bar.querySelector(".skill-fill");
        if (!fill) return;
        gsap.fromTo(
          fill,
          { width: "0%" },
          {
            width: `${skills[i].level}%`,
            duration: 1.2,
            ease: "power2.out",
            scrollTrigger: { trigger: bar, start: "top 90%" },
            delay: 0.1 * i,
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-24 px-6 bg-[var(--bg-secondary)]"
    >
      <div className="max-w-4xl mx-auto">
        <h2
          ref={titleRef}
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-8"
        >
          About <span className="text-gradient-neon">Me</span>
        </h2>
        <p ref={textRef} className="text-lg text-[var(--text-secondary)] font-body leading-relaxed mb-12">
          I blend competitive gaming, cinematic videography, and professional editing into one
          workflow. From montages that go viral to brand films that convert — I build experiences
          that feel immersive and premium.
        </p>
        <div className="space-y-6">
          {skills.map((skill, i) => (
            <div
              key={skill.name}
              ref={(el) => { barsRef.current[i] = el; }}
              className="skill-bar"
            >
              <div className="flex justify-between mb-2">
                <span className="font-display font-semibold text-[var(--text-primary)]">
                  {skill.name}
                </span>
                <span className="text-neon-blue dark:text-neon-blue font-body">{skill.level}%</span>
              </div>
              <div className="h-2 rounded-full bg-[var(--bg-card)] overflow-hidden border border-[var(--border)]">
                <div
                  className={`skill-fill h-full rounded-full bg-gradient-to-r ${skill.color} transition-shadow duration-300 dark:shadow-neon-blue`}
                  style={{ width: 0 }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
