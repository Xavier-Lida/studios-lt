// Les quatre services, partagés par le deck du hero et la section Services.
// `slug` sert aussi d'ancre : chaque carte du deck pointe vers le bloc
// correspondant de la section Services.
//
// Un seul jeu de visuels, `cardImage` : 4:3, le ton de la carte cuit dans
// l'image (aucun alpha, aucun détourage), donc aucun raccord de hex à faire
// avec le fond CSS. Le deck les montre petits et inclinés, la section les
// montre en grand avec la description.
//
// Le texte se pose directement sur la carte, sans voile ni plaque : c'est la
// moitié gauche vide des visuels qui garantit sa lisibilité. Les blocs de
// texte sont donc bornés à ~55 % de la largeur de carte, et tout nouveau
// visuel doit respecter cette zone libre.
//
// Toutes ces classes sont écrites en toutes lettres : Tailwind scanne le
// source, une classe construite par interpolation ne serait jamais générée.
export type Service = {
  slug: string;
  titleTop: string;
  titleBottom: string;
  title: string;
  description: string;
  cardImage: string;
  /** Teinte cuite dans le visuel — sert de repli pendant le chargement. */
  cardBg: string;
  cardText: string;
  cardMuted: string;
  cardPill: string;
};


export const services: Service[] = [
  {
    slug: "sites-web",
    titleTop: "Sites",
    titleBottom: "web",
    title: "Sites web",
    description:
      "Des sites web rapides, élégants et pensés pour convertir, du site vitrine à la boutique en ligne.",
    cardImage: "/hero/carte-sites-web.webp",
    cardBg: "bg-white",
    cardText: "text-foreground",
    cardMuted: "text-foreground/60",
    cardPill: "bg-foreground text-background",
  },
  {
    slug: "saas",
    titleTop: "SaaS",
    titleBottom: "sur mesure",
    title: "SaaS sur mesure",
    description:
      "Des plateformes complètes : comptes, abonnements, tableaux de bord et intégrations, conçues pour évoluer avec vous.",
    cardImage: "/hero/carte-saas.webp",
    cardBg: "bg-brand",
    cardText: "text-background",
    cardMuted: "text-background/70",
    cardPill: "bg-background text-foreground",
  },
  {
    slug: "automatisation",
    titleTop: "Automatisation",
    titleBottom: "des processus",
    title: "Automatisation des processus",
    description:
      "On élimine les tâches manuelles et répétitives en automatisant vos flux de travail et en connectant vos outils entre eux.",
    cardImage: "/hero/carte-automatisation.webp",
    cardBg: "bg-foreground",
    cardText: "text-background",
    cardMuted: "text-background/70",
    cardPill: "bg-background text-foreground",
  },
  {
    slug: "application-mobile",
    titleTop: "Application",
    titleBottom: "mobile",
    title: "Application mobile",
    description:
      "Des applications iOS et Android, natives ou multiplateformes, fluides et pensées pour l'engagement de vos utilisateurs.",
    cardImage: "/hero/carte-application-mobile.webp",
    cardBg: "bg-white",
    cardText: "text-foreground",
    cardMuted: "text-foreground/60",
    cardPill: "bg-foreground text-background",
  },
];
