import { useLocation, useNavigate } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer({ onOpenTelegram, onUiInteraction }) {
  const location = useLocation();
  const navigate = useNavigate();

  const goSection = (id) => {
    onUiInteraction?.();
    if (location.pathname !== '/') {
      navigate('/', { viewTransition: true, state: { scrollTo: id } });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    }
  };

  const scrollTop = () => {
    onUiInteraction?.();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <p className="footer-brand mono">
              <span className="blue">&gt;_</span> {PROFILE.brand}
            </p>
            <p className="footer-tag">
              Computer Science Student &amp; Software Developer based in {PROFILE.location}.
            </p>
          </div>

          <div>
            <p className="footer-head">NAVIGATION</p>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={() => goSection('home')}>
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => goSection('about')}>
                  About
                </button>
              </li>
              <li>
                <button type="button" onClick={() => goSection('portfolio')}>
                  Portfolio
                </button>
              </li>
              <li>
                <button type="button" onClick={() => goSection('contact')}>
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <p className="footer-head">CONNECT</p>
            <div className="find-me-icons">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-square"
                aria-label="GitHub"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </a>
              <button
                type="button"
                className="icon-square"
                aria-label="Telegram (show QR code)"
                onClick={onOpenTelegram}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="m20.665 3.717-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l-.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z" />
                </svg>
              </button>
              <a
                href={PROFILE.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-square"
                aria-label="Facebook"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a href={`mailto:${PROFILE.email}`} className="icon-square" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 {PROFILE.name}. All rights reserved.</p>
          <button type="button" className="btn btn-secondary btn-sm" onClick={scrollTop}>
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
