import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ExternalLink,
  Info,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import GlassCard from '../components/GlassCard';
import SectionTitle from '../components/SectionTitle';
import { profile } from '../data/profile';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateContactForm(values) {
  const errors = {};
  const trimmedName = values.fullName.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (!trimmedName) {
    errors.fullName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!trimmedMessage) {
    errors.message = 'Please enter a message.';
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return errors;
}

/**
 * Contact section featuring direct channels and a client-validated
 * mailto-assisted contact form without simulated email delivery.
 */
export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [draftHref, setDraftHref] = useState('');

  const githubSocial = profile.socials.find((s) => s.id === 'github');
  const linkedinSocial = profile.socials.find((s) => s.id === 'linkedin');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
    if (draftHref) {
      setDraftHref('');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateContactForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setDraftHref('');
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${formData.fullName.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.fullName.trim()}\nEmail: ${formData.email.trim()}\n\n${formData.message.trim()}`
    );
    const mailtoUrl = `mailto:${profile.email}?subject=${subject}&body=${body}`;

    setErrors({});
    setDraftHref(mailtoUrl);
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionTitle
          eyebrow="Contact"
          title="Let's Connect"
          subtitle="Open to AI & ML engineering internships, agentic AI collaborations, and full-stack product development."
        />

        <div className="contact__grid">
          <GlassCard className="contact__info-card">
            <h3 className="contact__heading">Collaborate &amp; Reach Out</h3>
            <p className="contact__lead">
              Whether you are building an AI-powered product, organizing a technical
              initiative, or looking for an AI &amp; ML Engineer to join your team, feel
              free to connect through any channel below.
            </p>

            <div className="contact__info-list">
              <a href={`mailto:${profile.email}`} className="contact__info-item">
                <div className="contact__info-icon">
                  <Mail size={18} aria-hidden="true" />
                </div>
                <div className="contact__info-text">
                  <span className="contact__info-label">Email</span>
                  <span className="contact__info-value">{profile.email}</span>
                </div>
              </a>

              {linkedinSocial && (
                <a
                  href={linkedinSocial.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__info-item"
                >
                  <div className="contact__info-icon">
                    <FaLinkedinIn size={17} aria-hidden="true" />
                  </div>
                  <div className="contact__info-text">
                    <span className="contact__info-label">LinkedIn</span>
                    <span className="contact__info-value">
                      {linkedinSocial.url.replace(/^https?:\/\/(www\.)?/, '')}
                    </span>
                  </div>
                  <ExternalLink size={15} className="contact__ext-icon" aria-hidden="true" />
                </a>
              )}

              {githubSocial && (
                <a
                  href={githubSocial.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__info-item"
                >
                  <div className="contact__info-icon">
                    <FaGithub size={17} aria-hidden="true" />
                  </div>
                  <div className="contact__info-text">
                    <span className="contact__info-label">GitHub</span>
                    <span className="contact__info-value">
                      {githubSocial.url.replace(/^https?:\/\/(www\.)?/, '')}
                    </span>
                  </div>
                  <ExternalLink size={15} className="contact__ext-icon" aria-hidden="true" />
                </a>
              )}

              <div className="contact__info-item">
                <div className="contact__info-icon">
                  <MapPin size={18} aria-hidden="true" />
                </div>
                <div className="contact__info-text">
                  <span className="contact__info-label">Location</span>
                  <span className="contact__info-value">{profile.location}</span>
                </div>
              </div>
            </div>
          </GlassCard>

          <GlassCard highlight className="contact__form-card">
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="form-field">
                <label htmlFor="contact-fullName" className="form-field__label">
                  Full Name
                </label>
                <input
                  id="contact-fullName"
                  name="fullName"
                  type="text"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.fullName)}
                  aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                  className={`form-field__input ${
                    errors.fullName ? 'form-field__input--error' : ''
                  }`}
                />
                {errors.fullName && (
                  <span id="error-fullName" className="form-field__error" role="alert">
                    <AlertCircle size={13} aria-hidden="true" />
                    <span>{errors.fullName}</span>
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-field__label">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  className={`form-field__input ${
                    errors.email ? 'form-field__input--error' : ''
                  }`}
                />
                {errors.email && (
                  <span id="error-email" className="form-field__error" role="alert">
                    <AlertCircle size={13} aria-hidden="true" />
                    <span>{errors.email}</span>
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-field__label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Share details about your project, role, or collaboration idea..."
                  value={formData.message}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`form-field__textarea ${
                    errors.message ? 'form-field__input--error' : ''
                  }`}
                />
                {errors.message && (
                  <span id="error-message" className="form-field__error" role="alert">
                    <AlertCircle size={13} aria-hidden="true" />
                    <span>{errors.message}</span>
                  </span>
                )}
              </div>

              {draftHref && (
                <div className="contact__notice" role="status">
                  <Info size={16} className="contact__notice-icon" aria-hidden="true" />
                  <div>
                    This site has no backend email service configured, so your default
                    mail app has been prompted with a pre-filled draft.{' '}
                    <a href={draftHref} className="contact__notice-link">
                      Open email draft
                    </a>
                  </div>
                </div>
              )}

              <motion.button
                type="submit"
                className="btn hero__btn-primary contact__submit-btn"
                whileHover={{ y: -2, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
              >
                <Send size={16} aria-hidden="true" />
                <span>Send Message</span>
              </motion.button>
            </form>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
