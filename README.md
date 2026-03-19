# DAS Portfolio

Futuristic, high-performance portfolio for a multi-disciplinary creator (gamer, videographer, video editor). Built with **Next.js 14**, **Tailwind CSS**, and **GSAP**.

## Features

- **Dark-first design** with optional light mode toggle (smooth transition)
- **Cyberpunk / esports UI**: deep blacks, neon accents (blue, purple, pink), glassmorphism, glowing elements
- **GSAP animations**: hero text reveal, scroll-triggered section animations, magnetic CTA buttons, floating cards
- **Sections**: Hero, About (animated skill bars), Gaming highlights, Videography grid with fullscreen preview, Projects (case studies), Contact form + socials
- **Responsive** layout and **performance-conscious** structure

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Tech stack

- Next.js 14 (App Router)
- Tailwind CSS (custom theme: neon colors, fonts, shadows)
- GSAP + ScrollTrigger
- TypeScript

## Customization

- **Content**: Edit copy in each section component under `src/components/`.
- **Videos**: Replace Videography placeholders with real thumbnails and embed URLs.
- **Theme**: Tweak `tailwind.config.ts` and `src/app/globals.css` (CSS variables) for colors and fonts.
