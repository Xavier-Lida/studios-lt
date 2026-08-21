import Link from "next/link";
import { Logo } from "@/components/site/logo";
import { services } from "@/lib/services";

// Hrefs préfixés de « / » pour que la navigation fonctionne aussi depuis les autres pages (ex. /formation).
const columns = [
  {
    title: "Services",
    // Chaque libellé mène à son propre bloc. Ils pointaient tous vers
    // /#services : quatre intitulés différents pour une seule destination.
    links: services.map((service) => ({
      label: service.title,
      href: `/#${service.slug}`,
    })),
  },
  {
    title: "Studio",
    links: [
      // { label: "Clients", href: "/#clients" }, // masqué temporairement avec la section témoignages
      { label: "Projets", href: "/#projets" },
      { label: "Formation", href: "/formation" },
      { label: "Contact", href: "/#contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="py-12">
      <div className="mx-auto max-w-5xl px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link
              href="/"
              aria-label="Studios LT, accueil"
              className="flex items-center gap-2.5 font-medium tracking-tight"
            >
              <Logo className="h-7 w-auto text-foreground" />
              <span className="text-lg">
                Studios&nbsp;<span className="text-brand">LT</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Studio de conception québécois. Des produits numériques sur mesure
              : sites web, plateformes SaaS et applications.
            </p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold">{column.title}</h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Studios LT. Tous droits réservés.</p>
          <Link
            href="/confidentialite"
            className="transition-colors hover:text-foreground"
          >
            Politique de confidentialité
          </Link>
        </div>
      </div>
    </footer>
  );
}
