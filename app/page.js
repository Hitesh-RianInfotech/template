import Hero from './components/Hero';
import Benefits from './components/Benefits';
import Stats from './components/Stats';
import Results from './components/Results';
import AgentBundle from './components/AgentBundle';
import Bonuses from './components/Bonuses';
import Pricing from './components/Pricing';
import About from './components/About';
import FAQ from './components/FAQ';
import StickyBar from './components/StickyBar';
import TestimonialsCarousel from './components/TestimonialsCarousel';
import ThreeFormsSection from './components/ThreeFormsSection';

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Hero />
      <Benefits />
      <Stats />
      <Results />
      <TestimonialsCarousel />
      <AgentBundle />
      <ThreeFormsSection />
      <Bonuses />
      <Pricing />
      <About />
      <FAQ />
      <StickyBar />
    </div>
  );
}
