import type { MetadataRoute } from "next";

// Domaine canonique, sans barre oblique finale. L'apex studioslt.com redirige
// (307) vers cette version « www » : lister l'apex ici ne donnerait que des URLs
// qui redirigent, ce que la Search Console signale comme « page avec
// redirection ». Doit rester identique au `metadataBase` de layout.tsx.
const SITE = "https://www.studioslt.com";

// Les dates sont écrites à la main, volontairement : `new Date()` daterait les
// quatre pages de l'heure du build, si bien qu'à chaque déploiement le site
// déclarerait avoir tout modifié alors qu'une seule page a bougé. Un `lastmod`
// qui ment finit par être ignoré par les moteurs. Ces valeurs viennent du
// dernier commit ayant touché chaque page (et ses sections, pour l'accueil).
//
// → À mettre à jour quand le CONTENU d'une page change vraiment. Une retouche
//   de style ou un renommage de variable ne compte pas.
const pages = [
  {
    chemin: "/",
    modifiee: "2026-08-15",
    frequence: "monthly",
    priorite: 1,
  },
  {
    // Page dynamique (`await connection()` pour lire les disponibilités), ce qui
    // ne change rien à son indexation : le rendu et le référencement sont deux
    // choses distinctes.
    chemin: "/rendez-vous",
    modifiee: "2026-08-21",
    frequence: "monthly",
    priorite: 0.8,
  },
  {
    chemin: "/formation",
    modifiee: "2026-08-15",
    frequence: "monthly",
    priorite: 0.8,
  },
  {
    chemin: "/confidentialite",
    modifiee: "2026-08-21",
    frequence: "yearly",
    priorite: 0.3,
  },
] as const;

// Les ancres de l'accueil (/#services, /#projets, /#equipe, /#contact et les
// quatre slugs de src/lib/services.ts) ne figurent pas ici : ce sont des
// fragments d'une page déjà listée, pas des URLs. Les ajouter créerait autant de
// doublons de « / ».
export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: `${SITE}${page.chemin}`,
    lastModified: page.modifiee,
    changeFrequency: page.frequence,
    priority: page.priorite,
  }));
}
