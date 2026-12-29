import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Code2, GraduationCap, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { assetUrl } from '../lib/assets';
import ScrambleHeading from './ScrambleHeading';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection({ onUiInteraction }) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const portraitRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        setInView(visible);
      },
      { threshold: 0.2 }
    );
    io.observe(stage);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-about-col]', {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-tri-grid',
          start: 'top 82%',
          once: true,
        },
      });

      gsap.from('.music-vibe-card', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.music-vibe-card',
          start: 'top 86%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  const updateSpotlight = (clientX, clientY) => {
    const stage = stageRef.current;
    const frame = portraitRef.current || stage;
    if (!stage || !frame) return;
    const rect = frame.getBoundingClientRect();
    const xPct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    stage.style.setProperty('--hover-x', `${xPct.toFixed(1)}%`);
    stage.style.setProperty('--hover-y', `${yPct.toFixed(1)}%`);
  };

  const handlePointerEnter = (e) => {
    if (e.pointerType === 'touch') return;
    updateSpotlight(e.clientX, e.clientY);
    setHovered(true);
  };

  const handlePointerMove = (e) => {
    if (e.pointerType === 'touch') return;
    updateSpotlight(e.clientX, e.clientY);
    if (!hovered) setHovered(true);
  };

  const handlePointerLeave = () => {
    setHovered(false);
  };

  const handleToggleSuit = () => {
    // Click / tap toggles the full Spider-Man reveal; hover drives the spotlight
    setPinned((v) => !v);
  };

  const scrollToId = (id) => {
    onUiInteraction?.();
    const el = document.getElementById(id);
    if (el) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    }
  };

  const spiderVisible = hovered || pinned;

  return (
    <section id="about" className="section about" ref={sectionRef}>
      <div className="container">
        <ScrambleHeading text="About Me" />

        <div className="about-tri-grid">
          <div className="about-left" data-about-col>
            <span className="about-hi">Hi, I&apos;m</span>
            <h3 className="about-name">{PROFILE.name}</h3>
            <ul className="about-meta">
              <li>
                <MapPin size={16} className="blue" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </li>
              <li>
                <Mail size={16} className="blue" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </li>
              <li>
                <GraduationCap size={16} className="blue" aria-hidden="true" />
                <span>
                  {PROFILE.department.charAt(0) + PROFILE.department.slice(1).toLowerCase()} · {PROFILE.university}
                </span>
              </li>
            </ul>
            <button type="button" className="btn btn-primary" onClick={() => scrollToId('contact')}>
              Contact Me
            </button>
          </div>

          <div className="about-center" data-about-col>
            <div
              ref={stageRef}
              className={`about-portrait-stage${inView ? ' is-in-view' : ''}${hovered ? ' spider-hovered' : ''}${pinned ? ' spider-pinned' : ''}`}
              data-spider-visible={spiderVisible ? 'true' : 'false'}
              tabIndex={0}
              role="button"
              aria-pressed={pinned}
              aria-label="Sokun En portrait with interactive Spider-Man hover reveal"
              onPointerEnter={handlePointerEnter}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              onClick={handleToggleSuit}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setPinned((v) => !v);
                }
              }}
            >
              <div className="about-portrait-glow" aria-hidden="true" />
              <span className="about-portrait-orbit about-portrait-orbit-one" aria-hidden="true" />
              <span className="about-portrait-orbit about-portrait-orbit-two" aria-hidden="true" />
              <div className="about-portrait" ref={portraitRef}>
                <img
                  src={assetUrl('/images/about-portrait.png')}
                  alt="Sokun En portrait"
                  className="about-person-image"
                  loading="lazy"
                  width="853"
                  height="1024"
                  draggable={false}
                />
                <img
                  src={assetUrl('/images/spiderman-mask.png')}
                  alt=""
                  aria-hidden="true"
                  className="about-spider-image"
                  loading="lazy"
                  width="853"
                  height="1024"
                  draggable={false}
                />
              </div>
              <span className="about-portrait-spark" aria-hidden="true" />
            </div>
          </div>

          <div className="about-right" data-about-col>
            {PROFILE.aboutParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            <button type="button" className="btn btn-secondary" onClick={() => scrollToId('portfolio')}>
              <Code2 size={16} aria-hidden="true" />
              <span>View Projects</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="music-vibe-card">
          <div className="music-copy">
            <h3 className="music-title">
              A little music.
              <br />
              <span className="grad-text">A lot of ideas.</span>
            </h3>
            <p>Late-night coding, debugging, and deep focus sessions always pair best with a clean rotation.</p>
            <a
              href={PROFILE.spotifyPlaylistUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
              onClick={onUiInteraction}
            >
              <span>Daily Rotation on Spotify</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          <div className="music-embed">
            <iframe
              title="Spotify coding rotation playlist"
              src={PROFILE.spotifyEmbedUrl}
              width="100%"
              height="152"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
