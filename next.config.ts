import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Active src/app/global-not-found.tsx, seule façon de donner un vrai titre
    // d'onglet à la page 404 : `not-found.tsx` n'accepte pas d'export
    // `metadata`, et poser une balise <title> à la main dans son JSX en laisse
    // DEUX dans le <head> (celle du layout racine reste), ce qui est du HTML
    // invalide. Drapeau expérimental : à surveiller lors des montées de version
    // de Next. Le retirer, avec le fichier, ne casse rien — not-found.tsx
    // reprend seul la main sur les URLs inconnues.
    globalNotFound: true,
  },
  images: {
    // Portraits placeholder — à remplacer par tes vraies photos clients (ex: dans /public).
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
      },
    ],
  },
};

export default nextConfig;
