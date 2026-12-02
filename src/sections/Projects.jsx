import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Folder,
  Layers,
  Lightbulb,
  Sparkles,
  Workflow,
  X,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import GlassCard from '../components/GlassCard';
import SectionTitle from '../components/SectionTitle';
import { projects } from '../data/projects';

/**
 * Scrollable modal displaying the full project story, workflow pipeline,
 * capabilities, learnings, and optional media.
 */
function ProjectStoryModal({ project, onClose }) {
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  const { story } = project;

  return (
    <motion.div
      className="project-modal__backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      onClick={onClose}
      role="presentation"
    >
      <motion.div
        className="project-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 18 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="project-modal__header">
          <div>
            <div className="project-modal__badge">
              <BookOpen size={13} aria-hidden="true" />
              <span>Story &amp; Walkthrough</span>
            </div>
            <h3 id="project-modal-title" className="project-modal__title">
              {project.title}
            </h3>
            <p className="project-modal__subtitle">{project.subtitle}</p>
          </div>

          <button
            type="button"
            className="project-modal__close"
            onClick={onClose}
            aria-label="Close project walkthrough"
          >
            <X size={20} />
          </button>
        </div>

        <div className="project-modal__body">
          {project.media && project.media.length > 0 && (
            <div className="project-modal__section">
              <div className="project-modal__media-grid">
                {project.media.map((item, idx) => (
                  <figure key={idx} className="project-modal__media-item">
                    {item.type === 'video' ? (
                      <video
                        src={item.src}
                        controls
                        playsInline
                        className="project-modal__media-el"
                      />
                    ) : (
                      <img
                        src={item.src}
                        alt={item.caption || `${project.title} preview ${idx + 1}`}
                        className="project-modal__media-el"
                      />
                    )}
                    {item.caption && (
                      <figcaption className="project-modal__media-caption">
                        {item.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </div>
          )}

          <div className="project-modal__section">
            <h4 className="project-modal__section-title">
              <Layers size={15} aria-hidden="true" />
              <span>Overview</span>
            </h4>
            <p className="project-modal__text">{story.explanation}</p>
          </div>

          <div className="project-modal__section">
            <h4 className="project-modal__section-title">
              <Workflow size={15} aria-hidden="true" />
              <span>Workflow Execution Pipeline</span>
            </h4>
            <div className="project-modal__pipeline">
              {story.pipeline.map((stage) => (
                <div key={stage.step} className="project-modal__step">
                  <span className="project-modal__step-num">{stage.step}</span>
                  <div>
                    <h5 className="project-modal__step-title">{stage.title}</h5>
                    <p className="project-modal__step-detail">{stage.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="project-modal__section">
            <h4 className="project-modal__section-title">
              <CheckCircle2 size={15} aria-hidden="true" />
              <span>Key Capabilities</span>
            </h4>
            <ul className="project-modal__capabilities">
              {story.capabilities.map((cap) => (
                <li key={cap} className="project-modal__capability-item">
                  <CheckCircle2 size={16} className="project-card__check" aria-hidden="true" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="project-modal__section">
            <div className="project-modal__learned-box">
              <h4 className="project-modal__section-title" style={{ marginBottom: '0.5rem' }}>
                <Lightbulb size={15} aria-hidden="true" />
                <span>What I Learned</span>
              </h4>
              <p className="project-modal__text">{story.learned}</p>
            </div>
          </div>

          <div className="project-modal__hashtags">
            {project.hashtags.map((tag) => (
              <span key={tag} className="project-modal__hashtag">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="project-modal__footer">
          <div className="project-modal__footer-links">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card__action-btn"
              >
                <FaGithub size={15} />
                <span>GitHub</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card__action-btn"
              >
                <ExternalLink size={15} />
                <span>Live Demo</span>
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="btn project-modal__close-btn"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

/**
 * Featured Projects section in a 2-column glassmorphism grid with
 * expandable Story & Walkthrough modal.
 */
export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Featured Projects"
          title="My Featured Projects"
          subtitle="AI-powered applications, agentic workflows, and privacy-conscious engineering systems."
        />

        <div className="projects__grid">
          {projects.map((project, index) => (
            <GlassCard key={project.id} className="project-card" delay={index * 0.08}>
              <div className="project-card__top">
                <div className="project-card__top-left">
                  <span className="project-card__folder" aria-hidden="true">
                    <Folder size={18} />
                  </span>
                  <span className="project-card__badge">
                    <Sparkles size={12} aria-hidden="true" />
                    <span>{project.badge}</span>
                  </span>
                </div>

                <div className="project-card__links">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="project-card__icon-btn"
                      title="GitHub"
                    >
                      <FaGithub size={16} />
                    </a>
                  ) : (
                    <span
                      className="project-card__icon-btn project-card__icon-btn--disabled"
                      aria-disabled="true"
                      title="GitHub link not added yet"
                    >
                      <FaGithub size={16} />
                    </span>
                  )}

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="project-card__icon-btn"
                      title="Live Demo"
                    >
                      <ExternalLink size={16} />
                    </a>
                  ) : (
                    <span
                      className="project-card__icon-btn project-card__icon-btn--disabled"
                      aria-disabled="true"
                      title="Live Demo link not added yet"
                    >
                      <ExternalLink size={16} />
                    </span>
                  )}
                </div>
              </div>

              <h3 className="project-card__title">{project.title}</h3>

              <ul className="project-card__features">
                {project.features.map((feature) => (
                  <li key={feature} className="project-card__feature-item">
                    <CheckCircle2 size={16} className="project-card__check" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="project-card__stack">
                {project.techStack.map((tech) => (
                  <span key={tech} className="tag-chip tag-chip--muted">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-card__footer">
                <div className="project-card__footer-links">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card__action-btn"
                    >
                      <FaGithub size={15} />
                      <span>GitHub</span>
                    </a>
                  ) : (
                    <span
                      className="project-card__action-btn project-card__action-btn--disabled"
                      aria-disabled="true"
                      title="Add repository link in projects.js"
                    >
                      <FaGithub size={15} />
                      <span>GitHub</span>
                    </span>
                  )}

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-card__action-btn"
                    >
                      <ExternalLink size={15} />
                      <span>Live Demo</span>
                    </a>
                  ) : (
                    <span
                      className="project-card__action-btn project-card__action-btn--disabled"
                      aria-disabled="true"
                      title="Add demo link in projects.js"
                    >
                      <ExternalLink size={15} />
                      <span>Live Demo</span>
                    </span>
                  )}
                </div>

                <motion.button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="project-card__story-btn"
                  whileHover={{ y: -1, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <BookOpen size={15} aria-hidden="true" />
                  <span>Read Story</span>
                </motion.button>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeProject && (
          <ProjectStoryModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
