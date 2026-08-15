"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

// Fond du hero : la scène complète (temple grec). Le poster (image LCP) est
// toujours rendu, la vidéo ne se monte qu'après vérification côté client
// (reduced-motion, économie de données).
export function HeroSkyVideo() {
  const [showVideo, setShowVideo] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    type ConnectionInfo = { saveData?: boolean; effectiveType?: string };
    const connection = (
      navigator as Navigator & { connection?: ConnectionInfo }
    ).connection;
    const slow =
      connection?.saveData === true ||
      connection?.effectiveType === "2g" ||
      connection?.effectiveType === "slow-2g";
    if (!reducedMotion && !slow) setShowVideo(true);
  }, []);

  return (
    <div className="relative size-full" aria-hidden="true">
      <Image
        src="/hero/poster.webp"
        alt=""
        fill
        sizes="100vw"
        preload
        className="object-cover object-[55%_62%] sm:object-center"
      />
      {showVideo && (
        <video
          className={`absolute inset-0 size-full object-cover object-[55%_62%] transition-opacity duration-700 sm:object-center ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/hero/poster.webp"
          tabIndex={-1}
          onCanPlay={() => setLoaded(true)}
        >
          <source src="/hero/hero.webm" type="video/webm" />
          <source src="/hero/hero.mp4" type="video/mp4" />
        </video>
      )}
    </div>
  );
}
