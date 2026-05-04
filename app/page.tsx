import { About } from "@/components/About";
import { CallFab } from "@/components/CallFab";
import { CtaBand } from "@/components/CtaBand";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CtaBand />
        <Services />
        <About />
        <Process />
        <Footer />
      </main>
      <CallFab />
    </>
  );
}
