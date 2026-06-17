import Image from "next/image";
import { Globe, Layers, Workflow, Smartphone, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/site/reveal";

type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  tone: string; // dégradé du placeholder visuel
  featured?: boolean; // carte mise en avant (accent terracotta)
  image?: string; // capture/visuel réel (optionnel) — sinon placeholder
  imageAlt?: string;
};

const services: Service[] = [
  {
    icon: Globe,
    title: "Sites web",
    description:
      "Des sites web rapides, élégants et pensés pour convertir — du site vitrine à la boutique en ligne.",
    tone: "from-secondary to-[#ece8df]",
    image: "/services/section-site-web.png",
    imageAlt: "Illustration d'une interface de site web",
  },
  {
    icon: Layers,
    title: "SaaS sur mesure",
    description:
      "Des plateformes SaaS complètes : comptes, abonnements, tableaux de bord et intégrations, conçues pour évoluer avec vous.",
    tone: "from-brand/15 to-secondary",
    featured: true,
    image: "/services/section-saas.png",
    imageAlt: "Illustration d'un tableau de bord SaaS avec graphiques",
  },
  {
    icon: Workflow,
    title: "Automatisation des processus",
    description:
      "On élimine les tâches manuelles et répétitives en automatisant vos flux de travail et en connectant vos outils entre eux.",
    tone: "from-[#eeeae2] to-secondary",
    image: "/services/section-automatisation.png",
    imageAlt: "Illustration d'un flux de travail automatisé",
  },
  {
    icon: Smartphone,
    title: "Application mobile",
    description:
      "Des applications iOS et Android, natives ou multiplateformes, fluides et pensées pour l'engagement de vos utilisateurs.",
    tone: "from-secondary to-[#efe9e0]",
    image: "/services/section-app-mobile.png",
    imageAlt: "Illustration d'une application mobile sur téléphone",
  },
];

export function Services() {
  return (
    <section id="services" className="border-t border-border py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand">
            Nos services
          </p>
          <h2 className="mt-4 text-3xl font-normal sm:text-4xl">
            Des produits qui règlent de vrais problèmes
          </h2>
          <p className="mt-4 text-muted-foreground">
            On conçoit des solutions numériques sur mesure, du site web à la
            plateforme SaaS, en passant par l&apos;automatisation de vos
            processus.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={i * 90} className="h-full">
                <article
                  className={`group flex h-full flex-col overflow-hidden rounded-xl border bg-card transition-[transform,box-shadow,border-color] duration-300 ease-out hover:shadow-lg motion-safe:hover:-translate-y-1.5 ${
                    service.featured
                      ? "border-brand/40 ring-1 ring-brand/10"
                      : "border-border hover:border-foreground/20"
                  }`}
                >
                  {/* Zone visuelle (placeholder propre on-brand, ou vraie image) */}
                  <div
                    className={`relative aspect-[16/10] overflow-hidden bg-gradient-to-br ${service.tone}`}
                  >
                    {service.image ? (
                      <Image
                        src={service.image}
                        alt={service.imageAlt ?? service.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-105"
                      />
                    ) : (
                      <Icon
                        aria-hidden
                        className="absolute -right-3 -top-3 size-28 text-foreground/[0.06] transition-transform duration-500 ease-out motion-safe:group-hover:-rotate-3 motion-safe:group-hover:scale-110"
                      />
                    )}
                    {/* Fondu discret en bas pour intégrer le badge sur l'image */}
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-card/70 to-transparent" />

                    {/* Badge d'icône posé par-dessus l'image (jamais coupé) */}
                    <div
                      className="absolute bottom-3 left-3 z-10 grid size-12 place-items-center rounded-lg border border-brand/40 bg-card text-brand shadow-sm transition-colors duration-300"
                    >
                      <Icon className="size-5" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-lg font-medium">{service.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
