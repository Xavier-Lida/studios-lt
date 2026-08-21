import type { Metadata } from "next";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Les renseignements que Studios LT recueille sur ce site, pourquoi, avec qui ils sont partagés et comment exercer vos droits.",
};

// Identité de l'entreprise et du responsable de la protection des
// renseignements personnels, confirmées par Xavier le 21 août 2026. À revoir
// si l'entreprise change de forme juridique, de responsable ou d'hébergeur :
// une politique qui se trompe là-dessus est pire qu'une absence de politique.
const ENTITE = "Studios LT inc.";
const RESPONSABLE = "Guillaume Therrien";
const RESPONSABLE_COURRIEL = "guillaume@studioslt.com";
const HEBERGEUR = "Vercel";
// ───────────────────────────────────────────────────────────────────────────

const EN_VIGUEUR = "21 août 2026";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12 first:mt-0">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
        {children}
      </div>
    </section>
  );
}

export default function ConfidentialitePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <section className="border-b border-border">
          <div className="mx-auto max-w-3xl px-6 py-24 sm:py-28">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Studios LT
            </p>
            <h1 className="mt-6 text-balance text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              Politique de confidentialité
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Ce site recueille peu de renseignements. Cette page dit lesquels,
              pourquoi, à qui ils sont transmis et comment nous demander d&apos;y
              mettre fin.
            </p>
            <p className="mt-6 text-sm text-muted-foreground">
              En vigueur le {EN_VIGUEUR}.
            </p>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-3xl px-6 py-16 sm:py-20">
            <Section title="1. Portée et responsabilité">
              <p>
                Cette politique s&apos;applique au site studioslt.com : aux
                personnes qui le consultent et à celles qui réservent un appel
                découverte au moyen du formulaire de prise de rendez-vous.
              </p>
              <p>
                {ENTITE}{" "}
                est responsable des renseignements personnels qu&apos;elle
                détient. {RESPONSABLE}{" "}
                agit comme responsable de la protection des renseignements
                personnels et répond aux demandes à l&apos;adresse{" "}
                <a
                  href={`mailto:${RESPONSABLE_COURRIEL}`}
                  className="text-foreground underline underline-offset-4 transition-colors hover:text-brand"
                >
                  {RESPONSABLE_COURRIEL}
                </a>
                .
              </p>
            </Section>

            <Section title="2. Renseignements recueillis">
              <p>
                <strong className="font-medium text-foreground">
                  Prise de rendez-vous.
                </strong>{" "}
                Votre nom, votre adresse courriel, la description de votre besoin
                si vous en écrivez une, ainsi que la date, l&apos;heure et le
                fuseau horaire du créneau choisi. La description du besoin est
                facultative.
              </p>
              <p>
                <strong className="font-medium text-foreground">
                  Communications directes.
                </strong>{" "}
                Le contenu des courriels et des documents que vous nous
                transmettez de votre propre initiative, y compris par les
                adresses affichées sur le site.
              </p>
              <p>
                <strong className="font-medium text-foreground">
                  Données techniques.
                </strong>{" "}
                Les journaux de notre hébergeur consignent notamment
                l&apos;adresse IP, le type de navigateur et d&apos;appareil, la
                date, l&apos;heure et la ressource demandée. Notre formulaire de
                réservation conserve par ailleurs en mémoire, pour une heure, un
                décompte des demandes par adresse IP afin d&apos;empêcher les
                envois automatisés en rafale. Ce décompte est effacé à chaque
                redéploiement du site et ne sert à rien d&apos;autre.
              </p>
              <p>
                <strong className="font-medium text-foreground">
                  Mesure d&apos;audience.
                </strong>{" "}
                Les données décrites à la section 8.
              </p>
              <p>
                Le site ne comporte aucun formulaire de contact : les
                coordonnées affichées sont des liens qui ouvrent votre logiciel
                de courriel ou votre téléphone, sans que nous en soyons informés.
              </p>
            </Section>

            <Section title="3. Finalités">
              <ul className="list-disc space-y-2 pl-5">
                <li>Planifier et tenir l&apos;appel que vous avez réservé.</li>
                <li>
                  Comprendre votre besoin avant l&apos;appel et y donner suite.
                </li>
                <li>Répondre à vos questions et communiquer avec vous.</li>
                <li>
                  Exploiter le site, prévenir les abus, le pourriel et les
                  incidents de sécurité.
                </li>
                <li>
                  Comprendre de façon agrégée comment le site est consulté, afin
                  de l&apos;améliorer.
                </li>
                <li>
                  Respecter nos obligations légales, comptables et
                  contractuelles.
                </li>
              </ul>
              <p>
                Nous n&apos;utilisons pas ces renseignements pour prendre une
                décision entièrement automatisée à votre sujet, ni pour établir
                un profil publicitaire, ni pour vous envoyer des communications
                commerciales que vous n&apos;avez pas demandées.
              </p>
            </Section>

            <Section title="4. Consentement et choix">
              <p>
                Les renseignements du formulaire de réservation sont ceux que
                vous fournissez volontairement. Les champs facultatifs sont
                indiqués comme tels. Le nom, le courriel et le créneau sont
                nécessaires : sans eux, nous ne pouvons pas créer la rencontre ni
                vous en envoyer l&apos;invitation.
              </p>
              <p>
                Vous pouvez retirer votre consentement en tout temps en nous
                écrivant, sous réserve de nos obligations légales et
                contractuelles.
              </p>
            </Section>

            <Section title="5. Fournisseurs et communications">
              <p>
                Nous ne vendons ni ne louons vos renseignements. L&apos;accès est
                limité aux personnes de {ENTITE}{" "}
                qui en ont besoin.
              </p>
              <p>
                <strong className="font-medium text-foreground">
                  Google (Agenda et Meet).
                </strong>{" "}
                Lorsque vous réservez, nous créons un événement dans notre
                agenda Google. Votre nom apparaît dans le titre de
                l&apos;événement, la description de votre besoin dans sa
                description, et votre adresse courriel est ajoutée comme
                participante. Google vous envoie alors une invitation par
                courriel et génère un lien Google Meet pour la rencontre. Nous
                consultons également les plages occupées de nos agendas pour
                afficher les créneaux libres — cette consultation ne porte que
                sur nos propres agendas.
              </p>
              <p>
                <strong className="font-medium text-foreground">
                  Google Analytics.
                </strong>{" "}
                Voir la section 8.
              </p>
              <p>
                <strong className="font-medium text-foreground">
                  {HEBERGEUR}.
                </strong>{" "}
                Hébergement et diffusion du site, et journaux techniques qui en
                découlent.
              </p>
              <p>
                Nous pouvons également communiquer des renseignements si la loi
                l&apos;exige, sur ordonnance valide, ou pour protéger nos droits
                et la sécurité des personnes.
              </p>
            </Section>

            <Section title="6. Traitement hors Québec">
              <p>
                Google et {HEBERGEUR}{" "}
                exploitent des infrastructures internationales. Vos renseignements peuvent donc être traités ou
                conservés au Canada, aux États-Unis ou dans d&apos;autres
                territoires où ces fournisseurs opèrent, et les autorités de ces
                territoires pourraient y accéder conformément aux lois qui s&apos;y
                appliquent.
              </p>
              <p>
                Avant de confier des renseignements personnels à un fournisseur
                situé à l&apos;extérieur du Québec, nous appliquons les mesures
                exigées par la loi et limitons nos demandes aux données
                nécessaires.
              </p>
            </Section>

            <Section title="7. Conservation et destruction">
              <p>
                Nous conservons les renseignements le temps nécessaire aux fins
                pour lesquelles ils ont été recueillis : la tenue de
                l&apos;appel, le suivi qui en découle, la relation
                d&apos;affaires si elle se poursuit, puis les délais de
                prescription et nos obligations légales, fiscales et
                contractuelles.
              </p>
              <p>
                Au terme de ces délais, les renseignements sont détruits de
                façon sécuritaire ou anonymisés. Nos fournisseurs peuvent
                conserver des copies de sauvegarde pour une durée limitée.
              </p>
            </Section>

            <Section title="8. Témoins et mesure d'audience">
              <p>
                Ce site utilise{" "}
                <strong className="font-medium text-foreground">
                  Google Analytics 4
                </strong>{" "}
                pour mesurer sa fréquentation. Cet outil dépose des témoins
                (« cookies ») dans votre navigateur et transmet à Google des
                données telles que les pages consultées, la provenance de votre
                visite, votre type d&apos;appareil et de navigateur, ainsi
                qu&apos;une localisation approximative déduite de votre adresse
                IP. Il enregistre aussi le fait qu&apos;une réservation a été
                confirmée, sans aucune des données que vous avez saisies dans le
                formulaire.
              </p>
              <p>
                Nous consultons ces données de façon agrégée, pour savoir
                combien de personnes visitent le site et quelles pages les
                intéressent. Nous ne cherchons pas à vous identifier et nous ne
                nous en servons pas à des fins publicitaires.
              </p>
              <p>
                <strong className="font-medium text-foreground">
                  Comment vous y opposer.
                </strong>{" "}
                Vous pouvez bloquer ces témoins dans les réglages de votre
                navigateur, utiliser une extension de blocage, ou installer le{" "}
                <a
                  href="https://tools.google.com/dlpage/gaoptout"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 transition-colors hover:text-brand"
                >
                  module de désactivation de Google Analytics
                </a>{" "}
                offert par Google. Le site fonctionne normalement dans tous les
                cas : rien n&apos;y est conditionnel à la mesure d&apos;audience.
              </p>
              <p>
                Aucun autre témoin n&apos;est déposé sur les pages publiques du
                site. Nous n&apos;utilisons ni pixel publicitaire, ni régie
                publicitaire, ni outil de reciblage.
              </p>
            </Section>

            <Section title="9. Sécurité">
              <p>
                Nous appliquons des mesures administratives et techniques
                proportionnées à la sensibilité et à la quantité des
                renseignements : limitation de la collecte au strict nécessaire,
                accès restreint aux personnes qui en ont besoin, authentification
                renforcée sur les systèmes critiques, échanges protégés par des
                connexions chiffrées, et suivi des correctifs de sécurité de nos
                dépendances.
              </p>
              <p>
                Aucune méthode de transmission ou de conservation n&apos;est
                infaillible, et nous ne pouvons garantir une sécurité absolue.
              </p>
            </Section>

            <Section title="10. Incidents de confidentialité">
              <p>
                En cas d&apos;incident de confidentialité, nous procédons au
                confinement, à l&apos;évaluation des conséquences, à la
                correction et à la consignation de l&apos;incident dans le
                registre prévu par la loi.
              </p>
              <p>
                Lorsque l&apos;incident présente un risque de préjudice sérieux,
                nous en avisons la Commission d&apos;accès à l&apos;information
                du Québec ainsi que les personnes concernées, conformément à la
                loi.
              </p>
            </Section>

            <Section title="11. Vos droits">
              <p>
                Sous réserve des conditions prévues par la loi, vous pouvez
                demander l&apos;accès aux renseignements personnels que nous
                détenons à votre sujet, leur rectification s&apos;ils sont
                inexacts ou incomplets, leur suppression lorsqu&apos;ils ne sont
                plus nécessaires, le retrait de votre consentement, ainsi que la
                communication des renseignements informatisés dans un format
                technologique structuré et couramment utilisé.
              </p>
              <p>
                Écrivez à{" "}
                <a
                  href={`mailto:${RESPONSABLE_COURRIEL}`}
                  className="text-foreground underline underline-offset-4 transition-colors hover:text-brand"
                >
                  {RESPONSABLE_COURRIEL}
                </a>{" "}
                en décrivant votre demande. Nous procéderons à une vérification
                raisonnable de votre identité et vous répondrons dans les délais
                prévus par la loi, en motivant tout refus par écrit.
              </p>
              <p>
                Vous pouvez aussi porter plainte auprès de la Commission
                d&apos;accès à l&apos;information du Québec ou, selon le
                contexte, du Commissariat à la protection de la vie privée du
                Canada.
              </p>
            </Section>

            <Section title="12. Personnes mineures">
              <p>
                Nos services s&apos;adressent aux entreprises et non aux
                personnes de moins de 14 ans. Nous ne recueillons pas sciemment
                de renseignements auprès de mineurs. Un parent ou tuteur peut
                nous demander la suppression de renseignements transmis par
                erreur.
              </p>
            </Section>

            <Section title="13. Modifications">
              <p>
                Nous pouvons modifier cette politique pour refléter
                l&apos;évolution de nos pratiques, de nos fournisseurs ou du
                droit applicable. La version en vigueur est publiée sur cette
                page avec sa date d&apos;entrée en vigueur, et les modifications
                importantes sont signalées de façon adéquate.
              </p>
            </Section>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
