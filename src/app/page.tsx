import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import Process from "@/components/Process";
import Calculator from "@/components/Calculator";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SectionSep from "@/components/SectionSep";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-[var(--background)] overflow-x-hidden">
      <Navbar />
      <Hero />
      <SectionSep />
      <About />
      <SectionSep />
      <Services />
      <SectionSep />
      <Portfolio />
      <SectionSep />
      <Process />
      <SectionSep />
      <Calculator />
      <SectionSep />
      <Contact />
      <Footer />
    </main>
  );
}

