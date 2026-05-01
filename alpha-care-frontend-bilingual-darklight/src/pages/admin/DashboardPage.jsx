import { useEffect, useState } from 'react';
import { BarChart3, Mail, MonitorPlay, Users } from 'lucide-react';
import { getAnalyticsOverview } from '../../api/analyticsApi';
import { getContacts } from '../../api/contactApi';
import { getAdminStories } from '../../api/storiesApi';
import { formatDate } from '../../utils/format';
import { useLanguage } from '../../context/LanguageContext';

export default function DashboardPage() {
  const { t } = useLanguage();
  const [overview, setOverview] = useState(null);
  const [messages, setMessages] = useState([]);
  const [stories, setStories] = useState([]);

  useEffect(() => {
    Promise.allSettled([getAnalyticsOverview(), getContacts(), getAdminStories()]).then(([ov, msgs, st]) => {
      if (ov.status === 'fulfilled') setOverview(ov.value);
      if (msgs.status === 'fulfilled') setMessages(msgs.value.slice(0, 5));
      if (st.status === 'fulfilled') setStories(st.value.slice(0, 5));
    });
  }, []);

  const cards = [
    { icon: Users, label: t('admin.totalVisits'), value: overview?.totalVisits ?? 0 },
    { icon: Mail, label: t('admin.totalMessages'), value: overview?.totalMessages ?? messages.length },
    { icon: MonitorPlay, label: t('admin.totalStories'), value: overview?.totalStories ?? stories.length },
    { icon: BarChart3, label: t('admin.publishedStories'), value: overview?.publishedStories ?? stories.filter((item) => item.isActive).length }
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.32em] text-alpha-cyan">{t('admin.overview')}</p>
        <h1 className="mt-3 text-3xl font-bold" style={{ color: 'var(--text-main)' }}>{t('common.dashboard')}</h1>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((item) => {
          const Icon = item.icon;
          return <div key={item.label} className="panel-card rounded-[28px] p-6 shadow-soft"><div className="inline-flex rounded-2xl bg-alpha-ice p-3 text-alpha-blue"><Icon size={22} /></div><p className="mt-5 text-3xl font-bold" style={{ color: 'var(--text-main)' }}>{item.value}</p><p className="mt-2 text-sm text-muted">{item.label}</p></div>;
        })}
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="panel-card rounded-[28px] p-6 shadow-soft">
          <h2 className="text-xl font-bold" style={{ color: 'var(--text-main)' }}>{t('admin.recentMessages')}</h2>
          <div className="mt-5 space-y-4">
            {messages.length === 0 ? <p className="text-muted">{t('admin.noMessages')}</p> : messages.map((message) => <div key={message._id} className="surface-soft rounded-2xl p-4"><div className="flex items-center justify-between gap-3"><h3 className="font-semibold" style={{ color: 'var(--text-main)' }}>{message.name}</h3><span className="text-xs text-muted">{formatDate(message.createdAt)}</span></div><p className="mt-2 text-sm text-muted">{message.message}</p></div>)}
          </div>
        </div>
        <div className="panel-card rounded-[28px] p-6 shadow-soft">
          <h2 className="text-xl font-bold" style={{ color: 'var(--text-main)' }}>{t('admin.recentStories')}</h2>
          <div className="mt-5 space-y-4">
            {stories.length === 0 ? <p className="text-muted">{t('admin.noStories')}</p> : stories.map((story) => <div key={story._id} className="surface-soft rounded-2xl p-4"><div className="flex items-center justify-between gap-3"><h3 className="font-semibold" style={{ color: 'var(--text-main)' }}>{story.title}</h3><span className="rounded-full bg-alpha-ice px-3 py-1 text-xs font-semibold text-alpha-blue">{story.views || 0}</span></div><p className="mt-2 text-sm text-muted">{formatDate(story.createdAt)}</p></div>)}
          </div>
        </div>
      </div>
    </div>
  );
}
