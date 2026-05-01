import { useEffect, useState } from 'react';
import { HeartPulse, Menu, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import ThemeLanguageControls from '../../components/ThemeLanguageControls';

export default function Navbar() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const links = [
    [t('common.home'), '/'],
    [t('common.about'), '/about'],
    [t('common.stories'), '/stories'],
    [t('common.contact'), '/contact']
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 px-4 py-4 md:px-8 ${scrolled ? 'backdrop-blur-xl' : ''}`}>
      <div className={`mx-auto flex max-w-7xl items-center justify-between rounded-full border px-5 py-3 transition ${scrolled ? 'border-white/20 panel-card shadow-soft' : 'border-white/20 bg-white/10 text-white'}`}>
        <Link to="/" className={`flex items-center gap-3 text-lg font-bold ${scrolled ? '' : 'text-white'}`} style={scrolled ? { color: 'var(--text-main)' } : undefined}>
          <span className={`rounded-2xl p-2 ${scrolled ? 'bg-alpha-ice text-alpha-blue' : 'bg-white/10 text-white'}`}><HeartPulse size={20} /></span>
          {t('brand.name')}
        </Link>

        <nav className="hidden items-center gap-5 md:flex">
          {links.map(([label, to]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `${scrolled ? 'text-sm font-medium' : 'text-sm font-medium text-white/85'} transition hover:text-alpha-cyan ${isActive ? 'text-alpha-cyan' : ''}` } style={({isActive}) => scrolled && !isActive ? {color: 'var(--text-muted)'} : undefined}>
              {label}
            </NavLink>
          ))}
          <ThemeLanguageControls />
          <Link to="/admin/login" className="rounded-full bg-alpha-blue px-4 py-2 text-sm font-semibold text-white shadow-soft transition hover:translate-y-[-2px]">
            {t('navbar.adminConsole')}
          </Link>
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeLanguageControls compact />
          <button type="button" onClick={() => setOpen((prev) => !prev)} className={`${scrolled ? '' : 'text-white'}`} style={scrolled ? { color: 'var(--text-main)' } : undefined}>
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="mx-auto mt-3 max-w-7xl rounded-[28px] panel-card p-4 shadow-soft backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-3">
            {links.map(([label, to]) => (
              <NavLink key={to} to={to} onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 font-medium transition hover:bg-alpha-ice hover:text-alpha-blue" style={{ color: 'var(--text-main)' }}>
                {label}
              </NavLink>
            ))}
            <Link to="/admin/login" onClick={() => setOpen(false)} className="rounded-2xl bg-alpha-blue px-4 py-3 font-semibold text-white">
              {t('navbar.adminConsole')}
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
