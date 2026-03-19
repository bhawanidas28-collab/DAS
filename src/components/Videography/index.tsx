"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const videos = [
  { id: "1", title: "Brand Film", tag: "Commercial", thumb: "/api/placeholder/400/240" },
  { id: "2", title: "Montage", tag: "Gaming", thumb: "/api/placeholder/400/240" },
  { id: "3", title: "Documentary", tag: "Doc", thumb: "/api/placeholder/400/240" },
  { id: "4", title: "Music Video", tag: "Music", thumb: "/api/placeholder/400/240" },
  { id: "5", title: "Event Recap", tag: "Event", thumb: "/api/placeholder/400/240" },
  { id: "6", title: "Short Film", tag: "Narrative", thumb: "/api/placeholder/400/240" },
];

export default function Videography() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [fullscreen, setFullscreen] = useState<string | null>(null);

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
      const gridEls = gridRef.current?.children;
      if (gridEls?.length) {
        gsap.fromTo(
          gridEls,
          { scale: 0.9, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: "back.out(1.2)",
            scrollTrigger: { trigger: gridRef.current, start: "top 85%" },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="videography"
      className="relative py-24 px-6 bg-[var(--bg-secondary)]"
    >
      <div className="max-w-6xl mx-auto">
        <h2
          ref={titleRef}
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-[var(--text-primary)] mb-12"
        >
          Videography & <span className="text-gradient-neon">Editing</span>
        </h2>
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {videos.map((v) => (
            <div
              key={v.id}
              className="group relative aspect-video rounded-xl overflow-hidden glass border border-[var(--border)] cursor-pointer hover:border-neon-purple/50 dark:hover:border-neon-purple/50 transition-all duration-500 hover:shadow-neon-purple hover:scale-[1.02]"
              onClick={() => setFullscreen(v.id)}
              onKeyDown={(e) => e.key === "Enter" && setFullscreen(v.id)}
              role="button"
              tabIndex={0}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-dark-card to-dark-border dark:from-dark-card dark:to-dark-border flex items-center justify-center">
                <span className="text-6xl opacity-50">▶</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 transition-transform">
                <span className="text-xs uppercase tracking-wider text-neon-purple dark:text-neon-purple">
                  {v.tag}
                </span>
                <p className="font-display font-semibold text-white">{v.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {fullscreen && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setFullscreen(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Video player"
        >
          <button
            type="button"
            className="absolute top-4 right-4 text-white text-2xl z-10 hover:text-neon-blue"
            onClick={() => setFullscreen(null)}
          >
            ×
          </button>
          <div
            className="relative w-full max-w-4xl aspect-video bg-dark-card rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute inset-0 flex items-center justify-center text-[var(--text-secondary)]">
              Video player placeholder — link your embed or source here.
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
