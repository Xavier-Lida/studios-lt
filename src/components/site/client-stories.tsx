import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/reveal";

type Story = {
  name: string;
  business: string;
  metric: { value: string; label: string };
  photo: string;
  href: string;
};

// Photos placeholder (pravatar) — à remplacer par les vraies photos clients.
// href : à pointer vers l'étude de cas réelle quand elle existera.
const stories: Story[] = [
  {
    name: "Hengameh Stanfield",
    business: "Fondatrice de RestoPilot",
    metric: { value: "+192 000 $", label: "de ventes en 30 jours" },
    photo: "https://i.pravatar.cc/600?img=47",
    href: "#contact",
  },
  {
    name: "Marc Lefebvre",
    business: "Fondateur de FitTrack",
    metric: { value: "+100 %", label: "de croissance des inscriptions" },
    photo: "https://i.pravatar.cc/600?img=12",
    href: "#contact",
  },
  {
    name: "Sophie Tremblay",
    business: "Propriétaire d'Atelier Mode",
    metric: { value: "+72 000 $", label: "de ventes en ligne" },
    photo: "https://i.pravatar.cc/600?img=45",
    href: "#contact",
  },
  {
    name: "David Okonkwo",
    business: "Fondateur de DataDesk",
    metric: { value: "40 000 $", label: "de revenus récurrents / mois" },
    photo: "https://i.pravatar.cc/600?img=68",
    href: "#contact",
  },
];

function StoryCard({ story, hidden }: { story: Story; hidden?: boolean }) {
  return (
    <a
      href={story.href}
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : undefined}
      className={`group/card relative block aspect-[3/4] w-[260px] shrink-0 overflow-hidden rounded-lg bg-secondary sm:w-[300px] ${
        hidden ? "motion-reduce:hidden" : ""
      }`}
    >
      <Image
        src={story.photo}
        alt={story.name}
        fill
        sizes="300px"
        className="object-cover transition-transform duration-500 group-hover/card:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

      <ArrowUpRight className="absolute right-4 top-4 size-5 text-white/0 transition-all duration-300 group-hover/card:text-white/90" />

      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <div className="text-2xl font-medium tracking-tight sm:text-3xl">
          {story.metric.value}
        </div>
        <div className="text-sm text-white/70">{story.metric.label}</div>
        <div className="mt-4 text-sm font-medium">{story.name}</div>
        <div className="text-sm text-white/60">{story.business}</div>
      </div>
    </a>
  );
}

export function ClientStories() {
  return (
    <section id="clients" className="overflow-hidden border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand">
            Nos clients
          </p>
          <h2 className="mt-4 text-3xl font-normal sm:text-4xl">
            Ils ont fait grandir leur entreprise avec nous
          </h2>
        </Reveal>
      </div>

      {/* Carrousel marquee — défile en continu, pause au survol, liste dupliquée */}
      <div className="group mt-14 overflow-hidden motion-reduce:overflow-x-auto">
        <div className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {stories.map((story) => (
            <StoryCard key={story.name} story={story} />
          ))}
          {/* Copie pour la boucle continue (masquée si mouvement réduit) */}
          {stories.map((story) => (
            <StoryCard
              key={`dup-${story.name}`}
              story={story}
              hidden
              // la copie disparaît quand l'utilisateur préfère moins d'animation
            />
          ))}
        </div>
      </div>
    </section>
  );
}
