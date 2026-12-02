import { motion } from 'framer-motion';
import { Award, Calendar, MapPin } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import SectionTitle from '../components/SectionTitle';
import { education } from '../data/education';

/**
 * Education section rendered as a vertical timeline with glowing blue nodes
 * and dark glassmorphic cards.
 */
export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Education"
          title="My Education"
          subtitle="Academic background, specialization in AI & ML, and foundational milestones."
        />

        <div className="edu-timeline">
          {education.map((entry, index) => (
            <div key={entry.id} className="edu-timeline__item">
              <motion.span
                className="edu-timeline__node"
                aria-hidden="true"
                initial={{ scale: 0.4, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: index * 0.12 }}
              />

              <GlassCard className="edu-card" delay={index * 0.1}>
                <div className="edu-card__header">
                  <div className="edu-card__heading-group">
                    <h3 className="edu-card__institution">{entry.institution}</h3>
                    <p className="edu-card__degree">{entry.degree}</p>
                  </div>

                  <div className="edu-card__date">
                    <Calendar size={14} aria-hidden="true" />
                    <span>{entry.duration}</span>
                  </div>
                </div>

                <div className="edu-card__badges">
                  {entry.location && (
                    <span className="edu-badge edu-badge--location">
                      <MapPin size={13} aria-hidden="true" />
                      <span>{entry.location}</span>
                    </span>
                  )}
                  {entry.scoreLabel && (
                    <span className="edu-badge edu-badge--score">
                      <Award size={13} aria-hidden="true" />
                      <span>{entry.scoreLabel}</span>
                    </span>
                  )}
                </div>

                {entry.description && (
                  <p className="edu-card__desc">{entry.description}</p>
                )}
              </GlassCard>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
