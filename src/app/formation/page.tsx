import type { Metadata } from "next";
import {
  ArrowRight,
  Bot,
  CalendarClock,
  Compass,
  GraduationCap,
  MessageSquare,
  ShieldCheck,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { FormationVideos } from "@/components/site/formation-videos";

export const metadata: Metadata = {
  title: "Formation",
  description:
    "Apprenez à intégrer et maîtriser les nouvelles technologies dans votre entreprise : capsules vidéo et appel éducatif gratuit avec Studios LT.",
};

const BOOKING_EDU_URL = "https://calendar.app.google/MqU8SmhgQpRhZqxk8";

// Section capsules vidéo masquée en attendant les vidéos (réactiver en repassant à true).
const showVideos = false;

type Theme = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const themes: Theme[] = [
  {
    icon: Bot,
    title: "Intégrer l'IA à vos processus",
    description:
      "Comprendre concrètement où l'IA peut vous faire gagner du temps et comment l'adopter sans risque pour vos opérations.",
  },
  {
    icon: Workflow,
    title: "Automatiser vos tâches répétitives",
    description:
      "Repérer les tâches manuelles qui vous coûtent cher et les automatiser progressivement, un flux de travail à la fois.",
  },
  {
    icon: Compass,
    title: "Choisir les bons outils",
    description:
      "Évaluer les technologies avec une méthode simple, éviter les modes passagères et investir là où ça compte vraiment.",
  },
  {
    icon: Users,
    title: "Embarquer votre équipe",
    description:
      "Former vos gens et intégrer les nouveaux outils dans le quotidien, pour que le changement tienne dans le temps.",
  },
];

const reassurances = [
  {
    icon: GraduationCap,
    title: "100 % éducatif",
    text: "Pas de pitch de vente : on répond à vos questions sur les technos et votre réalité d'affaires.",
  },
  {
    icon: ShieldCheck,
    title: "Gratuit et sans engagement",
    text: "Vous repartez avec des pistes concrètes, que vous travailliez avec nous ou non.",
  },
  {
    icon: MessageSquare,
    title: "On parle votre langue",
    text: "Des explications claires, sans jargon technique.",
  },
];

export default function FormationPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        {/* En-tête de page */}
        <section>
          <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Formation · Studios LT
            </p>

            <h1 className="mt-6 max-w-4xl text-4xl font-normal leading-[1.1] sm:text-6xl">
              Maîtrisez les nouvelles technologies dans votre entreprise
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              L&apos;IA, l&apos;automatisation, les nouveaux outils : ça bouge
              vite, et c&apos;est normal de ne pas savoir par où commencer. On
              partage ce qu&apos;on apprend sur le terrain pour vous aider à
              intégrer ces technologies intelligemment, sans jargon et sans
              pression.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button
                render={
                  <a
                    href={BOOKING_EDU_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                nativeButton={false}
                size="lg"
                className="bg-brand text-brand-foreground hover:bg-brand/90"
              >
                <CalendarClock className="size-4" />
                Réserver un appel éducatif gratuit
              </Button>
              <Button
                render={<a href="#themes" />}
                nativeButton={false}
                size="lg"
                variant="outline"
              >
                Voir les thèmes abordés
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </div>
        </section>

        {/* Thèmes abordés */}
        <section id="themes" className="py-24">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeading
              title="Les thèmes abordés"
              subtitle="Des sujets concrets, ancrés dans la réalité des PME québécoises."
            />

            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {themes.map((theme, index) => (
                <Reveal key={theme.title} delay={index * 80} className="relative">
                  <div className="grid size-11 place-items-center rounded-md border border-border bg-background text-foreground">
                    <theme.icon className="size-5" />
                  </div>
                  <div className="mt-5 flex items-center gap-2">
                    <span className="font-mono text-sm text-brand">
                      0{index + 1}
                    </span>
                    <h3 className="text-lg font-medium">{theme.title}</h3>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {theme.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {showVideos && <FormationVideos />}

        {/* Appel éducatif gratuit */}
        <section className="bg-muted/30 py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
              <Reveal>
                <h2 className="font-hero text-3xl font-medium tracking-tight text-heading sm:text-4xl">
                  Appel éducatif
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Vous vous demandez si l&apos;IA ou l&apos;automatisation
                  pourrait aider votre entreprise ? On prend le temps de
                  regarder votre situation et de répondre à vos questions. C&apos;est
                  éducatif, pas commercial.
                </p>

                <div className="mt-8">
                  <Button
                    render={
                      <a
                        href={BOOKING_EDU_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                      />
                    }
                    nativeButton={false}
                    size="lg"
                    className="bg-brand text-brand-foreground hover:bg-brand/90"
                  >
                    <CalendarClock className="size-4" />
                    Réserver un appel éducatif gratuit
                  </Button>
                  <p className="mt-3 text-xs text-muted-foreground">
                    Gratuit et sans engagement. On répond à vos questions, c&apos;est
                    tout.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <ul className="space-y-6">
                  {reassurances.map((item) => (
                    <li key={item.title} className="flex gap-4">
                      <div className="grid size-10 shrink-0 place-items-center rounded-md border border-border bg-background text-foreground">
                        <item.icon className="size-5" />
                      </div>
                      <div>
                        <div className="font-medium">{item.title}</div>
                        <div className="text-sm text-muted-foreground">
                          {item.text}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
