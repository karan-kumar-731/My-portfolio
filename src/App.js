import React, { Suspense, lazy } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ScrollProgress from "./components/ui/ScrollProgress";

// Code-split below-the-fold sections so the initial bundle stays lean.
const TechMarquee = lazy(() => import("./components/TechMarquee"));
const About = lazy(() => import("./components/About"));
const Skills = lazy(() => import("./components/Skills"));
const Experience = lazy(() => import("./components/Experience"));
const Projects = lazy(() => import("./components/Projects"));
const FeaturedProducts = lazy(() => import("./components/FeaturedProducts"));
const Architecture = lazy(() => import("./components/Architecture"));
const AIIntegrations = lazy(() => import("./components/AIIntegrations"));
const GitHubStats = lazy(() => import("./components/GitHubStats"));
const Workflow = lazy(() => import("./components/Workflow"));
const Achievements = lazy(() => import("./components/Achievements"));
const Testimonials = lazy(() => import("./components/Testimonials"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

const SectionFallback = () => (
  <div className="flex justify-center py-16" aria-hidden="true">
    <span className="h-8 w-8 animate-spin rounded-full border-2 border-white/10 border-t-brand-400" />
  </div>
);

function App() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Suspense fallback={<SectionFallback />}>
          <TechMarquee />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <FeaturedProducts />
          <Architecture />
          <AIIntegrations />
          <GitHubStats />
          <Workflow />
          <Achievements />
          <Testimonials />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
}

export default App;
