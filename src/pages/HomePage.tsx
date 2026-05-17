import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { HeroSection } from '../components/sections/HeroSection';
import { AboutSection } from '../components/sections/AboutSection';
import { HobbiesSection } from '../components/sections/HobbiesSection';
import { SkillsSection } from '../components/sections/SkillsSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { ContactSection } from '../components/sections/ContactSection';
import { TechMarquee } from '../components/ui/TechMarquee';
import { JumpScareButton } from '../components/ui/JumpScareButton';

export function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg text-text">
      <Navbar />
      <JumpScareButton />
      <main className="flex-1">
        <HeroSection />
        <TechMarquee />
        <AboutSection />
        <HobbiesSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
