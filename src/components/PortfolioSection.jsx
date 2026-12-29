import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Award, Code2, Cpu, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATES, PROJECTS, TECH_STACK } from '../data/portfolioData';
import { assetUrl } from '../lib/assets';
import ScrambleHeading from './ScrambleHeading';

gsap.registerPlugin(ScrollTrigger);

const TABS = [
  { id: 'projects', label: 'Projects', icon: Code2 },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'achievements', label: 'Achievements', icon: Trophy },
  { id: 'techstack', label: 'Tech Stack', icon: Cpu },
];

export default function PortfolioSection({ onUiInteraction }) {
  const [activeTab, setActiveTab] = useState('projects');
  const sectionRef = useRef(null);
  const tabRefs = useRef({});
  const panelRefs = useRef({});

  useEffect(() => {
    if (!Object.hasOwn(HTMLElement.prototype, 'focusGroup')) {
      import('https://esm.sh/@microsoft/focusgroup-polyfill')
        .then((mod) => mod.polyfill?.())
        .catch(() => {});
    }
  }, []);

  useEffect(() => {
    TABS.forEach((tab) => {
      const panelEl = panelRefs.current[tab.id];
      if (!panelEl) return;
      if (tab.id === activeTab) {
        panelEl.removeAttribute('hidden');
        panelEl.tabIndex = 0;
      } else {
        panelEl.setAttribute('hidden', 'until-found');
        panelEl.removeAttribute('tabindex');
      }
    });

    const activeBtn = tabRefs.current[activeTab];
    activeBtn?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [activeTab]);

  useEffect(() => {
    const cleanups = TABS.map((tab) => {
      const panelEl = panelRefs.current[tab.id];
      if (!panelEl) return null;
      const handler = () => setActiveTab(tab.id);
      panelEl.addEventListener('beforematch', handler);
      return () => panelEl.removeEventListener('beforematch', handler);
    }).filter(Boolean);

    return () => cleanups.forEach((fn) => fn());
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from(`#panel-${activeTab} [data-portfolio-item]`, {
        y: 22,
        opacity: 0,
        duration: 0.45,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'all',
      });
    }, el);

    return () => ctx.revert();
  }, [activeTab]);

  const handleTabKeyDown = (e, index) => {
    if (Object.hasOwn(HTMLElement.prototype, 'focusGroup')) return;
    const keyMap = {
      ArrowRight: (index + 1) % TABS.length,
      ArrowLeft: (index - 1 + TABS.length) % TABS.length,
      Home: 0,
      End: TABS.length - 1,
    };
    if (!(e.key in keyMap)) return;
    e.preventDefault();
    const nextTab = TABS[keyMap[e.key]];
    setActiveTab(nextTab.id);
    tabRefs.current[nextTab.id]?.focus();
  };

  return (
    <section id="portfolio" className="section portfolio" ref={sectionRef}>
      <div className="container">
        <ScrambleHeading text="Portfolio" id="portfolioHeading" tabIndex={-1} />

        <div className="portfolio-tablist-wrap">
          <div
            className="portfolio-tablist"
            role="tablist"
            aria-label="Portfolio showcase"
            {...{ focusgroup: 'tablist nomemory' }}
          >
            {TABS.map((tab, idx) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  ref={(node) => {
                    tabRefs.current[tab.id] = node;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${tab.id}`}
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  {...(isSelected ? { focusgroupstart: '' } : {})}
                  onClick={() => {
                    onUiInteraction?.();
                    setActiveTab(tab.id);
                  }}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Panel */}
        <div
          ref={(node) => {
            panelRefs.current.projects = node;
          }}
          role="tabpanel"
          id="panel-projects"
          aria-labelledby="tab-projects"
          tabIndex={0}
        >
          <div className="tabpanel-inner card-grid projects-grid">
            {PROJECTS.map((project) => {
              const githubAction = project.actions.find((a) => a.href.includes('github.com'));
              return (
                <article key={project.slug} className="card project-card" data-portfolio-item>
                  <div className="project-thumb-wrap">
                    <img
                      src={assetUrl(project.image)}
                      alt={project.imageAlt}
                      className="project-thumb"
                      loading="lazy"
                      width="600"
                      height="360"
                    />
                  </div>
                  <div className="card-body">
                    <h3>{project.title}</h3>
                    <p>{project.shortDescription}</p>
                    <div className="card-actions">
                      <Link
                        to={`/project/${project.slug}`}
                        viewTransition
                        className="btn btn-secondary btn-sm"
                        onClick={onUiInteraction}
                      >
                        <span>Details</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                      {githubAction && (
                        <a
                          href={githubAction.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-secondary btn-sm"
                          onClick={onUiInteraction}
                        >
                          <span>GitHub</span>
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Certificates Panel */}
        <div
          ref={(node) => {
            panelRefs.current.certificates = node;
          }}
          role="tabpanel"
          id="panel-certificates"
          aria-labelledby="tab-certificates"
          hidden
        >
          <div className="tabpanel-inner card-grid">
            {CERTIFICATES.map((cert) => (
              <article key={cert.id} className="card cert-card" data-portfolio-item>
                <div className="cert-art">
                  <Award size={28} aria-hidden="true" />
                  <span className="cert-badge-pill">
                    {cert.issuer} · {cert.year}
                  </span>
                </div>
                <div className="card-body">
                  <h3>{cert.title}</h3>
                  <p>{cert.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Achievements Panel */}
        <div
          ref={(node) => {
            panelRefs.current.achievements = node;
          }}
          role="tabpanel"
          id="panel-achievements"
          aria-labelledby="tab-achievements"
          hidden
        >
          <div className="tabpanel-inner card-grid">
            {ACHIEVEMENTS.map((achv) => (
              <article key={achv.id} className="card achv-card" data-portfolio-item>
                <div className="achv-num">{achv.metric}</div>
                <div className="card-body">
                  <h3>{achv.title}</h3>
                  <p>{achv.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Tech Stack Panel */}
        <div
          ref={(node) => {
            panelRefs.current.techstack = node;
          }}
          role="tabpanel"
          id="panel-techstack"
          aria-labelledby="tab-techstack"
          hidden
        >
          <div className="tabpanel-inner tech-grid">
            {TECH_STACK.map((tech) => (
              <div key={tech.name} className="tech-tile" data-portfolio-item>
                <span
                  className={`tech-ico${tech.darkText ? ' is-dark-text' : ''}`}
                  style={{ '--c': tech.color }}
                >
                  {tech.badge}
                </span>
                <span>{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
