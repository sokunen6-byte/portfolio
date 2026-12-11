import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import PortfolioSection from '../components/PortfolioSection';
import ContactSection from '../components/ContactSection';

export default function HomePage({ ready, onOpenTelegram, onUiInteraction }) {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.state?.scrollTo || (location.hash ? location.hash.slice(1) : null);
    if (!targetId) return undefined;

    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      }
    }, 60);

    return () => clearTimeout(timer);
  }, [location]);

  return (
    <main>
      <HeroSection
        ready={ready}
        onOpenTelegram={onOpenTelegram}
        onUiInteraction={onUiInteraction}
      />
      <AboutSection onUiInteraction={onUiInteraction} />
      <PortfolioSection onUiInteraction={onUiInteraction} />
      <ContactSection
        onOpenTelegram={onOpenTelegram}
        onUiInteraction={onUiInteraction}
      />
    </main>
  );
}
