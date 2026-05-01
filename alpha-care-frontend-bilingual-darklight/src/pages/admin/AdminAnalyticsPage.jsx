import { useEffect, useMemo, useState } from 'react';
import { BarChart, Bar, CartesianGrid, PieChart, Pie, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { getTopPages, getTopSections } from '../../api/analyticsApi';
import { useLanguage } from '../../context/LanguageContext';

const colors = ['#2c4298', '#2abcd2', '#6f80c6', '#91dce6', '#11204d'];

export default function AdminAnalyticsPage() {
  const { t } = useLanguage();
  const [pages, setPages] = useState([]);
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([getTopPages(), getTopSections()]).then(([pagesData, sectionsData]) => {
      if (pagesData.status === 'fulfilled') setPages(pagesData.value);
      if (sectionsData.status === 'fulfilled') setSections(sectionsData.value);
      setLoading(false);
    });
  }, []);

  const chartPages = useMemo(() => pages.map((item) => ({ name: item._id || 'unknown', value: item.count })), [pages]);
  const chartSections = useMemo(() => sections.map((item) => ({ name: item._id || 'unknown', value: item.count })), [sections]);

  if (loading) return <div className="panel-card rounded-[28px] p-6 shadow-soft">{t('common.loading')}</div>;

  return (
    <div className="space-y-8">
      <div><p className="text-sm font-semibold uppercase tracking-[0.32em] text-alpha-cyan">{t('common.analytics')}</p><h1 className="mt-3 text-3xl font-bold" style={{ color: 'var(--text-main)' }}>{t('admin.analyticsTitle')}</h1><p className="mt-2 text-muted">{t('admin.analyticsDesc')}</p></div>
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="panel-card rounded-[28px] p-6 shadow-soft"><h2 className="text-xl font-bold" style={{ color: 'var(--text-main)' }}>{t('admin.pagesChart')}</h2><div className="mt-6 h-[360px]"><ResponsiveContainer width="100%" height="100%"><BarChart data={chartPages}><CartesianGrid strokeDasharray="3 3" vertical={false} /><XAxis dataKey="name" stroke="#8091b0" /><YAxis allowDecimals={false} stroke="#8091b0" /><Tooltip /><Bar dataKey="value" radius={[12, 12, 0, 0]} fill="#2c4298" /></BarChart></ResponsiveContainer></div></div>
        <div className="panel-card rounded-[28px] p-6 shadow-soft"><h2 className="text-xl font-bold" style={{ color: 'var(--text-main)' }}>{t('admin.sectionsChart')}</h2><div className="mt-6 h-[360px]"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={chartSections} dataKey="value" nameKey="name" innerRadius={80} outerRadius={120} paddingAngle={3}>{chartSections.map((_, index) => <Cell key={index} fill={colors[index % colors.length]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer></div></div>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="panel-card rounded-[28px] p-6 shadow-soft"><h3 className="text-xl font-bold" style={{ color: 'var(--text-main)' }}>{t('admin.pagesTable')}</h3><div className="mt-5 space-y-4">{pages.length === 0 ? <p className="text-muted">{t('admin.noData')}</p> : pages.map((item) => <div key={item._id} className="surface-soft flex items-center justify-between rounded-2xl px-4 py-3"><span className="font-medium capitalize" style={{ color: 'var(--text-main)' }}>{item._id}</span><span className="rounded-full bg-alpha-ice px-3 py-1 text-sm font-semibold text-alpha-blue">{item.count}</span></div>)}</div></div>
        <div className="panel-card rounded-[28px] p-6 shadow-soft"><h3 className="text-xl font-bold" style={{ color: 'var(--text-main)' }}>{t('admin.sectionsTable')}</h3><div className="mt-5 space-y-4">{sections.length === 0 ? <p className="text-muted">{t('admin.noData')}</p> : sections.map((item) => <div key={item._id} className="surface-soft flex items-center justify-between rounded-2xl px-4 py-3"><div><p className="font-medium capitalize" style={{ color: 'var(--text-main)' }}>{item._id}</p><p className="text-sm text-muted">Page: {item.page}</p></div><span className="rounded-full bg-alpha-ice px-3 py-1 text-sm font-semibold text-alpha-blue">{item.count}</span></div>)}</div></div>
      </div>
    </div>
  );
}
