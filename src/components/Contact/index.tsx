"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const socials = [
  { name: "YouTube", href: "#", icon: "▶" },
  { name: "Twitch", href: "#", icon: "◉" },
  { name: "Twitter", href: "#", icon: "𝕏" },
  { name: "Instagram", href: "#", icon: "◇" },
  { name: "LinkedIn", href: "#", icon: "in" },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);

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
      gsap.fromTo(
        formRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
          delay: 0.2,
        }
      );
      const socialEls = socialsRef.current?.children;
      if (socialEls?.length) {
        gsap.fromTo(
          socialEls,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.08,
            scrollTrigger: { trigger: socialsRef.current, start: "top 90%" },
            delay: 0.4,
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-24 px-6 bg-[var(--bg-secondary)]"
    >
      <div className="max-w-2xl mx-auto text-center">
        <h2
          ref={titleRef}
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-4"
        >
          Get in <span className="text-gradient-neon">Touch</span>
        </h2>
        <p className="text-[var(--text-secondary)] font-body mb-10">
          Collabs, projects, or just say hi.
        </p>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="space-y-4 text-left mb-12"
        >
          <div>
            <label htmlFor="name" className="block text-sm font-display font-semibold text-[var(--text-primary)] mb-1">
              Name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              required
              className="w-full px-4 py-3 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-neon-blue/50 focus:border-neon-blue/50 transition-all"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-display font-semibold text-[var(--text-primary)] mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              required
              className="w-full px-4 py-3 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-neon-blue/50 focus:border-neon-blue/50 transition-all"
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-display font-semibold text-[var(--text-primary)] mb-1">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              className="w-full px-4 py-3 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-neon-blue/50 focus:border-neon-blue/50 transition-all resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full py-4 rounded-lg font-display font-semibold bg-gradient-to-r from-neon-blue to-neon-purple text-white hover:shadow-neon-blue dark:hover:shadow-neon-blue transition-all duration-300"
          >
            {submitted ? "Sent ✓" : "Send Message"}
          </button>
        </form>

        <div ref={socialsRef} className="flex flex-wrap justify-center gap-4">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full glass border border-[var(--border)] flex items-center justify-center text-xl text-[var(--text-secondary)] hover:text-neon-blue dark:hover:text-neon-blue hover:border-neon-blue/50 hover:shadow-neon-blue transition-all duration-300"
              aria-label={s.name}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
