import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import {
  Award,
  Bot,
  Briefcase,
  Calendar,
  CheckCircle2,
  Handshake,
  MapPin,
  Users,
} from 'lucide-react';
import GlassCard from '../components/GlassCard';
import SectionTitle from '../components/SectionTitle';
import { experiences, leadershipData } from '../data/experience';

const STAT_ICONS = {
  calendar: Calendar,
  users: Users,
  bot: Bot,
  handshake: Handshake,
};

/**
 * Animates a verified numeric statistic from 0 to `target` once scrolled into view.
 */
function AnimatedCounter({ target, suffix = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView || prefersReducedMotion) return undefined;

    const controls = animate(0, target, {
      duration: 1.35,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplayValue(Math.round(latest)),
    });

    return () => controls.stop();
  }, [isInView, target, prefersReducedMotion]);

  return (
    <span ref={ref}>
      {prefersReducedMotion ? target : displayValue}
      {suffix}
    </span>
  );
}

/**
 * Leadership & Experience section with a featured leadership card,
 * 2x2 verified statistic grid, and internship experience.
 */
export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Leadership & Experience"
          title="Leadership & Experience"
          subtitle="Technical community leadership, hackathon execution, and full-stack engineering experience."
        />

        <div className="leadership__grid">
          <GlassCard highlight className="leadership__featured">
            <div className="leadership__badge">
              <Award size={14} aria-hidden="true" />
              <span>{leadershipData.badge}</span>
            </div>

            <h3 className="leadership__role">{leadershipData.role}</h3>
            <p className="leadership__org">{leadershipData.organization}</p>
            <p className="leadership__desc">{leadershipData.description}</p>

            <ul className="leadership__list">
              {leadershipData.responsibilities.map((item) => (
                <li key={item} className="leadership__list-item">
                  <CheckCircle2 size={16} className="leadership__check" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </GlassCard>

          <div className="leadership__stats-grid">
            {leadershipData.stats.map((stat, index) => {
              const Icon = STAT_ICONS[stat.icon] || Award;
              return (
                <motion.div
                  key={stat.id}
                  className="leadership__stat-card"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="leadership__stat-icon">
                    <Icon size={18} aria-hidden="true" />
                  </div>

                  <div className="leadership__stat-value">
                    {typeof stat.numericValue === 'number' ? (
                      <AnimatedCounter
                        target={stat.numericValue}
                        suffix={stat.suffix || ''}
                      />
                    ) : (
                      stat.textValue
                    )}
                  </div>

                  <div className="leadership__stat-label">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="internship__wrap">
          <h3 className="internship__heading">Internship Experience</h3>
          <div className="internship__list">
            {experiences.map((exp, index) => (
              <GlassCard key={exp.id} delay={index * 0.08} className="internship__card">
                <div className="edu-card__header">
                  <div className="edu-card__heading-group">
                    <h4 className="timeline__title">{exp.role}</h4>
                    <p className="timeline__org">{exp.company}</p>
                  </div>

                  <div className="edu-card__date">
                    <Calendar size={14} aria-hidden="true" />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <div className="edu-card__badges" style={{ marginBottom: '0.9rem' }}>
                  <span className="edu-badge edu-badge--score">
                    <Briefcase size={13} aria-hidden="true" />
                    <span>{exp.type}</span>
                  </span>
                  {exp.location && (
                    <span className="edu-badge edu-badge--location">
                      <MapPin size={13} aria-hidden="true" />
                      <span>{exp.location}</span>
                    </span>
                  )}
                </div>

                {exp.summary && (
                  <p className="edu-card__desc" style={{ marginTop: 0 }}>
                    {exp.summary}
                  </p>
                )}

                {exp.techStack && exp.techStack.length > 0 && (
                  <div className="project-card__stack" style={{ marginTop: '1.1rem' }}>
                    {exp.techStack.map((tech) => (
                      <span key={tech} className="tag-chip tag-chip--muted">
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
