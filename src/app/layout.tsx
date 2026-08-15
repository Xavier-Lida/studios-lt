import type { Metadata } from "next";
import {
  Inter,
  Fraunces,
  Allura,
  Geist_Mono,
  Instrument_Sans,
} from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/site/smooth-scroll";

// Corps de texte, sans-serif neutre et lisible.
const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

// Titres, serif élégante et sobre.
const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
});

// Signatures manuscrites (section équipe).
const allura = Allura({
  variable: "--font-signature",
  subsets: ["latin"],
  weight: "400",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Titre du hero, grotesque proche de l'Helvetica Now de la référence bridge.
const instrumentSans = Instrument_Sans({
  variable: "--font-hero",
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
    <html
      lang="fr"
      className={`${inter.variable} ${geistMono.variable} ${fraunces.variable} ${allura.variable} ${instrumentSans.variable} antialiased`}
    >
      {/* Pas de hauteur contrainte sur <html> : Lenis en déduirait une limite de
          défilement nulle. min-h-dvh + flex suffisent à tenir le footer en bas. */}
      <body className="flex min-h-dvh flex-col">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
