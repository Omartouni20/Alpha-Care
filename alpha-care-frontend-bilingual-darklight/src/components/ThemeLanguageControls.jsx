import { Languages, MoonStar, SunMedium } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export default function ThemeLanguageControls({ compact = false }) {
  const { language, toggleLanguage, t } = useLanguage();
  const { isDark, toggleTheme } = useTheme();

const btnClass = compact
  ? `
    inline-flex h-10 w-10 items-center justify-center rounded-full
    bg-[#2c4298] text-white
    hover:bg-[#1f3175]
    transition
    dark:bg-white/10 dark:text-white dark:border dark:border-white/20 dark:hover:bg-white/20
  `
  : `
    inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold
    bg-[#2c4298] text-white
    hover:bg-[#1f3175]
    transition
    dark:bg-white/10 dark:text-white dark:border dark:border-white/20 dark:hover:bg-white/20
  `;

  return (
    <div className="flex items-center gap-2">
      <button type="button" onClick={toggleLanguage} className={btnClass} title={t('navbar.switchLanguage')}>
        <Languages size={18} />
        {compact ? null : <span>{language === 'en' ? t('common.arabic') : t('common.english')}</span>}
      </button>
      <button type="button" onClick={toggleTheme} className={btnClass} title={t('navbar.switchTheme')}>
        {isDark ? <SunMedium size={18} /> : <MoonStar size={18} />}
        {compact ? null : <span>{isDark ? t('common.lightMode') : t('common.darkMode')}</span>}
      </button>
    </div>
  );
}
