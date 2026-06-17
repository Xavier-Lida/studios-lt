"use client";

import { useRef, useState } from "react";

const REST = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)";

export function TiltCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState(REST);

  function prefersReducedMotion() {
    return (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 → 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    const max = 6; // degrés d'inclinaison
    setTransform(
      `perspective(900px) rotateY(${px * max}deg) rotateX(${-py * max}deg) translateY(-6px)`,
    );
  }

  function handleLeave() {
    setTransform(REST);
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ transform }}
      className={`group transition-transform duration-300 ease-out [transform-style:preserve-3d] motion-reduce:!transform-none ${
        className ?? ""
      }`}
    >
      {children}
    </div>
  );
}
