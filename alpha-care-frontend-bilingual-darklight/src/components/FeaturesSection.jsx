import { motion } from 'framer-motion';
import { BarChart3, Languages, MonitorPlay, Sparkles } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { useLanguage } from '../context/LanguageContext';

const icons = [Sparkles, Languages, MonitorPlay, BarChart3];

export default function FeaturesSection() {
  const { t } = useLanguage();
  const features = t('features.items');

  return (
    <section className="px-6 py-24 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow={t('features.eyebrow')} title={t('features.title')} description={t('features.desc')} />
        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((item, index) => {
            const Icon = icons[index] || Sparkles;
            return (
              <motion.div key={item.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: index * 0.06 }} className="panel-card rounded-[28px] p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-glow">
                <div className="inline-flex rounded-2xl bg-alpha-ice p-3 text-alpha-blue"><Icon size={24} /></div>
                <h3 className="mt-5 text-xl font-bold" style={{ color: 'var(--text-main)' }}>{item.title}</h3>
                <p className="mt-3 leading-7 text-muted">{item.text}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
