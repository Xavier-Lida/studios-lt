import type { Metadata } from "next";
import { connection } from "next/server";
import { CalendarClock, Clock, Video } from "lucide-react";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { Booker } from "@/components/site/booker/booker";
import { bookingConfigured } from "@/lib/google-calendar";
import { DURATION_MIN } from "@/lib/availability";

export const metadata: Metadata = {
  title: "Prendre rendez-vous",
  description:
    "Réservez un appel découverte de 30 minutes avec Studios LT. Choisissez votre moment, l'invitation et le lien de visioconférence partent aussitôt.",
};

const reperes = [
  { icon: Clock, text: `${DURATION_MIN} minutes` },
  { icon: Video, text: "En visioconférence (Google Meet)" },
  { icon: CalendarClock, text: "Horaires affichés dans votre fuseau" },
];

export default async function RendezVousPage() {
  // La décision « booker ou message d'indisponibilité » dépend de la
  // configuration du serveur, pas du contenu. La figer au prérendu la ferait
  // mentir dès que le déploiement et sa configuration divergent ;
  // `connection()` la reporte au moment de la requête. La page est minuscule,
  // le rendu à la demande ne coûte rien.
  await connection();
  const configured = bookingConfigured();

  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="border-b border-border">
          <div className="mx-auto max-w-5xl px-6 py-24 sm:py-28">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Rendez-vous · Studios LT
            </p>

            <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              Choisissez votre moment
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Un appel découverte pour comprendre où vous en êtes et voir si on
              peut vous être utile. Pas de préparation à faire : venez avec vos
              questions.
            </p>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {reperes.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex items-center gap-2 text-sm text-muted-foreground"
                >
                  <Icon className="size-4 text-brand" />
                  {text}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
            {configured ? <Booker /> : <Indisponible />}

            {/* Sous le bloc d'indisponibilité, cette phrase répéterait une
                invitation à écrire donnée trois lignes plus haut. */}
            {configured && (
              <p className="mt-8 text-sm text-muted-foreground">
                Rien ne vous convient ? Écrivez-nous à{" "}
                <a
                  href="mailto:guillaume@studioslt.com"
                  className="text-brand underline underline-offset-4"
                >
                  guillaume@studioslt.com
                </a>{" "}
                et on trouvera un moment.
              </p>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

// Sans identifiants, le calendrier ne chargera jamais : on le dit, et on donne
// les deux adresses plutôt qu'un lien de réservation tiers.
function Indisponible() {
  return (
    <div className="rounded-2xl border border-border bg-card p-8 shadow-sm sm:p-12">
      <h2 className="text-2xl font-semibold tracking-tight">
        Calendrier momentanément indisponible
      </h2>
      <p className="mt-3 max-w-xl text-base text-muted-foreground">
        La prise de rendez-vous en ligne est hors service le temps qu&apos;on la
        remette d&apos;aplomb. Écrivez-nous : on vous répond avec des moments
        possibles dans la journée.
      </p>
      <div className="mt-8 flex flex-col gap-2">
        {["guillaume@studioslt.com", "xavier@studioslt.com"].map((courriel) => (
          <a
            key={courriel}
            href={`mailto:${courriel}`}
            className="text-base text-brand underline underline-offset-4"
          >
            {courriel}
          </a>
        ))}
      </div>
    </div>
  );
}
