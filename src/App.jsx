import { MotionConfig } from "framer-motion";

import AmbientLight from "./components/AmbientLight";
import NavPill from "./components/NavPill";
import Spotlight from "./components/Spotlight";
import Hero from "./sections/Hero";
import {
  About, Architecture, Certifications, Contact, Experience, Projects, Skills,
} from "./sections/PreviousSections";
import { CONTACT } from "./data";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">Skip to content</a>
      <AmbientLight />
      <Spotlight />
      <NavPill />

      {/* No background here: it would cover the ambient light. The base colour is on <html>. */}
      <div className="relative z-10">
        {/* Clip cards that start off-screen before sliding in, so phones cannot scroll sideways */}
        <main id="main" tabIndex={-1} className="overflow-x-clip outline-none">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Architecture />
          <Certifications />
          <Contact />
        </main>
        <footer className="py-10 text-center text-sm text-muted">
          <span className="font-semibold text-white">{CONTACT.name}</span>
          <span className="mx-2">|</span>
          {CONTACT.title}
        </footer>
      </div>
    </MotionConfig>
  );
}
