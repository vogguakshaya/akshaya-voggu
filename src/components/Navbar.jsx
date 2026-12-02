import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Code2,
  FolderGit2,
  GraduationCap,
  Headphones,
  Home,
  Mail,
  Menu,
  User,
  X,
} from 'lucide-react';
import { profile } from '../data/profile';

const NAV_ICONS = {
  home: Home,
  about: User,
  education: GraduationCap,
  skills: Code2,
  experience: Briefcase,
  projects: FolderGit2,
  contact: Mail,
};

/**
 * Sticky responsive navigation bar with transparent top state,
 * scrolled glassmorphism, animated active pill, and mobile drawer.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = profile.navLinks.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0.05 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (event, id) => {
    event.preventDefault();
    setActiveSection(id);
    setMobileOpen(false);

    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <motion.a
          href="#hero"
          onClick={(e) => handleLinkClick(e, 'hero')}
          className="navbar__brand"
          aria-label={`${profile.name} Home`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <span className="navbar__logo-badge" aria-hidden="true">
            {profile.initials}
          </span>
          <span className="navbar__brand-text">{profile.name}</span>
        </motion.a>

        <nav className="navbar__links" aria-label="Primary Navigation">
          {profile.navLinks.map((link) => {
            const Icon = NAV_ICONS[link.icon] || Home;
            const isActive = activeSection === link.id;

            return (
              <motion.a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbarActivePill"
                    className="navbar__active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                <Icon size={15} className="navbar__link-icon" aria-hidden="true" />
                <span className="navbar__link-label">{link.label}</span>
              </motion.a>
            );
          })}
        </nav>

        <div className="navbar__right">
          <motion.a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="navbar__support-btn"
            aria-label="Contact and Support"
            title="Contact & Support"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
          >
            <Headphones size={18} />
          </motion.a>

          <button
            type="button"
            className="navbar__toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            className="navbar__mobile"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            {profile.navLinks.map((link) => {
              const Icon = NAV_ICONS[link.icon] || Home;
              const isActive = activeSection === link.id;

              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`navbar__mobile-link ${
                    isActive ? 'navbar__mobile-link--active' : ''
                  }`}
                >
                  <Icon size={17} aria-hidden="true" />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
