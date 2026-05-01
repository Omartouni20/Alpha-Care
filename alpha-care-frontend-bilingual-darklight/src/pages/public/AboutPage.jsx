import { motion } from 'framer-motion';
import { BadgeCheck, HeartPulse, ShieldCheck, Sparkles } from 'lucide-react';
import SectionTitle from '../../components/SectionTitle';
import SectionTracker from '../../components/SectionTracker';
import useTrackPageVisit from '../../hooks/useTrackPageVisit';
import { useLanguage } from '../../context/LanguageContext';

const icons = [HeartPulse, ShieldCheck, Sparkles, BadgeCheck];

export default function AboutPage() {
  const { t } = useLanguage();
  useTrackPageVisit('about');
  const values = t('about.values');

  return (
    <div className="px-6 pb-24 pt-32 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow={t('about.eyebrow')} title={t('about.title')} description={t('about.desc')} align="left" />
        <SectionTracker page="about" section="brand_story">
          <div className="mt-14 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="panel-card rounded-[32px] p-8 shadow-soft">
              <p className="leading-8 text-muted">{t('about.paragraph1')}</p>
              <p className="mt-5 leading-8 text-muted">{t('about.paragraph2')}</p>
              <div className="mt-8 rounded-[28px] bg-alpha-gradient p-6 text-white">
                <p className="text-sm uppercase tracking-[0.3em] text-white/80">Brand system</p>
                <div className="mt-4 grid gap-3 md:grid-cols-3">
                  <div className="rounded-2xl bg-white/10 p-4">#2c4298</div>
                  <div className="rounded-2xl bg-white/10 p-4">#2abcd2</div>
                  <div className="rounded-2xl bg-white/10 p-4">#e5f5fa</div>
                </div>
              </div>
            </motion.div>
            <div className="grid gap-5 sm:grid-cols-2">
              {values.map((item, index) => {
                const Icon = icons[index] || HeartPulse;
                return (
                  <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.05 }} className="panel-card rounded-[28px] p-6 shadow-soft">
                    <div className="inline-flex rounded-2xl bg-alpha-ice p-3 text-alpha-blue"><Icon size={22} /></div>
                    <h3 className="mt-5 text-xl font-bold" style={{ color: 'var(--text-main)' }}>{item.title}</h3>
                    <p className="mt-3 leading-7 text-muted">{item.text}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </SectionTracker>
      </div>
    </div>
  );
}
