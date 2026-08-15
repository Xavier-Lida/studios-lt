import Image from "next/image";
import { Quote } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { TiltCard } from "@/components/site/tilt-card";

// Section unique pour l'équipe : le parcours et la parole de chaque fondateur
// tiennent dans la même carte. Deux sections séparées répétaient les mêmes
// photos et les mêmes noms à quelques écrans d'intervalle.
const members = [
  {
    name: "Guillaume Therrien",
    title: "Co-fondateur",
    focus: "Ventes, stratégie & scale",
    bio: "Sciences de la nature au Cégep de Trois-Rivières et programme entrepreneurial CEED en Beauce. Bientôt un BAA à HEC Montréal, puis une maîtrise en finance. Il mène les ventes, la stratégie et la croissance du studio.",
    quote:
      "Je ne vends pas des sites web ou des applications. Je m'assois avec un entrepreneur, je comprends ce qui le freine, et on bâtit l'outil qui va le faire grandir. Votre réussite est la seule mesure de notre travail.",
    photo: "/equipe/guillaume.jpg",
  },
  {
    name: "Xavier Lida",
    title: "Co-fondateur",
    focus: "Design & ingénierie",
    bio: "Sciences de la nature, puis génie logiciel à l'Université Laval. Il prend en charge le design et l'ingénierie de chaque projet, du concept au produit fini.",
    quote:
      "Un produit, ce n'est pas juste du code et des pixels : c'est un outil qu'on doit avoir envie d'utiliser chaque jour. Je conçois des solutions simples, solides et pensées pour durer, où la technologie se fait oublier.",
    photo: "/equipe/xavier.jpg",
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
                <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-shadow duration-300 group-hover:shadow-xl">
                  <div className="overflow-hidden">
                    <Image
                      src={member.photo}
                      alt={member.name}
                      width={600}
                      height={750}
                      className="aspect-[3/2] w-full object-cover object-[center_25%] transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand">
                      {member.title} · {member.focus}
                    </p>
                    <h3 className="mt-2 text-xl font-normal">{member.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {member.bio}
                    </p>

                    {/* Sa parole, reprise de l'ancienne section « Mot des fondateurs ». */}
                    <blockquote className="mt-5 flex-1">
                      <Quote aria-hidden className="size-4 text-brand/40" />
                      <p className="mt-2 text-sm leading-relaxed text-foreground/90">
                        {member.quote}
                      </p>
                    </blockquote>

                    {/* Signature manuscrite */}
                    <div className="mt-5 border-t border-border pt-4">
                      <span className="font-signature text-3xl leading-none text-foreground/70 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-brand">
                        {member.name}
                      </span>
                    </div>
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
