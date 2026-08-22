import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { NotFoundContent } from "@/components/site/not-found-content";
import "./globals.css";

// 404 des URLs qui ne correspondent à AUCUNE route. Next tranche au niveau du
// routage et court-circuite le rendu : ce fichier ne passe pas par
// src/app/layout.tsx, et doit donc refaire lui-même tout ce que le layout
// apporte — <html>, <body>, la police, les styles globaux, la mesure d'audience.
// C'est le prix à payer pour pouvoir exporter `metadata` ici, ce que
// not-found.tsx ne permet pas.
//
// Activé par `experimental.globalNotFound` dans next.config.ts. Si ce drapeau
// devait sauter un jour, supprimer ce fichier suffit : not-found.tsx reprend
// seul la main sur les URLs inconnues, au titre d'onglet près.

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

// Le layout racine n'est pas traversé, donc son `title.template` non plus :
// le suffixe « · Studios LT » est écrit ici en toutes lettres.
export const metadata: Metadata = {
  title: "Page introuvable · Studios LT",
  description: "Cette page n'existe pas ou a changé d'adresse.",
};

export default function GlobalNotFound() {
  return (
    <html lang="fr" className={`${inter.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">
        <NotFoundContent />
      </body>
      {/* Les 404 sont justement ce qu'on veut voir passer dans les rapports :
          c'est ainsi qu'on repère un lien brisé. Sans ce rappel, elles
          seraient le seul angle mort de la mesure d'audience. */}
      {process.env.NODE_ENV === "production" && (
        <GoogleAnalytics gaId="G-63B8BKQW1X" />
      )}
    </html>
  );
}
