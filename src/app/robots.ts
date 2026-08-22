import type { MetadataRoute } from "next";

// Sert /robots.txt. Sa vraie raison d'être ici est la dernière ligne : c'est
// elle qui annonce le sitemap aux moteurs. Sans ce fichier, il faudrait
// soumettre l'adresse à la main dans la Search Console, et aucun autre robot
// que Google ne la connaîtrait jamais.
//
// Le domaine doit rester celui de `metadataBase` (layout.tsx) et du `SITE` de
// sitemap.ts : la version « www », vers laquelle l'apex redirige.
const SITE = "https://www.studioslt.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Les deux routes d'API ne sont pas des pages : /api/slots interroge
      // Google Agenda à chaque appel, et /api/book crée un rendez-vous. Rien
      // à indexer, et aucune raison de laisser un robot les marteler.
      disallow: "/api/",
    },
    sitemap: `${SITE}/sitemap.xml`,
  };
}
