// Prise de rendez-vous, destination unique de tous les CTA du site.
// (La page /formation garde son propre lien d'appel éducatif.)
export const BOOKING_URL = "/rendez-vous";

// Page de réservation Google (« 30 min avec Xavier »), vers laquelle
// /rendez-vous redirige pour l'instant.
//
// Provisoire : le calendrier maison est écrit et testé
// (src/components/site/booker/, src/app/api/{slots,book}/) mais il attend des
// identifiants Google. Pour le réactiver, il suffit de rendre <Booker /> dans
// src/app/rendez-vous/page.tsx à la place de la redirection.
export const BOOKING_EXTERNAL_URL =
  "https://calendar.app.google/Mzqdp68KYRMgyJdJA";

// À étaler sur chaque CTA de réservation. Tant que /rendez-vous sort du site,
// la réservation s'ouvre dans un onglet séparé : on ne fait pas quitter le site
// à un visiteur qui clique sur un lien d'apparence interne.
// Quand le calendrier maison reviendra, vider cet objet suffira à tout ramener
// dans l'onglet courant, les appelants n'ont pas à changer.
export const BOOKING_LINK_PROPS = {
  target: "_blank",
  rel: "noopener noreferrer",
} as const;
