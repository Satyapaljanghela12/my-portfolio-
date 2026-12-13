import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Intro from "@/components/Intro";
import LightPlay from "@/components/LightPlay";
import Cat from "@/components/Cat";
import ScrollEffects from "@/components/ScrollEffects";
import { MusicProvider } from "@/components/MusicPlayer";

export default function Home() {
  return (
    <MusicProvider>
      <a className="skip" href="#hero">Skip to content</a>
      <LightPlay />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
      <Cat />
      <Intro />
      <ScrollEffects />
    </MusicProvider>
  );
}
