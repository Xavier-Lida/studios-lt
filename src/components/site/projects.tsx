import Image from "next/image";
import { SectionHeading } from "@/components/site/section-heading";

// Réalisations : des cartes qui sortent du site, donc des <a> et non des
// <article>. Ajouter un projet = une entrée ci-dessous + une capture dans
// public/projets/ au format 1600×1000.
type Project = {
  name: string;
  url: string;
  description: string;
  kind: string;
  image: string;
  imageAlt: string;
};

const projects: Project[] = [
  {
    name: "Resto Action",
    url: "https://restoaction.ca",
    kind: "Site vitrine",
    description:
      "Un cabinet-conseil qui aide les restaurants indépendants du Québec à retrouver de la marge.",
    image: "/projets/restoaction.webp",
    imageAlt: "Page d'accueil du site Resto Action",
  },
  {
    name: "Matchify",
    url: "https://matchify.ca",
    kind: "Plateforme SaaS",
    description:
      "La gestion des ligues de futsal et de soccer mineur : inscriptions, calendriers et résultats au même endroit.",
    image: "/projets/matchify.webp",
    imageAlt: "Page d'accueil de la plateforme Matchify",
  },
];

export function Projects() {
  return (
    <section id="projets" className="scroll-mt-20 border-b border-border">
      <div className="reveal-on-scroll mx-auto max-w-5xl px-6 py-20">
        <SectionHeading
          title="Quelques projets"
          subtitle="Des produits en ligne, utilisés tous les jours par de vraies entreprises d'ici."
        />

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {projects.map((project) => (
            <a
              key={project.url}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block focus-visible:outline-none"
            >
              <div className="overflow-hidden rounded-lg border border-border bg-card transition-colors duration-200 group-hover:border-foreground/25 group-focus-visible:ring-3 group-focus-visible:ring-ring/50">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  width={1600}
                  height={1000}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>

              <p className="mt-4 text-xs uppercase tracking-[0.14em] text-brand">
                {project.kind}
              </p>
              <h3 className="mt-1 text-base font-semibold">{project.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <p className="mt-2 text-sm text-foreground/70 underline-offset-4 group-hover:underline">
                {project.url.replace("https://", "")}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
