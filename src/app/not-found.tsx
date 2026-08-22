import Link from "next/link";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { BOOKING_URL } from "@/lib/booking";
import { services } from "@/lib/services";

// Page 404 du site. À la racine de `app`, ce fichier sert DEUX cas : les appels
// à `notFound()` depuis un segment, et surtout toute URL qui ne correspond à
// aucune route.
//
// Ne pas retenter le `global-not-found.tsx` de Next 16 : il donnerait un vrai
// titre d'onglet (not-found.tsx n'accepte pas d'export `metadata`), mais il rend
// son propre <html>/<body> et court-circuite le layout racine. Le routeur client
// se retrouve alors sans arbre où rendre la page suivante : tous les liens de la
// 404 — header, logo, boutons — changeaient l'URL sans rien afficher d'autre, et
// la page devenait un cul-de-sac. Un titre d'onglet ne vaut pas ça.
//
// Le titre reste donc celui du layout racine. Sans conséquence pour le
// référencement : Next pose de lui-même un `<meta name="robots" content="noindex">`
// sur les réponses 404.

// Les portes de sortie, dans l'ordre où elles ont des chances de servir. Les
// quatre services viennent de la même source que le footer : aucun libellé à
// tenir à jour en double.
const sorties = [
  ...services.map((service) => ({
    label: service.title,
    href: `/#${service.slug}`,
  })),
  { label: "Projets", href: "/#projets" },
  { label: "Formation", href: "/formation" },
  { label: "Contact", href: "/#contact" },
];

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="border-b border-border">
          <div className="mx-auto max-w-3xl px-6 py-24 sm:py-28">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Erreur 404
            </p>
            <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              Cette page n&apos;existe pas
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Le lien est peut-être brisé, ou la page a changé d&apos;adresse
              depuis. Rien n&apos;est perdu : voici par où repartir.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                Retour à l&apos;accueil
              </Link>
              <Link
                href={BOOKING_URL}
                className="inline-flex h-11 items-center justify-center rounded-lg border border-border px-5 text-sm font-medium transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                Prendre rendez-vous
              </Link>
            </div>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
            <h2 className="text-xl font-semibold tracking-tight">
              Ce que vous cherchiez, peut-être
            </h2>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {sorties.map((sortie) => (
                <li key={sortie.href}>
                  <Link
                    href={sortie.href}
                    className="text-base text-muted-foreground underline underline-offset-4 transition-colors hover:text-brand"
                  >
                    {sortie.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-sm leading-relaxed text-muted-foreground">
              Si vous êtes arrivé ici depuis un lien de Studios&nbsp;LT, écrivez-nous à{" "}
              <a
                href="mailto:guillaume@studioslt.com"
                className="text-foreground underline underline-offset-4 transition-colors hover:text-brand"
              >
                guillaume@studioslt.com
              </a>{" "}
              : on va le réparer.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
