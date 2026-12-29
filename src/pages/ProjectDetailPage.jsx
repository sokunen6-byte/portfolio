import { useEffect, useRef } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2 } from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { assetUrl } from '../lib/assets';

export default function ProjectDetailPage({ onUiInteraction }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const pageRef = useRef(null);
  const headingRef = useRef(null);

  const project = PROJECTS.find((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    headingRef.current?.focus({ preventScroll: true });

    const el = pageRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('[data-detail-anim]', {
        y: 24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
      });
    }, el);

    return () => ctx.revert();
  }, [slug]);

  if (!project) {
    return <Navigate to="/" replace />;
  }

  const handleBack = () => {
    onUiInteraction?.();
    navigate('/', { viewTransition: true, state: { scrollTo: 'portfolio' } });
  };

  const handleInternalAction = (href) => {
    onUiInteraction?.();
    const targetSection = href.includes('#') ? href.split('#')[1] : 'contact';
    navigate('/', { viewTransition: true, state: { scrollTo: targetSection } });
  };

  return (
    <main className="detail-page" ref={pageRef}>
      <div className="container">
        <div className="detail-topbar" data-detail-anim>
          <button type="button" className="btn btn-secondary btn-sm" onClick={handleBack}>
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back</span>
          </button>
          <p className="breadcrumb mono">
            Projects <span aria-hidden="true">›</span> <strong>{project.title}</strong>
          </p>
        </div>

        <div className="detail-grid">
          <div className="detail-copy" data-detail-anim>
            <h1 ref={headingRef} tabIndex={-1} className="detail-heading">
              {project.title}
            </h1>

            {project.fullDescription.map((para) => (
              <p key={para.slice(0, 24)}>{para}</p>
            ))}

            {project.highlights?.length > 0 && (
              <ul className="detail-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}

            <h2 className="detail-tech-title">
              <Code2 size={18} className="blue" aria-hidden="true" />
              <span>Technologies Used</span>
            </h2>
            <div className="pill-list">
              {project.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="btn-row">
              {project.actions.map((action) =>
                action.external ? (
                  <a
                    key={action.label}
                    href={action.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn btn-sm ${action.primary ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={onUiInteraction}
                  >
                    <span>{action.label}</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    key={action.label}
                    type="button"
                    className={`btn btn-sm ${action.primary ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => handleInternalAction(action.href)}
                  >
                    <span>{action.label}</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                )
              )}
            </div>
          </div>

          <div className="detail-media" data-detail-anim>
            <img src={assetUrl(project.image)} alt={project.imageAlt} width="800" height="480" />
          </div>
        </div>
      </div>
    </main>
  );
}
