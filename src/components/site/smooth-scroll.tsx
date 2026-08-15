"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Scroll personnalisé : inertie douce, aucun rebond élastique (les événements
// molette sont interceptés, le navigateur ne voit jamais de dépassement) et
// ancres animées. Désactivé si l'utilisateur préfère réduire les animations.
export function SmoothScroll() {
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
      // Sur tactile, le scroll natif reste plus agréable et plus fiable.
      syncTouch: false,
      touchMultiplier: 1,
      // Aucun dépassement : Lenis clampe et le navigateur ne voit pas de
      // scroll résiduel, donc pas de rebond élastique.
      overscroll: false,
    });

    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    // Ancres internes (#services, #contact…) animées par Lenis.
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement)?.closest?.("a");
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href) return;
      const hash = href.startsWith("#")
        ? href
        : href.startsWith("/#") && window.location.pathname === "/"
          ? href.slice(1)
          : null;
      if (!hash || hash === "#") return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { offset: -80 });
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);

  return null;
}
