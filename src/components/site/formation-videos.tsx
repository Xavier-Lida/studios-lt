import { Clock, PlayCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/site/reveal";

type Video = {
  title: string;
  description: string;
  duration?: string; // ex. "8 min"
  youtubeId?: string; // ID YouTube à coller quand la vidéo est publiée, sinon carte « Bientôt disponible »
  tone: string; // dégradé du placeholder visuel
};

// Capsules à venir, à remplacer par les vraies vidéos (titre, description, youtubeId).
const videos: Video[] = [
  {
    title: "Par où commencer avec l'IA en entreprise",
    description:
      "Comprendre ce que l'IA peut (et ne peut pas) faire pour vous, et identifier vos premiers cas d'usage rentables.",
    tone: "from-secondary to-muted",
  },
  {
    title: "Automatiser ses processus sans tout casser",
    description:
      "Repérer les tâches répétitives qui vous coûtent du temps et les automatiser progressivement, sans chambouler vos opérations.",
    tone: "from-brand/15 to-secondary",
  },
  {
    title: "Choisir les bons outils pour son équipe",
    description:
      "Une méthode simple pour évaluer les technologies, éviter les modes passagères et embarquer votre équipe dans le changement.",
    tone: "from-muted to-secondary",
  },
];

export function FormationVideos() {
  return (
    <section id="videos" className="bg-muted/30 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-brand">
            Capsules vidéo
          </p>
          <h2 className="mt-4 text-3xl font-normal sm:text-4xl">
            Apprenez à votre rythme
          </h2>
          <p className="mt-4 text-muted-foreground">
            Des capsules courtes et concrètes, sans jargon, pour comprendre les
            nouvelles technologies et les mettre au service de votre entreprise.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((video, i) => (
            <Reveal key={video.title} delay={i * 90} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-[transform,box-shadow,border-color] duration-300 ease-out hover:border-foreground/20 hover:shadow-lg motion-safe:hover:-translate-y-1.5">
                {/* Zone vidéo : lecteur YouTube si l'ID est fourni, sinon placeholder */}
                <div
                  className={`relative aspect-video overflow-hidden bg-gradient-to-br ${video.tone}`}
                >
                  {video.youtubeId ? (
                    <iframe
                      src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                      // Lenis désactive les pointeurs sur tous les iframes ;
                      // sans ce marqueur le lecteur ne répondrait plus.
                      data-lenis-allow
                      className="absolute inset-0 h-full w-full"
                    />
                  ) : (
                    <>
                      <PlayCircle
                        aria-hidden
                        className="absolute -right-3 -top-3 size-28 text-foreground/[0.06] transition-transform duration-500 ease-out motion-safe:group-hover:-rotate-3 motion-safe:group-hover:scale-110"
                      />
                      <Badge
                        variant="outline"
                        className="absolute bottom-3 left-3 z-10 bg-card"
                      >
                        <Clock />
                        Bientôt disponible
                      </Badge>
                    </>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-medium">{video.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {video.description}
                  </p>
                  {video.duration && (
                    <p className="mt-4 text-xs text-muted-foreground">
                      {video.duration}
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
