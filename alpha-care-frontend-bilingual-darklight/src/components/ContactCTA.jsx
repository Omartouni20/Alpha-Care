import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function ContactCTA() {
  const { t, isArabic } = useLanguage();
  return (
    <section className="px-6 py-24 md:px-10 lg:px-16">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto max-w-7xl overflow-hidden rounded-[36px] bg-alpha-gradient px-8 py-12 text-white shadow-glow md:px-12 md:py-16">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.32em] text-white/80">{t('cta.eyebrow')}</p>
            <h2 className="mt-4 text-3xl font-bold md:text-5xl">{t('cta.title')}</h2>
            <p className="mt-4 text-lg leading-8 text-blue-50/90">{t('cta.desc')}</p>
          </div>
          <Link to="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-4 font-semibold text-alpha-blue shadow-soft transition hover:translate-y-[-2px]">
            {t('cta.btn')}
            <ArrowUpRight size={18} className={isArabic ? 'rotate-180' : ''} />
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
