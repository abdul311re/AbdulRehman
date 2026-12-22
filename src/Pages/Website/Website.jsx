import Hero from "../../Components/Website/Hero";
import Stats from "../../Components/Website/Stats";
import Services from "../../Components/Website/Services";
import FeaturedProject from "../../Components/Website/FeaturedProject";
import WhyChooseUs from "../../Components/Website/WhyChooseUs";
import TechnologyStack from "../../Components/Website/TechnologyStack";
import Testimonials from "../../Components/Website/Testimonials";
import CTA from "../../Components/Website/CTA";

// Header and footer intentionally omitted as requested.
export default function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#FEFDFD] text-[#000000]">
      <Hero />
      <Stats />
      <Services />
      <FeaturedProject />
      <WhyChooseUs />
      <TechnologyStack />
      <Testimonials />
      <CTA />
    </main>
  );
}