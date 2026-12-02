import { motion } from 'framer-motion';
import { ArrowRight, Mail, Sparkles } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { profile } from '../data/profile';

const SOCIAL_ICONS = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  email: Mail,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

/**
 * Centered Hero section with staggered entrance, blue-purple typography,
 * glowing gradient CTAs, and floating AI/ML technology badges.
 */
export default function Hero() {
  const { hero } = profile;
  const heroSocials = profile.socials.filter((item) =>
    hero.socialIds.includes(item.id)
  );

  const handleAnchorClick = (event, href) => {
    if (!href.startsWith('#')) return;
    const target = document.getElementById(href.slice(1));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="hero">
      <div className="container hero__stage">
        <div className="hero__floating-layer" aria-hidden="true">
          {hero.floatingTags.map((tag, index) => (
            <motion.div
              key={tag.id}
              className={`hero__float-badge hero__float-badge--${tag.position} hero__float-badge--${tag.accent}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, index % 2 === 0 ? -9 : 9, 0],
              }}
              transition={{
                opacity: { duration: 0.6, delay: 0.35 + index * 0.08 },
                scale: { duration: 0.6, delay: 0.35 + index * 0.08 },
                y: {
                  duration: 4.6 + index * 0.55,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: index * 0.35,
                },
              }}
              whileHover={{ scale: 1.06 }}
            >
              <span className="hero__float-dot" />
              <span>{tag.label}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="hero__center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="hero__badge">
            <Sparkles size={13} className="hero__badge-icon" aria-hidden="true" />
            <span>{hero.badge}</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="hero__title">
            {hero.greeting}{' '}
            <span className="hero__name-gradient">{hero.highlightName}</span>
          </motion.h1>

          <motion.p variants={itemVariants} className="hero__subtitle">
            {hero.subtitle}
          </motion.p>

          <motion.p variants={itemVariants} className="hero__description">
            {hero.description}
          </motion.p>

          <motion.div variants={itemVariants} className="hero__actions">
            <motion.a
              href={hero.primaryCta.href}
              onClick={(e) => handleAnchorClick(e, hero.primaryCta.href)}
              className="btn hero__btn-primary"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>{hero.primaryCta.label}</span>
              <ArrowRight size={17} />
            </motion.a>

            <motion.a
              href={hero.secondaryCta.href}
              onClick={(e) => handleAnchorClick(e, hero.secondaryCta.href)}
              className="btn hero__btn-secondary"
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Mail size={17} />
              <span>{hero.secondaryCta.label}</span>
            </motion.a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="hero__socials"
            aria-label="Social Links"
          >
            {heroSocials.map((social) => {
              const Icon = SOCIAL_ICONS[social.id] || Mail;
              const isExternal = social.url.startsWith('http');
              return (
                <motion.a
                  key={social.id}
                  href={social.url}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={social.label}
                  className="social-icon-btn hero__social-btn"
                  whileHover={{ y: -3, scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={18} />
                </motion.a>
              );
            })}
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="hero__mobile-tags"
            aria-label="Core AI and Engineering Technologies"
          >
            {hero.floatingTags.map((tag) => (
              <span
                key={tag.id}
                className={`hero__float-badge hero__float-badge--inline hero__float-badge--${tag.accent}`}
              >
                <span className="hero__float-dot" />
                <span>{tag.label}</span>
              </span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
