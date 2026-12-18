import { Build } from "@/components/Build";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { Fit } from "@/components/Fit";
import { Footer } from "@/components/Footer";
import { Goals } from "@/components/Goals";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { How } from "@/components/How";
import { Method } from "@/components/Method";
import { Pricing } from "@/components/Pricing";
import { Ticker } from "@/components/Ticker";

export default function HomePage() {
  return (
    <>
      <Header />
      <main id="contenuto">
        <Hero />
        <Ticker />
        <Method />
        <Goals />
        <Build />
        <How />
        <Fit />
        <Faq />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
