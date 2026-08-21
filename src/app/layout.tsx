import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";

// Une seule famille pour tout le site : la hiérarchie se fait à la taille et à
// la graisse. Les quatre autres polices de l'ancienne version (Fraunces, Allura,
// Instrument Sans, Geist Mono) servaient parfois une seule occurrence.
const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Studios LT · Sites web, SaaS et applications sur mesure",
    template: "%s · Studios LT",
  },
  description:
    "Studio de conception québécois. On crée des produits numériques sur mesure : sites web, plateformes SaaS et applications, pensés pour régler de vrais problèmes d'affaires.",
  keywords: [
    "studio de design Québec",
    "agence web",
    "développement SaaS",
    "application sur mesure",
    "site web sur mesure",
    "automatisation des processus",
  ],
  openGraph: {
    title: "Studios LT · Sites web, SaaS et applications sur mesure",
    description:
      "Studio de conception québécois. Des produits numériques sur mesure : sites web, SaaS et applications.",
    locale: "fr_CA",
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">{children}</body>
      {/* Le tag ne part qu'en production : les rechargements du serveur de
          développement n'ont pas à compter comme des visites. */}
      {process.env.NODE_ENV === "production" && (
        <GoogleAnalytics gaId="G-63B8BKQW1X" />
      )}
    </html>
  );
}
