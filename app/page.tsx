import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Products from "@/components/Products";
import Strengths from "@/components/Strengths";
import Process from "@/components/Process";
import Categories from "@/components/Categories";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollRevealProvider from "@/components/ScrollRevealProvider";
import LogoPage from "@/components/LogoPage";

export default function Home() {
  return (
    <ScrollRevealProvider>
      <Navbar />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Products />
        <Strengths />
        <Process />
        <LogoPage />
        {/* Size-chart section is ready in components/Collections.tsx — add <Collections /> here to show it. */}
        <Categories />
        <Contact />
      </main>
      <Footer />
    </ScrollRevealProvider>
  );
}
