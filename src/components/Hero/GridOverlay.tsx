"use client";

export default function GridOverlay() {
  const lines = 20;
  const cols = 20;

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.15] dark:opacity-[0.08]"
      aria-hidden
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, var(--border) 1px, transparent 1px),
            linear-gradient(to bottom, var(--border) 1px, transparent 1px)
          `,
          backgroundSize: `${100 / cols}vw ${100 / lines}vh`,
        }}
      />
    </div>
  );
}
