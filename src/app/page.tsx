import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { Revolution } from "@/components/site/revolution";
import { Services } from "@/components/site/services";
import { ClientStories } from "@/components/site/client-stories";
import { Approach } from "@/components/site/approach";
import { Signatures } from "@/components/site/signatures";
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
        <Services />
        {showClients && <ClientStories />}
        <Founders />
        <Approach />
        {/* <Reviews /> — section Avis Google retirée pour débuter */}
        <Signatures />
        <Contact />
        <Revolution />
      </main>
      <Footer />
    </>
  );
}
