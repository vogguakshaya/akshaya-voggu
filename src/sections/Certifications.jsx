import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Calendar,
  Database,
  ExternalLink,
  Eye,
  FileText,
  GraduationCap,
  Hash,
  ShieldCheck,
  X,
} from 'lucide-react';
import { FaSalesforce } from 'react-icons/fa';
import GlassCard from '../components/GlassCard';
import SectionTitle from '../components/SectionTitle';
import { certifications } from '../data/certifications';
import { profile } from '../data/profile';

const CERT_ISSUER_ICONS = {
  salesforce: FaSalesforce,
  oracle: Database,
  cambridge: GraduationCap,
};

/**
 * Miniature dark certificate frame rendered inside the colored card header
 * and expanded inside the preview modal.
 */
function CertificateMiniFrame({ cert, large = false }) {
  const IssuerIcon = CERT_ISSUER_ICONS[cert.iconKey] || Award;
  const accent = cert.accent || 'blue';

  return (
    <div className={`cert-mini ${large ? 'cert-mini--large' : ''}`}>
      <div className="cert-mini__top">
        <span className="cert-mini__kicker">CERTIFICATE OF COMPLETION</span>
        <span className={`cert-mini__brand-icon cert-mini__brand-icon--${accent}`}>
          <IssuerIcon size={large ? 22 : 17} aria-hidden="true" />
        </span>
      </div>

      <div className="cert-mini__center">
        <div className="cert-mini__title">{cert.title}</div>
        <div className="cert-mini__recipient">
          ISSUED TO: {profile.name.toUpperCase()}
        </div>
      </div>

      <div className="cert-mini__bottom">
        <span className="cert-mini__cred">
          {cert.credentialId ? `CREDENTIAL: ${cert.credentialId}` : cert.issuer.toUpperCase()}
        </span>
        <span className="cert-mini__seal" aria-hidden="true">
          <Award size={large ? 16 : 13} />
        </span>
      </div>
    </div>
  );
}

/**
 * Modal preview displaying a larger certificate view and verified metadata.
 */
function CertificatePreviewModal({ cert, onClose }) {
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

  const accent = cert.accent || 'blue';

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
        className="project-modal__dialog cert-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-modal-title"
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="project-modal__header">
          <div>
            <div className="project-modal__badge">
              <ShieldCheck size={13} aria-hidden="true" />
              <span>{cert.issuer}</span>
            </div>
            <h3 id="cert-modal-title" className="project-modal__title">
              {cert.title}
            </h3>
          </div>

          <button
            type="button"
            className="project-modal__close"
            onClick={onClose}
            aria-label="Close certificate preview"
          >
            <X size={20} />
          </button>
        </div>

        <div className="project-modal__body">
          {cert.certificateImage ? (
            <div className="project-modal__media-item">
              <img
                src={cert.certificateImage}
                alt={`${cert.title} certificate`}
                className="project-modal__media-el"
              />
            </div>
          ) : (
            <div className={`cert-card__banner cert-card__banner--${accent} cert-card__banner--modal`}>
              <CertificateMiniFrame cert={cert} large />
            </div>
          )}

          {cert.summary && <p className="project-modal__text">{cert.summary}</p>}

          {(cert.issueDate || cert.credentialId) && (
            <div className="cert-card__meta">
              {cert.issueDate && (
                <span className="cert-card__meta-item">
                  <Calendar size={14} aria-hidden="true" />
                  <span>Issued: {cert.issueDate}</span>
                </span>
              )}
              {cert.credentialId && (
                <span className="cert-card__meta-item">
                  <Hash size={14} aria-hidden="true" />
                  <span>ID: {cert.credentialId}</span>
                </span>
              )}
            </div>
          )}
        </div>

        <div className="project-modal__footer">
          <div>
            {cert.verifyUrl && (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cert-outline-btn"
              >
                <span>Verify Credential</span>
                <ExternalLink size={14} aria-hidden="true" />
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
 * My Certifications section displaying colored certificate preview cards,
 * dark certificate insets, and conditional verification buttons.
 */
export default function Certifications() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section id="certifications" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="My Certifications"
          title="My Certifications"
          subtitle="Verified credentials across Agentic AI, cloud foundations, and professional communication."
        />

        <div className="cards-grid-3">
          {certifications.map((cert, index) => {
            const accent = cert.accent || 'blue';

            return (
              <GlassCard
                key={cert.id}
                delay={index * 0.08}
                className={`cert-card cert-card--${accent}`}
              >
                <div
                  className={`cert-card__banner cert-card__banner--${accent}`}
                  onClick={() => setSelectedCert(cert)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      setSelectedCert(cert);
                    }
                  }}
                  aria-label={`Preview ${cert.title}`}
                >
                  <CertificateMiniFrame cert={cert} />
                </div>

                <div className="cert-card__content">
                  <div className="cert-card__top-meta">
                    <span className="cert-card__issuer-label">{cert.issuer}</span>
                    {cert.issueDate && (
                      <span className="cert-card__date">
                        <Calendar size={13} aria-hidden="true" />
                        <span>{cert.issueDate}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="cert-card__title">{cert.title}</h3>

                  <div className="cert-card__footer">
                    {cert.credentialId ? (
                      <span className="cert-card__id">
                        <FileText size={13} aria-hidden="true" />
                        <span>ID: {cert.credentialId}</span>
                      </span>
                    ) : (
                      <span className="cert-card__verified-tag">
                        <ShieldCheck size={13} aria-hidden="true" />
                        <span>Verified Credential</span>
                      </span>
                    )}

                    <div className="cert-card__btn-group">
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="cert-outline-btn"
                      >
                        <Eye size={14} aria-hidden="true" />
                        <span>View Certificate</span>
                      </button>

                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cert-outline-btn"
                        >
                          <span>Verify Credential</span>
                          <ExternalLink size={14} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {selectedCert && (
          <CertificatePreviewModal
            cert={selectedCert}
            onClose={() => setSelectedCert(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
