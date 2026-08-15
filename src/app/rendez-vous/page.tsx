import { redirect } from "next/navigation";
import { BOOKING_EXTERNAL_URL } from "@/lib/booking";

// Redirection provisoire vers la page de réservation Google : le calendrier
// maison (<Booker />) est prêt mais attend les identifiants Google Calendar.
// Tous les CTA du site pointent sur /rendez-vous, donc les rebrancher plus tard
// ne demandera que de remplacer ce fichier.
export default function RendezVousPage() {
  redirect(BOOKING_EXTERNAL_URL);
}
