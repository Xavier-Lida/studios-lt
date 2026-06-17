import { Reveal } from "@/components/site/reveal";
import { SignatureCard, type SignatureCardProps } from "@/components/site/signature-card";

// Déclaration personnelle des deux fondateurs (nos mots, pas des témoignages clients).
const founders: SignatureCardProps[] = [
  {
    name: "Guillaume Therrien",
    role: "Co-fondateur · Ventes, stratégie & scale",
    photo: "/equipe/guillaume.jpg",
    quote:
      "Je ne vends pas des sites web ou des applications. Je m'assois avec un entrepreneur, je comprends ce qui le freine, et on bâtit l'outil qui va le faire grandir. Votre réussite est la seule mesure de notre travail.",
  },
  {
    name: "Xavier Lida",
    role: "Co-fondateur · Design & ingénierie",
    photo: "/equipe/xavier.jpg",
    quote:
      "Un produit, ce n'est pas juste du code et des pixels : c'est un outil qu'on doit avoir envie d'utiliser chaque jour. Je conçois des solutions simples, solides et pensées pour durer — où la technologie se fait oublier.",
  },
];

export function Signatures() {
  return (
    <section id="engagement" className="border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand">
            Mot des fondateurs
          </p>
          <h2 className="mt-4 text-3xl font-normal sm:text-4xl">
            On s&apos;engage à vos côtés
          </h2>
          <p className="mt-4 text-muted-foreground">
            Deux fondateurs, une même conviction : votre entreprise mérite un
            vrai partenaire. Voici, dans nos mots, ce qui nous anime.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {founders.map((person, i) => (
            <Reveal key={person.name} delay={i * 120}>
              <SignatureCard {...person} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
