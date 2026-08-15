import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { CloudTransition } from "@/components/site/cloud-transition";
import { Revolution } from "@/components/site/revolution";
import { Services } from "@/components/site/services";
import { Projects } from "@/components/site/projects";
import { FormationTeaser } from "@/components/site/formation-teaser";
import { ClientStories } from "@/components/site/client-stories";
import { Founders } from "@/components/site/founders";
// import { Reviews } from "@/components/site/reviews"; // section Avis Google retirée pour débuter
import { Contact } from "@/components/site/contact";
import { Footer } from "@/components/site/footer";

// Section témoignages clients masquée temporairement (réactiver en repassant à true).
const showClients = false;

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <CloudTransition />
        <Services />
        <Projects />
        {showClients && <ClientStories />}
        <Founders />
        <FormationTeaser />
        {/* <Reviews />, section Avis Google retirée pour débuter */}
        <Contact />
        <Revolution />
      </main>
      <Footer />
    </>
  );
}
