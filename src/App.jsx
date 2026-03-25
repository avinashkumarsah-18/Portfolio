import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import AchievementsSection from './components/AchievementsSection';
import CertificatesSection from './components/CertificatesSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { portfolioData } from './data/portfolioData';

function App() {
  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />
      <Navbar brand={portfolioData.hero.brand} />
      <main>
        <HeroSection hero={portfolioData.hero} contact={portfolioData.contact} />
        <AboutSection about={portfolioData.about} />
        <SkillsSection skills={portfolioData.skills} />
        <ProjectsSection projects={portfolioData.projects} />
        <AchievementsSection achievements={portfolioData.achievements} />
        <CertificatesSection certificates={portfolioData.certificates} />
        <ContactSection contact={portfolioData.contact} />
      </main>
      <Footer name={portfolioData.hero.name} />
    </div>
  );
}

export default App;
