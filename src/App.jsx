import AboutSection from "./sections/AboutSection";
import CaseStudySection from "./sections/CaseStudySection";
import ContactSection from "./sections/ContactSection";
import HeroSection from "./sections/HeroSection";
import ProjectsSection from "./sections/ProjectsSection";
import ServicesSection from "./sections/ServicesSection";
import SkillsSection from "./sections/SkillsSection";

function App() {
  return (
    <div className="min-h-screen text-white bg-[radial-gradient(circle_at_20%_10%,#7c3aed33,transparent_25%),radial-gradient(circle_at_80%_20%,#db277733,transparent_25%),linear-gradient(135deg,#071525,#12091f,#050505,#260516)]">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
    </div>
  );
}

export default App;
