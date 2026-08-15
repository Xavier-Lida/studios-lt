import Image from "next/image";
import { Quote } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { TiltCard } from "@/components/site/tilt-card";

// lucide-react ne fournit plus les logos de marque depuis la v1 : le glyphe
// LinkedIn est donc inline.
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.852 3.37-1.852 3.601 0 4.267 2.37 4.267 5.455v6.288zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  );
}

// Section unique pour l'équipe : le parcours et la parole de chaque fondateur
// tiennent dans la même carte. Deux sections séparées répétaient les mêmes
// photos et les mêmes noms à quelques écrans d'intervalle.
//
// Les portraits sont des vignettes carrées recadrées serré sur le visage
// (`*-avatar.webp`, 29 Ko) et non les photos d'origine (1 à 2 Mo) : en pastille
// ronde de 96 px, servir un fichier de 3024×4032 n'aurait aucun sens.
const members = [
  {
    name: "Guillaume Therrien",
    title: "Co-fondateur",
    focus: "Ventes, stratégie & scale",
    bio: "Sciences de la nature au Cégep de Trois-Rivières et programme entrepreneurial CEED en Beauce. Bientôt un BAA à HEC Montréal, puis une maîtrise en finance. Il mène les ventes, la stratégie et la croissance du studio.",
    quote:
      "Je ne vends pas des sites web ou des applications. Je m'assois avec un entrepreneur, je comprends ce qui le freine, et on bâtit l'outil qui va le faire grandir. Votre réussite est la seule mesure de notre travail.",
    photo: "/equipe/guillaume-avatar.webp",
    linkedin: "https://www.linkedin.com/in/guillaume-therrien-776a653b3/",
  },
  {
    name: "Xavier Lida",
    title: "Co-fondateur",
    focus: "Design & ingénierie",
    bio: "Sciences de la nature, puis génie logiciel à l'Université Laval. Il prend en charge le design et l'ingénierie de chaque projet, du concept au produit fini.",
    quote:
      "Un produit, ce n'est pas juste du code et des pixels : c'est un outil qu'on doit avoir envie d'utiliser chaque jour. Je conçois des solutions simples, solides et pensées pour durer, où la technologie se fait oublier.",
    photo: "/equipe/xavier-avatar.webp",
    linkedin: "https://www.linkedin.com/in/xavier-lida/",
  },
];

export function Founders() {
  return (
    <section id="equipe" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="Notre équipe"
          subtitle="Deux fondateurs à Trois-Rivières, engagés aux côtés de leurs clients."
        />

        <div className="mt-12 grid max-w-4xl gap-6 sm:grid-cols-2">
          {members.map((member, i) => (
            <Reveal key={member.name} delay={i * 120}>
              <TiltCard className="h-full">
                <div className="flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow duration-300 group-hover:shadow-xl">
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand">
                    {member.title} · {member.focus}
                  </p>

                  {/* Portrait en pastille ronde, posé à côté du nom plutôt qu'en
                      bandeau : à cette échelle il identifie sans occuper la
                      moitié de la carte. */}
                  <div className="mt-4 flex items-center gap-4">
                    <Image
                      src={member.photo}
                      alt={member.name}
                      width={512}
                      height={512}
                      className="size-24 shrink-0 rounded-full object-cover ring-1 ring-border transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
                    />
                    <h3 className="text-xl font-normal">{member.name}</h3>
                  </div>

                  <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                    {member.bio}
                  </p>

                  {/* Sa parole, reprise de l'ancienne section « Mot des fondateurs ». */}
                  <blockquote className="mt-5 flex-1">
                    <Quote aria-hidden className="size-4 text-brand/40" />
                    <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                      {member.quote}
                    </p>
                  </blockquote>

                  {/* Signature manuscrite + lien LinkedIn. `flex-wrap` plutôt
                      qu'un point de rupture : la signature est plus ou moins
                      longue selon le nom, et la carte passe par des largeurs
                      très différentes (une colonne, puis deux dès sm). Quand les
                      deux ne tiennent plus sur la ligne, la pastille descend. */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                    <span className="whitespace-nowrap font-signature text-3xl leading-none text-foreground/70 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-brand">
                      {member.name}
                    </span>
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Profil LinkedIn de ${member.name}`}
                      className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors duration-300 hover:border-brand/40 hover:text-brand"
                    >
                      <LinkedInIcon className="size-3.5" />
                      LinkedIn
                    </a>
                  </div>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
