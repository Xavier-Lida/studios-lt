import { NotFoundContent } from "@/components/site/not-found-content";

// Sert les appels à `notFound()` faits depuis un segment. Les URLs qui ne
// correspondent à aucune route, elles, sont prises en charge en amont par
// global-not-found.tsx — Next court-circuite le rendu et ne passe jamais ici.
//
// Rien n'appelle `notFound()` dans le site aujourd'hui. Ce fichier est le filet
// : sans lui, le jour où une page en aura besoin, le visiteur tomberait sur
// l'écran par défaut de Next, en anglais et hors charte.
//
// Pas d'export `metadata` possible ici (Next le réserve à layout.tsx et
// page.tsx) : le titre d'onglet reste celui du layout racine. C'est sans
// conséquence, ce cas n'est pas atteignable pour l'instant.
export default function NotFound() {
  return <NotFoundContent />;
}
