import { BarChart3, LayoutDashboard, LogOut, Mail, MonitorPlay } from 'lucide-react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import ThemeLanguageControls from '../components/ThemeLanguageControls';

export default function AdminLayout() {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const links = [
    { to: '/admin', label: t('common.dashboard'), icon: LayoutDashboard, end: true },
    { to: '/admin/stories', label: t('common.stories'), icon: MonitorPlay },
    { to: '/admin/messages', label: t('common.messages'), icon: Mail },
    { to: '/admin/analytics', label: t('common.analytics'), icon: BarChart3 }
  ];

  const onLogout = () => { logout(); navigate('/admin/login'); };

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-main)' }}>
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <aside className="border-r p-6" style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}>
          <div className="rounded-[28px] bg-alpha-gradient p-6 text-white shadow-soft">
            <p className="text-sm uppercase tracking-[0.32em] text-white/80">{t('brand.name')}</p>
            <h2 className="mt-3 text-2xl font-bold">{t('admin.console')}</h2>
            <p className="mt-2 text-sm text-blue-50/90">{t('admin.consoleDesc')}</p>
          </div>

          <div className="mt-5"><ThemeLanguageControls /></div>

          <nav className="mt-8 space-y-2">
            {links.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3 font-medium transition ${isActive ? 'bg-alpha-blue text-white shadow-soft' : 'hover:bg-alpha-ice hover:text-alpha-blue'}`} style={({isActive}) => !isActive ? { color: 'var(--text-muted)' } : undefined}>
                  <Icon size={18} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="mt-10 rounded-[24px] surface-soft p-4">
            <p className="text-sm text-muted">{t('admin.loggedInAs')}</p>
            <p className="mt-1 font-semibold" style={{ color: 'var(--text-main)' }}>{user?.email}</p>
            <button onClick={onLogout} className="mt-4 inline-flex items-center gap-2 rounded-full bg-alpha-dark px-4 py-2 text-sm font-semibold text-white">
              <LogOut size={16} /> {t('common.logout')}
            </button>
          </div>
        </aside>
        <div className="p-6 md:p-8 lg:p-10"><Outlet /></div>
      </div>
    </div>
  );
}
