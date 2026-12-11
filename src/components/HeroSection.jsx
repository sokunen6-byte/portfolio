import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import Lanyard from './Lanyard';

export default function HeroSection({ ready, onOpenTelegram, onUiInteraction }) {
  const heroRef = useRef(null);
  const [typedText, setTypedText] = useState(PROFILE.typingTitles[0]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const titles = PROFILE.typingTitles;
    let wordIndex = 0;
    let charIndex = titles[0].length;
    let deleting = true;
    let timerId;

    const loop = () => {
      const currentWord = titles[wordIndex];
      charIndex += deleting ? -1 : 1;
      setTypedText(currentWord.slice(0, charIndex));

      let delay = deleting ? 38 : 80;
      if (!deleting && charIndex === currentWord.length) {
        deleting = true;
        delay = 1800;
      } else if (deleting && charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % titles.length;
        delay = 340;
      }
      timerId = window.setTimeout(loop, delay);
    };

    timerId = window.setTimeout(loop, 1600);
    return () => clearTimeout(timerId);
  }, []);

  useEffect(() => {
    if (!ready || !heroRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-hero-anim]', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, heroRef);

    return () => ctx.revert();
  }, [ready]);

  const scrollToId = (id) => {
    onUiInteraction?.();
    const el = document.getElementById(id);
    if (el) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    }
  };

  return (
    <section id="home" className="section hero" ref={heroRef}>
      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 className="hero-title" data-hero-anim>
            <span className="hero-kicker-blue">Welcome to</span>
            <span className="hero-title-main">My Portfolio</span>
          </h1>

          <p className="hero-subtitle" data-hero-anim>
            <span>{typedText}</span>
            <span className="typing-caret" aria-hidden="true">
              |
            </span>
          </p>

          <p className="hero-bio" data-hero-anim>
            {PROFILE.heroBio}
          </p>

          <div className="btn-row" data-hero-anim>
            <button type="button" className="btn btn-primary" onClick={() => scrollToId('portfolio')}>
              <span>View Projects</span>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => scrollToId('contact')}>
              <Send size={16} aria-hidden="true" />
              <span>Contact Me</span>
            </button>
          </div>

          <div className="find-me" data-hero-anim>
            <span className="find-me-label">FIND ME</span>
            <div className="find-me-icons">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-square"
                aria-label="GitHub"
                onClick={onUiInteraction}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                </svg>
              </a>
              <button
                type="button"
                className="icon-square"
                aria-label="Telegram (show QR code)"
                onClick={() => {
                  onUiInteraction?.();
                  onOpenTelegram();
                }}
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
                onClick={onUiInteraction}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="hero-lanyard-col">
          <Lanyard />
        </div>
      </div>
    </section>
  );
}
