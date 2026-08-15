import Link from "next/link";
import { SectionHeading } from "@/components/site/section-heading";

// Renvoi vers /formation depuis l'accueil. On ne redit pas le contenu de la
// page : quatre thèmes en une ligne chacun, puis le lien.
const themes = [
  "Intégrer l'IA à vos processus",
  "Automatiser vos tâches répétitives",
  "Choisir les bons outils",
  "Embarquer votre équipe",
];

export function FormationTeaser() {
  return (
    <section id="formation" className="scroll-mt-20 border-b border-border">
      <div className="reveal-on-scroll mx-auto max-w-5xl px-6 py-20">
        <SectionHeading
          title="Formation"
          subtitle="On partage ce qu'on apprend sur le terrain, sans jargon."
        />

        <div className="mt-12 grid gap-10 sm:grid-cols-2 sm:gap-16">
          <ul className="space-y-3 text-sm">
            {themes.map((theme) => (
              <li key={theme} className="flex gap-3">
                <span aria-hidden className="text-brand">
                  —
                </span>
                {theme}
              </li>
            ))}
          </ul>

          <div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Des capsules courtes et un appel éducatif gratuit pour comprendre
              les nouvelles technologies et les mettre au service de votre
              entreprise. Aucun engagement, aucune vente déguisée.
            </p>
            <Link
              href="/formation"
              className="mt-6 inline-flex h-11 items-center rounded-lg border border-border px-5 text-sm font-medium transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              Découvrir la formation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
