import { motion } from 'framer-motion';

export default function SectionTitle({ eyebrow, title, description, align = 'center' }) {
  const isCenter = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55 }}
      className={isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
    >
      {eyebrow ? <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-alpha-cyan">{eyebrow}</p> : null}
      <h2 className="text-3xl font-bold md:text-4xl" style={{ color: 'var(--text-main)' }}>{title}</h2>
      {description ? <p className="mt-4 text-base leading-8 text-muted md:text-lg">{description}</p> : null}
    </motion.div>
  );
}
