import { useEffect, useState, type MouseEvent } from 'react';
import { Check, Expand, Shield, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

const PROJECT_IMAGES: Record<ProjectItem['visualType'], string> = {
  aura: '/images/project-aura.jpg',
  messaging: '/images/project-messaging.jpg',
  verification: '/images/project-verification.jpg',
};

function ProjectCard({
  project,
  onInspect,
}: {
  project: ProjectItem;
  onInspect: (project: ProjectItem) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 5).toFixed(2)),
      ry: Number((px * 6).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <article
      className="project-card glass-card reveal"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
    >
      <div className="project-media-wrap">
        <img
          src={PROJECT_IMAGES[project.visualType]}
          alt={`${project.title} conceptual visual preview`}
          className="project-media-img"
          loading="lazy"
        />
        <div className="project-media-overlay">
          <span className="project-number-pill">Project {project.number}</span>
          {project.status && (
            <span className="project-status-pill">{project.status}</span>
          )}
        </div>

        <button
          type="button"
          className="project-inspect-btn"
          onClick={() => onInspect(project)}
          aria-label={`Inspect ${project.title} details`}
        >
          <Expand size={15} />
          <span>Overview</span>
        </button>
      </div>

      <div className="project-body">
        <div className="project-tags-row">
          <span className="project-tags-label">{project.badgeLabel}:</span>
          <div className="project-tags">
            {project.tags.map((tag) => (
              <span key={tag} className="project-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>

        <div className="project-features-wrap">
          <h4 className="project-features-heading">Key Features</h4>
          <ul className="project-features-list">
            {project.features.map((feature) => (
              <li key={feature} className="project-feature-item">
                <span className="feature-check-icon" aria-hidden="true">
                  <Check size={12} strokeWidth={2.8} />
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="section-header reveal">
          <div className="section-eyebrow">
            <span className="section-eyebrow-dot" />
            <span>Selected Work</span>
          </div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Security-focused software, endpoint control tooling, and
            trust-oriented platform architecture.
          </p>
        </div>

        <div className="projects-gallery">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onInspect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {selectedProject && (
        <div
          className="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-modal glass-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project overview"
            >
              <X size={18} />
            </button>

            <div className="modal-media">
              <img
                src={PROJECT_IMAGES[selectedProject.visualType]}
                alt={`${selectedProject.title} visual preview`}
              />
            </div>

            <div className="modal-content">
              <div className="modal-badges">
                <span className="project-number-pill">
                  Project {selectedProject.number}
                </span>
                {selectedProject.status && (
                  <span className="project-status-pill">
                    {selectedProject.status}
                  </span>
                )}
              </div>

              <h3 id="project-modal-title" className="modal-title">
                {selectedProject.title}
              </h3>
              <p className="modal-subtitle">{selectedProject.subtitle}</p>
              <p className="modal-description">{selectedProject.description}</p>

              <div className="project-tags-row">
                <span className="project-tags-label">
                  {selectedProject.badgeLabel}:
                </span>
                <div className="project-tags">
                  {selectedProject.tags.map((tag) => (
                    <span key={tag} className="project-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="modal-features">
                <h4 className="project-features-heading">
                  <Shield size={15} />
                  <span>Capabilities &amp; Architecture</span>
                </h4>
                <ul className="project-features-list modal-features-grid">
                  {selectedProject.features.map((feature) => (
                    <li key={feature} className="project-feature-item">
                      <span className="feature-check-icon" aria-hidden="true">
                        <Check size={12} strokeWidth={2.8} />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
