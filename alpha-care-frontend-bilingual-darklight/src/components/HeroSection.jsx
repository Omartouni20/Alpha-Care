import { motion } from 'framer-motion';
import { ArrowRight, HeartPulse, PlayCircle, ShieldPlus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export default function HeroSection() {
  const { t, isArabic } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-alpha-dark via-alpha-blue to-alpha-cyan px-6 pb-20 pt-32 text-white md:px-10 lg:px-16">
      <div className="absolute inset-0 opacity-15 section-pattern" />
      <div className="absolute -left-20 top-32 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -right-12 bottom-0 h-64 w-64 rounded-full bg-alpha-cyan/30 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-alpha-ice/90">{t('hero.eyebrow')}</p>
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight md:text-6xl">{t('hero.title')}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-50/90 md:text-xl">{t('hero.desc')}</p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-alpha-blue shadow-soft transition hover:translate-y-[-2px]">
              {t('hero.primaryBtn')}
              <ArrowRight size={18} className={isArabic ? 'rotate-180' : ''} />
            </Link>
            <Link to="/stories" className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3.5 font-semibold text-white backdrop-blur transition hover:bg-white/20">
              {t('hero.secondaryBtn')}
              <PlayCircle size={18} />
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-blue-50/90">
            <div className="flex items-center gap-2"><ShieldPlus size={18} /> {t('hero.badge1')}</div>
            <div className="flex items-center gap-2"><HeartPulse size={18} /> {t('hero.badge2')}</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative"
        >
          <div className="glass-card rounded-[32px] border border-white/20 p-6 shadow-glow">
            <div className="rounded-[28px] panel-card p-6 text-alpha-text shadow-soft">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-alpha-cyan">{t('brand.tagline')}</p>
                  <h3 className="mt-2 text-2xl font-bold" style={{ color: 'var(--text-main)' }}>{t('hero.cardTitle')}</h3>
                </div>
                <div className="rounded-2xl bg-alpha-ice p-4 text-alpha-blue animate-floaty">
                  <HeartPulse size={32} />
                </div>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {t('features.items').map((item) => (
                  <div key={item.title} className="surface-soft rounded-2xl p-4">
                    <h4 className="font-semibold" style={{ color: 'var(--text-main)' }}>{item.title}</h4>
                    <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 h-2 origin-left rounded-full bg-alpha-cyan/30">
                <div className="h-full w-3/4 rounded-full bg-alpha-gradient animate-pulseLine" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
