"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import gsap from "gsap";

interface MagneticButtonProps {
  href: string;
  variant?: "primary" | "secondary";
  children: React.ReactNode;
}

export default function MagneticButton({ href, variant = "primary", children }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [hover, setHover] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.3;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.3;
    gsap.to(ref.current, { x, y, duration: 0.3, ease: "power2.out" });
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.5)" });
    setHover(false);
  };

  const handleMouseEnter = () => setHover(true);

  const base =
    "inline-block px-8 py-4 rounded-lg font-display font-semibold text-lg transition-all duration-300 ";
  const primary =
    "bg-gradient-to-r from-neon-blue to-neon-purple text-white shadow-neon-blue hover:shadow-neon-purple hover:scale-105 dark:shadow-neon-blue dark:hover:shadow-neon-purple";
  const secondary =
    "glass border border-neon-blue/50 text-neon-blue dark:text-neon-blue hover:bg-neon-blue/10 hover:border-neon-blue";

  return (
    <Link
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      className={`${base} ${variant === "primary" ? primary : secondary} ${hover ? "shadow-glow dark:shadow-glow" : ""}`}
    >
      {children}
    </Link>
  );
}
