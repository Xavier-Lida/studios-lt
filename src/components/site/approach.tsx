import { Compass, PenTool, Code2, Rocket } from "lucide-react";
import { Reveal } from "@/components/site/reveal";

const steps = [
  {
    icon: Compass,
    title: "Découverte",
    description:
      "On clarifie vos objectifs, vos utilisateurs et vos contraintes pour définir le bon périmètre.",
  },
  {
    icon: PenTool,
    title: "Design",
    description:
      "Maquettes et prototypes interactifs pour valider l'expérience avant d'écrire une ligne de code.",
  },
  {
    icon: Code2,
    title: "Développement",
    description:
      "On construit par itérations courtes, avec des démos régulières et un code propre et testé.",
  },
  {
    icon: Rocket,
    title: "Lancement",
    description:
      "Mise en production, suivi des performances et améliorations continues après le lancement.",
  },
];

export function Approach() {
  return (
    <section id="approche" className="border-t border-border bg-muted/30 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand">
            Notre approche
          </p>
          <h2 className="mt-4 text-3xl font-normal sm:text-4xl">
            Une méthode claire, des résultats concrets
          </h2>
          <p className="mt-4 text-muted-foreground">
            Un processus éprouvé qui garde le projet transparent, prévisible et
            aligné sur vos objectifs.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 80} className="relative">
              <div className="grid size-11 place-items-center rounded-md border border-border bg-background text-foreground">
                <step.icon className="size-5" />
              </div>
              <div className="mt-5 flex items-center gap-2">
                <span className="font-mono text-sm text-brand">
                  0{index + 1}
                </span>
                <h3 className="text-lg font-medium">{step.title}</h3>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
