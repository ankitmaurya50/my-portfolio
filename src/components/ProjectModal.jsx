import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ExternalLink, Github, X } from 'lucide-react';

export default function ProjectModal({ project, onClose, onRequestSimilar }) {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const hasLive = project.liveUrl && project.liveUrl !== '#';
  const hasRepo = project.repoUrl && project.repoUrl !== '#';

  return (
    <motion.div
      className="modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <motion.div
        className="modal-panel"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.96 }}
        transition={{ duration: 0.24 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close project details"
        >
          <X size={18} />
        </button>

        <div
          className="project-preview"
          style={{
            background: project.accentGradient,
            aspectRatio: '16 / 6.2',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <div className="project-preview__mock" style={{ maxWidth: 460, margin: '0 auto' }}>
            <div className="project-preview__top">
              <div className="window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="project-preview__url">{project.domain}</span>
            </div>
            <div className="project-preview__kpis">
              {project.kpis.map((kpi) => (
                <div key={kpi.label} className="project-preview__kpi">
                  <strong>{kpi.value}</strong>
                  <span>{kpi.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-body">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
            <span className="badge badge--accent">{project.category}</span>
            <span className="badge">{project.year}</span>
          </div>

          <h3
            id="project-modal-title"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', marginBottom: 10 }}
          >
            {project.title}
          </h3>
          <p>{project.summary}</p>

          <div className="modal-grid">
            <div className="modal-box">
              <h4>Challenge</h4>
              <p>{project.problem}</p>
            </div>
            <div className="modal-box">
              <h4>Solution</h4>
              <p>{project.solution}</p>
            </div>
          </div>

          <div className="modal-metrics">
            {project.results.map((item) => (
              <div key={item.label} className="modal-metric">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 22 }}>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.74rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--text-muted)',
                marginBottom: 10,
              }}
            >
              Deliverables &amp; Stack
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              {[...project.deliverables, ...project.tags].map((item) => (
                <span key={item} className="tag">
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn--primary"
              onClick={() => onRequestSimilar(project.serviceValue)}
            >
              Build something similar <ArrowRight size={16} />
            </button>

            {hasLive && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--secondary"
              >
                Live Demo <ExternalLink size={15} />
              </a>
            )}
            {hasRepo && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--ghost"
              >
                Source Code <Github size={15} />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
