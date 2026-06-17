"use client";

import { useEffect, useState } from "react";

export function RotatingText({
  phrases,
  interval = 2600,
  className,
}: {
  phrases: string[];
  interval?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, interval);
    return () => clearInterval(id);
  }, [phrases.length, interval]);

  return (
    <span className="mt-1 block min-h-[2.2em] overflow-hidden leading-[1.1] sm:mt-2 sm:min-h-[1.3em]">
      <span
        key={index}
        className={`inline-block animate-in fade-in slide-in-from-bottom-6 duration-500 ${className ?? ""}`}
      >
        {phrases[index]}
      </span>
    </span>
  );
}
