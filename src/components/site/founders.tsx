import Image from "next/image";
import { SectionHeading } from "@/components/site/section-heading";

// lucide-react ne fournit plus les logos de marque depuis la v1 : le glyphe
// LinkedIn est donc inline.
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.852 3.37-1.852 3.601 0 4.267 2.37 4.267 5.455v6.288zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  );
}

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
    <section id="equipe" className="scroll-mt-20 border-b border-border">
      <div className="reveal-on-scroll mx-auto max-w-5xl px-6 py-20">
        <SectionHeading
          title="Notre équipe"
          subtitle="Deux fondateurs à Trois-Rivières, engagés aux côtés de leurs clients."
        />

        <div className="mt-12 grid gap-12 sm:grid-cols-2">
          {members.map((member) => (
            <div key={member.name}>
              <div className="flex items-center gap-4">
                <Image
                  src={member.photo}
                  alt={member.name}
                  width={512}
                  height={512}
                  className="size-16 shrink-0 rounded-full object-cover"
                />
                <div>
                  <h3 className="text-base font-semibold">{member.name}</h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {member.title} · {member.focus}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                {member.bio}
              </p>

              <blockquote className="mt-4 border-l-2 border-border pl-4 text-sm leading-relaxed">
                {member.quote}
              </blockquote>

              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Profil LinkedIn de ${member.name}`}
                className="mt-5 inline-flex items-center gap-2 text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
              >
                <LinkedInIcon className="size-4" />
                LinkedIn
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
