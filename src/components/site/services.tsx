import { Globe, Layers, Workflow, Smartphone, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";

// Quatre services, texte seul. Les visuels marbre et bronze de l'ancienne
// version disaient moins que la phrase qui les accompagnait.
type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const services: Service[] = [
  {
    icon: Globe,
    title: "Sites web",
    description:
      "Des sites web rapides, élégants et pensés pour convertir, du site vitrine à la boutique en ligne.",
  },
  {
    icon: Layers,
    title: "SaaS sur mesure",
    description:
      "Des plateformes complètes : comptes, abonnements, tableaux de bord et intégrations, conçues pour évoluer avec vous.",
  },
  {
    icon: Workflow,
    title: "Automatisation des processus",
    description:
      "On élimine les tâches manuelles et répétitives en automatisant vos flux de travail et en connectant vos outils entre eux.",
  },
  {
    icon: Smartphone,
    title: "Application mobile",
    description:
      "Des applications iOS et Android, natives ou multiplateformes, fluides et pensées pour l'engagement de vos utilisateurs.",
  },
];

export function Services() {
  return (
    <section id="services" className="border-b border-border">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <SectionHeading
          title="Nos services"
          subtitle="On conçoit des solutions numériques sur mesure."
        />

        <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div key={service.title}>
                <Icon aria-hidden className="size-5 text-brand" />
                <h3 className="mt-4 text-base font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
