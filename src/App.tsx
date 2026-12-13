import { Architecture } from "./components/site/Architecture";
import { Features } from "./components/site/Features";
import { Footer } from "./components/site/Footer";
import { Hero } from "./components/site/Hero";
import { Showcase } from "./components/site/Showcase";
import { SiteNav } from "./components/site/SiteNav";
import { TechStack } from "./components/site/TechStack";
import { TrackerSection } from "./components/site/TrackerSection";

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <SiteNav />
      <main>
        <Hero />
        <TrackerSection />
        <Features />
        <Architecture />
        <TechStack />
        <Showcase />
      </main>
      <Footer />
    </div>
  );
}
