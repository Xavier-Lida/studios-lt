import Image from "next/image";
import { Reveal } from "@/components/site/reveal";
import { TiltCard } from "@/components/site/tilt-card";

const members = [
  {
    name: "Guillaume Therrien",
    title: "Co-fondateur",
    focus: "Ventes, stratégie & scale",
    bio: "Sciences de la nature au Cégep de Trois-Rivières et programme entrepreneurial CEED en Beauce. Bientôt un BAA à HEC Montréal, puis une maîtrise en finance. Il mène les ventes, la stratégie et la croissance du studio.",
    photo: "/equipe/guillaume.jpg",
  },
  {
    name: "Xavier Lida",
    title: "Co-fondateur",
    focus: "Design & ingénierie",
    bio: "Sciences de la nature, puis génie logiciel à l'Université Laval. Il prend en charge le design et l'ingénierie de chaque projet, du concept au produit fini.",
    photo: "/equipe/xavier.jpg",
  },
];

export function Founders() {
  return (
    <section id="equipe" className="border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand">
            Notre équipe
          </p>
          <h2 className="mt-4 text-3xl font-normal sm:text-4xl">
            Des partenaires, pas juste des prestataires
          </h2>
          <p className="mt-4 text-muted-foreground">
            On est une jeune équipe basée à Trois-Rivières, animée par une
            mission simple : simplifier la vie des entrepreneurs. On ne se
            contente pas de vendre des services — on s&apos;investit aux côtés de
            nos clients, proches d&apos;eux, pour les aider à croître et à scaler.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 sm:gap-8">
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
                      className="aspect-[4/5] w-full object-cover object-[center_30%] transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand">
                      {member.title} · {member.focus}
                    </p>
                    <h3 className="mt-3 text-2xl font-normal">{member.name}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                      {member.bio}
                    </p>

                    {/* Signature manuscrite */}
                    <div className="mt-6 border-t border-border pt-4">
                      <span className="font-signature text-4xl leading-none text-foreground/70 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-brand">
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
