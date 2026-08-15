"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/site/logo";
import { BOOKING_LINK_PROPS, BOOKING_URL } from "@/lib/booking";

// Hrefs préfixés de « / » pour que la navigation fonctionne aussi depuis les autres pages (ex. /formation).
const navLinks = [
  { href: "/#services", label: "Services" },
  { href: "/#projets", label: "Projets" },
  // { href: "/#clients", label: "Clients" }, // masqué temporairement avec la section témoignages
  { href: "/#equipe", label: "Équipe" },
  { href: "/formation", label: "Formation" },
];

// Navbar en capsule flottante (référence bridge) : liens + CTA sombre dans une
// pilule blanche centrée ; le logo garde sa propre capsule une fois la page défilée.
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6 pt-4">
        <Link
          href="/"
          aria-label="Studios LT, accueil"
          className={`flex items-center gap-2.5 rounded-full px-3 py-1.5 font-medium tracking-tight transition-colors duration-300 ${
            scrolled || open ? "bg-card/90 shadow-lg shadow-black/5 backdrop-blur-md" : ""
          }`}
        >
          <Logo className="h-7 w-auto text-foreground" />
          <span className="text-lg">
            Studios&nbsp;<span className="text-brand">LT</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full bg-card/90 p-1.5 pl-2 shadow-lg shadow-black/5 backdrop-blur-md md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={BOOKING_URL}
            {...BOOKING_LINK_PROPS}
            /* /rendez-vous redirige hors du site : précharger ne ferait que
               déclencher la redirection pour rien. */
            prefetch={false}
            className="ml-1 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-foreground/90"
          >
            Planifier un appel
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-full bg-card/90 p-2 text-foreground shadow-lg shadow-black/5 backdrop-blur-md md:hidden"
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <div className="mx-6 mt-2 rounded-2xl bg-card shadow-xl shadow-black/10 md:hidden">
          <nav className="flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={BOOKING_URL}
              {...BOOKING_LINK_PROPS}
              prefetch={false}
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-foreground px-4 py-2.5 text-center text-sm font-medium text-white transition-colors hover:bg-foreground/90"
            >
              Planifier un appel
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
