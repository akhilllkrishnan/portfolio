import { Nav } from "./components/Nav";
import { ScrollProgress } from "./components/ScrollProgress";
import { Hero } from "./components/Hero";
import { SelectedWorks } from "./components/SelectedWorks";
import { FeaturedTools } from "./components/FeaturedTools";
import { Logos } from "./components/Logos";
import { About } from "./components/About";
import { Testimonials } from "./components/Testimonials";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { PortfolioBadge } from "./components/PortfolioBadge";
import { CommandPalette } from "./components/CommandPalette";

export default function App() {
  return (
    <div className="min-h-screen bg-page p-[10px]">
      <ScrollProgress />
      <Nav />
      <main className="overflow-hidden rounded-[20px]">
        <Hero />
        <SelectedWorks />
        <FeaturedTools />
        <Logos />
        <About />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
      <PortfolioBadge />
      <CommandPalette />
    </div>
  );
}
