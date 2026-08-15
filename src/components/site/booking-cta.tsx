import { ArrowRight } from "lucide-react";
import { BOOKING_LINK_PROPS, BOOKING_URL } from "@/lib/booking";

// L'appel à l'action principal du site, partagé par le hero et la section
// Contact. Le header garde sa version compacte : dans une barre de 64 px, cette
// pastille serait trop haute.
//
// Une pastille pleine à bord arrondi, avec la flèche dans un rond clair —
// même vocabulaire que les pastilles des cartes de services. Le relief vient
// d'une ombre teintée à l'encre plutôt que d'un gris neutre, sinon elle grise
// le blanc cassé du fond au lieu de le creuser.
export function BookingCta({ className }: { className?: string }) {
  return (
    <a
      href={BOOKING_URL}
      {...BOOKING_LINK_PROPS}
      className={`group inline-flex h-14 items-center gap-4 rounded-full bg-foreground py-2 pr-2 pl-7 text-base font-semibold text-background shadow-lg shadow-foreground/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-foreground/90 hover:shadow-xl hover:shadow-foreground/25 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${className ?? ""}`}
    >
      Planifier un appel
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-background text-foreground transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none">
        <ArrowRight aria-hidden className="size-4" />
      </span>
    </a>
  );
}
