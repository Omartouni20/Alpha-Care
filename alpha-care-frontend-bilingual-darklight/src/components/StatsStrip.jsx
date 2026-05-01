import { BarChart3, Languages, LayoutPanelTop, MonitorPlay } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function StatsStrip() {
  const { t } = useLanguage();
  const items = [
    { icon: BarChart3, value: '24/7', label: t('stats.visits') },
    { icon: MonitorPlay, value: '∞', label: t('stats.stories') },
    { icon: Languages, value: 'AR / EN', label: t('stats.bilingual') },
    { icon: LayoutPanelTop, value: 'Light / Dark', label: t('stats.modes') }
  ];

  return (
    <section className="-mt-12 px-6 md:px-10 lg:px-16">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2 xl:grid-cols-4">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="panel-card rounded-[28px] p-5 shadow-soft backdrop-blur">
              <div className="inline-flex rounded-2xl bg-alpha-ice p-3 text-alpha-blue"><Icon size={20} /></div>
              <p className="mt-5 text-3xl font-bold" style={{ color: 'var(--text-main)' }}>{item.value}</p>
              <p className="mt-2 text-sm text-muted">{item.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
