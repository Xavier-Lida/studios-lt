import Link from "next/link";
import { ArrowRight, GraduationCap, Sparkles, Wrench, Users } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";

// Renvoi vers /formation depuis l'accueil. On ne redit pas le contenu de la
// page : quatre thèmes en une ligne chacun, puis le lien.
const themes = [
  { icon: Sparkles, label: "Intégrer l'IA à vos processus" },
  { icon: Wrench, label: "Automatiser vos tâches répétitives" },
  { icon: GraduationCap, label: "Choisir les bons outils" },
  { icon: Users, label: "Embarquer votre équipe" },
];

export function FormationTeaser() {
  return (
    <section id="formation" className="bg-muted/30 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="Formation"
          subtitle="On partage ce qu'on apprend sur le terrain, sans jargon."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <ul className="grid gap-4 sm:grid-cols-2">
              {themes.map((theme) => (
                <li key={theme.label} className="flex items-start gap-3">
                  <div className="grid size-10 shrink-0 place-items-center rounded-md border border-border bg-background text-brand">
                    <theme.icon className="size-5" />
                  </div>
                  <span className="pt-2 text-sm leading-snug">
                    {theme.label}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <p className="text-muted-foreground">
              Des capsules courtes et un appel éducatif gratuit pour comprendre
              les nouvelles technologies et les mettre au service de votre
              entreprise. Aucun engagement, aucune vente déguisée.
            </p>
            <Link
              href="/formation"
              className="mt-8 inline-flex h-12 items-center gap-2.5 rounded-xl bg-foreground px-6 text-base font-medium text-white transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              Découvrir la formation
              <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
