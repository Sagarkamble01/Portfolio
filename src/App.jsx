import { MotionConfig } from 'framer-motion';
import { SpeedInsights } from '@vercel/speed-insights/react';
import {
  BackgroundBlobs,
  CursorGlow,
  PageIntroOverlay,
  ScrollProgressBar,
} from './components/AmbientEffects';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Process from './components/Process';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-pearl text-body">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:border focus:border-gold focus:bg-pearl focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-espresso"
        >
          Skip to main content
        </a>

        <ScrollProgressBar />
        <PageIntroOverlay />
        <BackgroundBlobs />
        <CursorGlow />

        <Navbar />

        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Services />
          <Projects />
          <Experience />
          <Process />
          <Contact />
        </main>

        <Footer />
      </div>
      <SpeedInsights />
    </MotionConfig>
  );
}
