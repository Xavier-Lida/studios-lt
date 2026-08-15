import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";

// Réalisations, cartes qui sortent du site, donc des <a> et non des <article>.
//
// Ajouter un projet = une entrée ci-dessous + une capture dans public/projets/.
// Les captures sont locales et non distantes : next.config.ts n'autorise que
// i.pravatar.cc en remotePatterns, et un service de capture tiers ajouterait une
// dépendance externe et du décalage de mise en page. Format attendu : 1600×1000
// (16:10, le ratio des autres cartes du site).

type Project = {
  name: string;
  url: string;
  /** Ce qu'est le produit, en une phrase. */
  description: string;
  /** Nature du mandat, sert de puce sous le titre. */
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
    <section id="projets" className="bg-muted/30 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="Quelques projets"
          subtitle="Des produits en ligne, utilisés tous les jours par de vraies entreprises d'ici."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.url} delay={i * 90} className="h-full">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-[transform,box-shadow,border-color] duration-300 ease-out hover:border-foreground/20 hover:shadow-lg focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:hover:-translate-y-1.5"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-secondary to-muted">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-medium">{project.name}</h3>
                      <p className="mt-1 text-xs uppercase tracking-[0.14em] text-brand">
                        {project.kind}
                      </p>
                    </div>
                    <ArrowUpRight
                      aria-hidden
                      className="size-5 shrink-0 text-muted-foreground opacity-0 transition-all duration-300 group-hover:opacity-100 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
                    />
                  </div>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {project.description}
                  </p>
                  <p className="mt-4 text-sm text-foreground/70">
                    {project.url.replace("https://", "")}
                  </p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
