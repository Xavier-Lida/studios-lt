"use client";

import { useEffect, useRef } from "react";

// Écrit --py (px, clampé à [0, hauteur de section]) et --pp (progression 0-1)
// à chaque frame, plus --mx/--my (-1..1) au mouvement de souris (pointeur fin
// uniquement) ; les calques consomment ces variables en calc().
//
// La position de scroll est lue dans une boucle rAF, pas sur l'événement
// `scroll` : Lenis applique le défilement depuis sa propre boucle rAF, donc
// réagir à l'événement natif puis différer d'une frame de plus laissait le fond
// systématiquement en retard sur le texte (tremblement au scroll rapide).
// La boucle ne tourne que tant que la section est visible.
// Aucun listener si prefers-reduced-motion → tout figé à 0.
export function ParallaxStage({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    let raf = 0;
    let mx = 0;
    let my = 0;
    let lastY = -1;

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const max = el.offsetHeight || 1;
      // Clamp anti rubber-band iOS : un scrollY négatif ouvrirait un trou en bas.
      const y = Math.min(Math.max(window.scrollY, 0), max);
      if (y !== lastY) {
        lastY = y;
        el.style.setProperty("--py", `${y}px`);
        el.style.setProperty("--pp", (y / max).toFixed(4));
      }
      el.style.setProperty("--mx", mx.toFixed(3));
      el.style.setProperty("--my", my.toFixed(3));
    };

    const onMouseMove = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth) * 2 - 1;
      my = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const start = () => {
      if (raf) return;
      lastY = -1;
      raf = requestAnimationFrame(frame);
      if (finePointer.matches) {
        window.addEventListener("mousemove", onMouseMove, { passive: true });
      }
    };
    const stop = () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(raf);
      raf = 0;
      mx = 0;
      my = 0;
      el.style.setProperty("--py", "0px");
      el.style.setProperty("--pp", "0");
      el.style.setProperty("--mx", "0");
      el.style.setProperty("--my", "0");
    };

    // La boucle ne tourne que quand la scène est à l'écran.
    const io = new IntersectionObserver(
      ([entry]) => {
        if (media.matches) return;
        if (entry.isIntersecting) start();
        else stop();
      },
      { rootMargin: "100px" },
    );
    io.observe(el);

    const onChange = () => (media.matches ? stop() : start());
    media.addEventListener("change", onChange);
    return () => {
      io.disconnect();
      stop();
      media.removeEventListener("change", onChange);
    };
  }, []);

  return (
    <section ref={ref} className={className}>
      {children}
    </section>
  );
}
