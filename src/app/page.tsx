"use client";

import { useEffect } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Gaming from "@/components/Gaming";
import Videography from "@/components/Videography";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import SmoothScroll from "@/components/ui/SmoothScroll";

export default function Home() {
  useEffect(() => {
    const handleLoad = () => {
      window.dispatchEvent(new Event("scroll"));
    };
    window.addEventListener("load", handleLoad);
    return () => window.removeEventListener("load", handleLoad);
  }, []);

  return (
    <SmoothScroll>
      <Nav />
      <main>
        <Hero />
        <About />
        <Gaming />
        <Videography />
        <Projects />
        <Contact />
      </main>
    </SmoothScroll>
  );
}
