import { MotionConfig } from "framer-motion";

import AmbientLight from "./components/AmbientLight";
import Footer from "./components/Footer";
import NavPill from "./components/NavPill";
import Spotlight from "./components/Spotlight";
import TechStrip from "./components/TechStrip";
import About from "./sections/About";
import Architecture from "./sections/Architecture";
import Certifications from "./sections/Certifications";
import Contact from "./sections/Contact";
import Experience from "./sections/Experience";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">Skip to content</a>
      <AmbientLight />
      <Spotlight />
      <NavPill />

      {/* No background here: it would cover the ambient light. The base colour is on <html>. */}
      <div className="relative z-10">
        {/* Clips the project ring's side cards, so the page never scrolls sideways */}
        <main id="main" tabIndex={-1} className="overflow-x-clip outline-none">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Architecture />
          <Certifications />
          <TechStrip />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
