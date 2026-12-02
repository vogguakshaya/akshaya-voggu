import { motion } from 'framer-motion';

/**
 * Reusable glassmorphic surface card with optional scroll animation and hover lift.
 */
export default function GlassCard({
  children,
  className = '',
  interactive = true,
  highlight = false,
  delay = 0,
  as = 'div',
}) {
  const MotionComponent = motion[as] || motion.div;
  const classes = [
    'glass-card',
    interactive ? 'glass-card--interactive' : '',
    highlight ? 'glass-card--highlight' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <MotionComponent
      className={classes}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.45, delay, ease: 'easeOut' }}
      whileHover={interactive ? { y: -4 } : undefined}
    >
      {children}
    </MotionComponent>
  );
}
