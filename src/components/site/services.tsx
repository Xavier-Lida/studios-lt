import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { BOOKING_LINK_PROPS, BOOKING_URL } from "@/lib/booking";

// Une carte de service = une seule image plein cadre, dont la moitié gauche a
// été générée volontairement vide et plate. Le ton de la carte est donc cuit
// dans l'image : pas de raccord de couleur à faire entre un fond CSS et le
// visuel, et le texte se pose directement dessus.
//
// Les objets (temple-navigateur, machine d'Anticythère, vis d'Archimède, main
// de marbre) sont générés dans le rendu peint du hero — marbre, bronze, brume
// basse — pour que la section prolonge la scène du temple.
type Theme = "cream" | "brand" | "olive";

type Service = {
  titleTop: string;
  titleBottom: string;
  description: string;
  image: string;
  imageAlt: string;
  theme: Theme;
};

// Les deux cartes colorées sont posées en anti-diagonale : en grille 2×2 elles
// ne se touchent jamais.
const services: Service[] = [
  {
    titleTop: "Sites",
    titleBottom: "web",
    description: "Vitrine ou boutique : rapides, élégants, pensés pour convertir.",
    image: "/services/carte-site-web.webp",
    imageAlt:
      "Temple grec en marbre dont le fronton forme une fenêtre de navigateur",
    theme: "cream",
  },
  {
    titleTop: "SaaS",
    titleBottom: "sur mesure",
    description:
      "Comptes, abonnements, tableaux de bord : une plateforme qui évolue avec vous.",
    image: "/services/carte-saas.webp",
    imageAlt:
      "Machine d'Anticythère en bronze patiné, engrenages et cadrans gradués",
    theme: "brand",
  },
  {
    titleTop: "Automatisation",
    titleBottom: "des processus",
    description:
      "On supprime les tâches répétitives et on connecte vos outils entre eux.",
    image: "/services/carte-automatisation.webp",
    imageAlt:
      "Vis d'Archimède en bronze faisant monter l'eau seule vers un bassin de marbre",
    theme: "olive",
  },
  {
    titleTop: "Application",
    titleBottom: "mobile",
    description: "iOS et Android, fluides et pensées pour l'engagement.",
    image: "/services/carte-app-mobile.webp",
    imageAlt:
      "Main de statue en marbre tenant une stèle lumineuse au format téléphone",
    theme: "cream",
  },
];

// Fonds de repli : les teintes relevées au pixel sur les visuels générés, pour
// qu'aucun écart ne se voie pendant le chargement de l'image.
const themes: Record<
  Theme,
  {
    fallback: string;
    titleTop: string;
    titleBottom: string;
    description: string;
    badge: string;
    label: string;
  }
> = {
  cream: {
    fallback: "bg-[#f2ecdb]",
    titleTop: "text-[#3f5138]",
    titleBottom: "text-[#89987b]",
    description: "text-foreground/60",
    badge: "bg-foreground text-white",
    label: "text-foreground/70",
  },
  brand: {
    fallback: "bg-[#a14f26]",
    titleTop: "text-[#f8f3e9]",
    titleBottom: "text-[#f8f3e9]/60",
    description: "text-[#f8f3e9]/80",
    badge: "bg-[#f8f3e9] text-[#a14f26]",
    label: "text-[#f8f3e9]/80",
  },
  olive: {
    fallback: "bg-[#414c32]",
    titleTop: "text-[#f8f3e9]",
    titleBottom: "text-[#f8f3e9]/60",
    description: "text-[#f8f3e9]/80",
    badge: "bg-[#f8f3e9] text-[#414c32]",
    label: "text-[#f8f3e9]/80",
  },
};

export function Services() {
  return (
    <section id="services" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          title="Nos services"
          subtitle="On conçoit des solutions numériques sur mesure."
        />

        {/* Deux colonnes seulement à partir de lg : en dessous, une carte de
            demi-largeur serait trop étroite pour loger le texte à gauche de
            l'objet. La colonne unique est bornée à la largeur de l'en-tête,
            sinon la carte s'étire jusqu'à ~550 px de haut et le contenu flotte
            dans le vide. */}
        <div className="mt-16 grid max-w-2xl gap-6 lg:max-w-none lg:grid-cols-2">
          {services.map((service, i) => {
            const t = themes[service.theme];
            return (
              <Reveal key={service.titleTop} delay={i * 90} className="h-full">
                <article
                  className={`group relative isolate flex aspect-[16/9] flex-col overflow-hidden rounded-2xl transition-[transform,box-shadow] duration-300 ease-out hover:shadow-lg motion-safe:hover:-translate-y-1.5 ${t.fallback}`}
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, (min-width: 704px) 672px, 100vw"
                    className="-z-10 object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
                  />

                  {/* Le texte tient dans la bande gauche laissée vide par le
                      visuel — d'où la largeur bornée, qui l'empêche d'empiéter
                      sur l'objet. */}
                  <div className="flex flex-1 flex-col p-6 sm:p-8">
                    <h3 className="font-hero text-xl font-medium leading-[1.05] tracking-tight sm:text-3xl">
                      <span className={`block ${t.titleTop}`}>
                        {service.titleTop}
                      </span>
                      <span className={`block ${t.titleBottom}`}>
                        {service.titleBottom}
                      </span>
                    </h3>
                    <p
                      className={`mt-3 hidden max-w-[42%] text-sm leading-relaxed sm:block ${t.description}`}
                    >
                      {service.description}
                    </p>

                    <a
                      href={BOOKING_URL}
                      {...BOOKING_LINK_PROPS}
                      className="mt-auto inline-flex w-fit items-center gap-3 pt-6 after:absolute after:inset-0 after:content-['']"
                    >
                      <span
                        className={`grid size-9 place-items-center rounded-full transition-transform duration-300 ease-out motion-safe:group-hover:scale-110 ${t.badge}`}
                      >
                        <ArrowUpRight className="size-4" />
                      </span>
                      <span
                        className={`text-xs font-medium uppercase tracking-wide ${t.label}`}
                      >
                        En parler
                      </span>
                    </a>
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
