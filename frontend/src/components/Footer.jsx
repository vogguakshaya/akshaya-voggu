import { motion } from 'framer-motion';
import { ArrowUp, Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { profile } from '../data/profile';

const SOCIAL_ICONS = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  email: Mail,
};

const CURRENT_YEAR = new Date().getFullYear();

/**
 * Site footer displaying VA brand identity, social channels, copyright,
 * and smooth back-to-top navigation.
 */
export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="navbar__logo-badge" aria-hidden="true">
            {profile.initials}
          </span>
          <div>
            <div className="footer__name">{profile.name}</div>
            <div className="footer__role">{profile.role}</div>
          </div>
        </div>

        <p className="footer__copy">
          © {CURRENT_YEAR} {profile.name}. All rights reserved.
        </p>

        <div className="footer__actions">
          <div className="footer__socials" aria-label="Footer Social Links">
            {profile.socials.map((social) => {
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
                  whileHover={{ y: -2, scale: 1.06 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon size={16} />
                </motion.a>
              );
            })}
          </div>

          <motion.button
            type="button"
            onClick={scrollToTop}
            className="footer__top-btn"
            aria-label="Back to top"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
          >
            <ArrowUp size={14} aria-hidden="true" />
            <span>Back to top</span>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
