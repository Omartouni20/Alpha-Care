import { HeartPulse, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t px-6 py-12 md:px-10 lg:px-16" style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-card)' }}>
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3 text-xl font-bold" style={{ color: 'var(--text-main)' }}>
            <span className="rounded-2xl bg-alpha-ice p-2 text-alpha-blue"><HeartPulse size={20} /></span>
            {t('brand.name')}
          </div>
          <p className="mt-4 max-w-sm leading-7 text-muted">{t('footer.desc')}</p>
        </div>
        <div>
          <h4 className="font-semibold" style={{ color: 'var(--text-main)' }}>{t('footer.quickLinks')}</h4>
          <ul className="mt-4 space-y-3 text-muted">
            <li><Link to="/">{t('common.home')}</Link></li>
            <li><Link to="/about">{t('common.about')}</Link></li>
            <li><Link to="/stories">{t('common.stories')}</Link></li>
            <li><Link to="/contact">{t('common.contact')}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold" style={{ color: 'var(--text-main)' }}>{t('contact.contactInfo')}</h4>
          <div className="mt-4 space-y-3 text-muted">
            <p className="flex items-center gap-3"><Phone size={16} /> +20 100 000 0000</p>
            <p className="flex items-center gap-3"><Mail size={16} /> hello@alphacare.com</p>
            <p className="flex items-center gap-3"><MapPin size={16} /> {t('contact.location')}</p>
          </div>
        </div>
        <div>
          <h4 className="font-semibold" style={{ color: 'var(--text-main)' }}>{t('common.admin')}</h4>
          <p className="mt-4 leading-7 text-muted">{t('footer.adminDesc')}</p>
        </div>
      </div>
    </footer>
  );
}
