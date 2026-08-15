import type { Metadata } from "next";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { SectionHeading } from "@/components/site/section-heading";

export const metadata: Metadata = {
  title: "Formation",
  description:
    "Apprenez à intégrer et maîtriser les nouvelles technologies dans votre entreprise : capsules vidéo et appel éducatif gratuit avec Studios LT.",
};

// Lien de réservation distinct du booking commercial : cet appel-là est éducatif.
const BOOKING_EDU_URL = "https://calendar.app.google/MqU8SmhgQpRhZqxk8";

const themes = [
  {
    title: "Intégrer l'IA à vos processus",
    description:
      "Comprendre concrètement où l'IA peut vous faire gagner du temps et comment l'adopter sans risque pour vos opérations.",
  },
  {
    title: "Automatiser vos tâches répétitives",
    description:
      "Repérer les tâches manuelles qui vous coûtent cher et les automatiser progressivement, un flux de travail à la fois.",
  },
  {
    title: "Choisir les bons outils",
    description:
      "Évaluer les technologies avec une méthode simple, éviter les modes passagères et investir là où ça compte vraiment.",
  },
  {
    title: "Embarquer votre équipe",
    description:
      "Former vos gens et intégrer les nouveaux outils dans le quotidien, pour que le changement tienne dans le temps.",
  },
];

const reassurances = [
  {
    title: "100 % éducatif",
    text: "Pas de pitch de vente : on répond à vos questions sur les technos et votre réalité d'affaires.",
  },
  {
    title: "Gratuit et sans engagement",
    text: "Vous repartez avec des pistes concrètes, que vous travailliez avec nous ou non.",
  },
  {
    title: "On parle votre langue",
    text: "Des explications claires, sans jargon technique.",
  },
];

export default function FormationPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="border-b border-border">
          <div className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Formation · Studios LT
            </p>

            <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              Maîtrisez les nouvelles technologies dans votre entreprise
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              L&apos;IA, l&apos;automatisation, les nouveaux outils : ça bouge
              vite, et c&apos;est normal de ne pas savoir par où commencer. On
              partage ce qu&apos;on apprend sur le terrain pour vous aider à
              intégrer ces technologies intelligemment, sans jargon et sans
              pression.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={BOOKING_EDU_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                Réserver un appel éducatif gratuit
              </a>
              <a
                href="#themes"
                className="inline-flex h-11 items-center justify-center rounded-lg border border-border px-5 text-sm font-medium transition-colors hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                Voir les thèmes abordés
              </a>
            </div>
          </div>
        </section>

        <section id="themes" className="scroll-mt-20 border-b border-border">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <SectionHeading
              title="Les thèmes abordés"
              subtitle="Des sujets concrets, ancrés dans la réalité des PME québécoises."
            />

            <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {themes.map((theme, index) => (
                <div key={theme.title}>
                  <span className="text-sm tabular-nums text-brand">
                    0{index + 1}
                  </span>
                  <h3 className="mt-2 text-base font-semibold">{theme.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {theme.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-5xl px-6 py-20">
            <div className="grid items-start gap-12 sm:grid-cols-2 sm:gap-16">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  Appel éducatif
                </h2>
                <p className="mt-3 text-base text-muted-foreground">
                  Vous vous demandez si l&apos;IA ou l&apos;automatisation
                  pourrait aider votre entreprise ? On prend le temps de regarder
                  votre situation et de répondre à vos questions. C&apos;est
                  éducatif, pas commercial.
                </p>
                <a
                  href={BOOKING_EDU_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex h-11 items-center rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  Réserver un appel éducatif gratuit
                </a>
                <p className="mt-3 text-sm text-muted-foreground">
                  Gratuit et sans engagement. On répond à vos questions,
                  c&apos;est tout.
                </p>
              </div>

              <ul className="space-y-6">
                {reassurances.map((item) => (
                  <li key={item.title}>
                    <div className="text-sm font-semibold">{item.title}</div>
                    <div className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {item.text}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
