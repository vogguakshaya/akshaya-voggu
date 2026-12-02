import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import { profile } from '../data/profile';

/**
 * About Me section featuring a two-column layout with portrait, bio,
 * configurable statistic cards, and Core Areas of Interest.
 */
export default function About() {
  const { about } = profile;
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionTitle eyebrow="About Me" title="About Me" />

        <div className="about__layout">
          <motion.div
            className="about__portrait-col"
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="about__portrait-frame">
              <div className="about__portrait-inner">
                {!imageFailed ? (
                  <img
                    src={about.portrait}
                    alt={`${profile.name} portrait`}
                    className="about__portrait-img"
                    onError={() => setImageFailed(true)}
                  />
                ) : (
                  <div className="about__portrait-fallback" aria-label={`${profile.name} portrait placeholder`}>
                    <span className="about__portrait-initials">{profile.initials}</span>
                    <span className="about__portrait-hint">
                      Add photo at <code>public/images/profile.jpg</code>
                    </span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about__content-col"
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="about__heading">{about.heading}</h3>

            <div className="about__paragraphs">
              {about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="about__stats">
              {about.stats.map((stat, index) => {
                const displayValue = stat.useCgpa ? about.cgpa : stat.value;
                return (
                  <motion.div
                    key={stat.id}
                    className="about__stat-card"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: index * 0.08 }}
                    whileHover={{ y: -3 }}
                  >
                    <div className="about__stat-value">{displayValue}</div>
                    <div className="about__stat-label">{stat.label}</div>
                  </motion.div>
                );
              })}
            </div>

            <div className="about__interests-block">
              <h4 className="about__interests-title">{about.interestsTitle}</h4>
              <div className="about__interests-grid">
                {about.interests.map((interest, index) => (
                  <motion.div
                    key={interest.id}
                    className="about__interest-card"
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: index * 0.06 }}
                    whileHover={{ y: -3 }}
                  >
                    <div className="about__interest-head">
                      <span className="about__interest-dot" aria-hidden="true" />
                      <h5 className="about__interest-title">{interest.title}</h5>
                    </div>
                    <p className="about__interest-desc">{interest.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
