"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/site/logo";
import { BOOKING_LINK_PROPS, BOOKING_URL } from "@/lib/booking";

// Hrefs préfixés de « / » pour que la navigation fonctionne aussi depuis les
// autres pages (ex. /formation).
// L'ordre suit celui de la page. Attention : « Formation » mène à la page
// /formation, pas à la section teaser du même nom — les deux ne pointent pas
// au même endroit, et c'est voulu.
const navLinks = [
  { href: "/formation", label: "Formation" },
  { href: "/#projets", label: "Projets" },
  { href: "/#equipe", label: "Équipe" },
  { href: "/#services", label: "Services" },
];

// Barre simple sur filet bas. La capsule flottante et son état « scrolled »
// ont disparu : plus de listener de défilement, le composant reste client
// uniquement pour le menu mobile.
export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
        <Link
          href="/"
          aria-label="Studios LT, accueil"
          className="flex items-center gap-2.5 font-medium tracking-tight"
        >
          <Logo className="h-6 w-auto text-foreground" />
          <span className="text-base">
            Studios&nbsp;<span className="text-brand">LT</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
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
            className="inline-flex h-9 items-center rounded-lg bg-foreground px-4 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
          >
            Planifier un appel
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 p-2 text-foreground md:hidden"
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-border px-6 py-4 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={BOOKING_URL}
            {...BOOKING_LINK_PROPS}
            prefetch={false}
            onClick={() => setOpen(false)}
            className="mt-3 inline-flex h-11 items-center justify-center rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
          >
            Planifier un appel
          </Link>
        </nav>
      )}
    </header>
  );
}
