import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Volume2, VolumeX } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ soundEnabled, onToggleSound, onUiInteraction }) {
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();
  const isDetailRoute = location.pathname.startsWith('/project/');

  useEffect(() => {
    if (isDetailRoute) {
      setActiveSection('portfolio');
      return;
    }

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-42% 0px -50% 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [isDetailRoute, location.pathname]);

  const handleNavClick = (sectionId) => {
    onUiInteraction?.();
    if (location.pathname !== '/') {
      navigate('/', { viewTransition: true, state: { scrollTo: sectionId } });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <header className="top-pill-header">
      <nav className="pill-nav" aria-label="Primary">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`pill-link${activeSection === item.id ? ' active' : ''}`}
            onClick={() => handleNavClick(item.id)}
          >
            {item.label}
          </button>
        ))}
        <span className="nav-divider" aria-hidden="true" />
        <button
          type="button"
          className="sound-toggle"
          aria-pressed={soundEnabled}
          aria-label="Toggle UI sound effects"
          onClick={onToggleSound}
        >
          {soundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
        </button>
      </nav>
    </header>
  );
}
