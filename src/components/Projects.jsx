import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolioData';
import ProjectModal from './ProjectModal';

function ProjectMockup({ project }) {
  if (project.image) {
    return (
      <div className="project-preview" style={{ padding: 0 }}>
        <img
          src={project.image}
          alt={project.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
    );
  }

  return (
    <div className="project-preview" style={{ background: project.accentGradient }}>
      <div className="project-preview__mock">
        <div className="project-preview__top">
          <div className="window-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <span className="project-preview__url">{project.domain}</span>
        </div>

        <div className="project-preview__body">
          <div className="project-preview__kpis">
            {project.kpis.map((kpi) => (
              <div key={kpi.label} className="project-preview__kpi">
                <strong>{kpi.value}</strong>
                <span>{kpi.label}</span>
              </div>
            ))}
          </div>

          <div className="project-preview__bars" aria-hidden="true">
            {project.bars.map((height, i) => (
              <span key={i} style={{ height: `${height}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects({ onRequestSimilar }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          <span className="eyebrow">Projects</span>
          <h2 className="section-title">Recent projects I’ve worked on.</h2>
          <p className="section-subtitle">
            Real web apps, admin panels, and frontend builds from my work across React,
            Laravel, payments, and APIs. Click any card to view details.
          </p>
        </motion.div>

        <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
          {PROJECT_CATEGORIES.map((category) => {
            const active = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                className={`filter-btn ${active ? 'filter-btn--active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterPill"
                    className="filter-btn__pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  />
                )}
                <span className="filter-btn__label">{category}</span>
              </button>
            );
          })}
        </div>

        <motion.div layout className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.button
                key={project.id}
                type="button"
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="project-card"
                onClick={() => setSelectedProject(project)}
              >
                <ProjectMockup project={project} />

                <div className="project-card__body">
                  <div className="project-card__meta">
                    <span className="project-card__category">{project.category}</span>
                    <span className="project-card__year">{project.year}</span>
                  </div>

                  <h3 className="project-card__title">{project.title}</h3>
                  <p className="project-card__summary">{project.summary}</p>

                  <div className="project-card__tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="project-card__footer">
                    <span className="project-card__outcome">{project.outcome}</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                      View <ArrowUpRight size={15} />
                    </span>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onRequestSimilar={(serviceValue) => {
              setSelectedProject(null);
              onRequestSimilar(serviceValue);
            }}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
