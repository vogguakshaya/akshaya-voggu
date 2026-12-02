import { motion } from 'framer-motion';

/**
 * Reusable section heading with scroll-reveal motion.
 */
export default function SectionTitle({ eyebrow, title, subtitle, align = 'left' }) {
  const alignmentClass = align === 'center' ? 'section-title--center' : '';

  return (
    <motion.div
      className={`section-title ${alignmentClass}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      {eyebrow && <span className="section-title__eyebrow">// {eyebrow}</span>}
      <h2 className="section-title__heading">{title}</h2>
      {subtitle && <p className="section-title__subtitle">{subtitle}</p>}
    </motion.div>
  );
}
