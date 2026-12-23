import { useEffect } from 'react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsServicesSection from './components/SkillsServicesSection';
import ResultsSection from './components/ResultsSection';
import WebsitesSection from './components/WebsitesSection';
import SocialDesignsSection from './components/SocialDesignsSection';
import EducationToolsSection from './components/EducationToolsSection';
import ContactFooterSection from './components/ContactFooterSection';

export default function App() {
  useEffect(() => {
    // Scroll-to-top preservation on load from existing portfolio
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    }

    // Scroll reveal animation observer
    const elements = Array.from(document.querySelectorAll('.reveal'));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('on');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    elements.forEach((el, idx) => {
      (el as HTMLElement).style.transitionDelay = `${(idx % 5) * 0.05}s`;
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#04080f] text-[#e8edf5] selection:bg-[#2563eb] selection:text-white">
      <CustomCursor />
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <SkillsServicesSection />
        <ResultsSection />
        <WebsitesSection />
        <SocialDesignsSection />
        <EducationToolsSection />
        <ContactFooterSection />
      </main>
    </div>
  );
}
