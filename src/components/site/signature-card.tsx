import Image from "next/image";
import { Quote } from "lucide-react";

export type Conviction = { title: string; text: string };

export type SignatureCardProps = {
  photo: string;
  name: string;
  role: string; // rôle / entreprise
  quote?: string;
  beliefs?: Conviction[]; // 1 à 3 convictions
  signature?: boolean; // signature manuscrite sous le contenu (défaut : true)
};

export function SignatureCard({
  photo,
  name,
  role,
  quote,
  beliefs,
  signature = true,
}: SignatureCardProps) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-8">
      <header className="flex items-center gap-4">
        <Image
          src={photo}
          alt={name}
          width={80}
          height={80}
          className="size-16 shrink-0 rounded-full object-cover object-[center_30%]"
        />
        <div className="min-w-0">
          <div className="text-lg font-medium leading-tight">{name}</div>
          <div className="text-sm text-muted-foreground">{role}</div>
        </div>
      </header>

      <div className="mt-6 flex-1">
        {quote ? (
          <blockquote>
            <Quote className="size-6 text-brand/40" />
            <p className="mt-3 text-lg leading-relaxed text-foreground/90">
              {quote}
            </p>
          </blockquote>
        ) : beliefs ? (
          <ul className="space-y-5">
            {beliefs.map((belief) => (
              <li key={belief.title}>
                <h4 className="font-medium">{belief.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {belief.text}
                </p>
              </li>
            ))}
          </ul>
        ) : null}
      </div>

      {signature && (
        <div className="mt-6 border-t border-border pt-4">
          <span className="font-signature text-3xl leading-none text-brand">
            {name}
          </span>
        </div>
      )}
    </article>
  );
}
