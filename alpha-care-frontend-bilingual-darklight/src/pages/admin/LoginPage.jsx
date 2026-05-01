import { useState } from 'react';
import { motion } from 'framer-motion';
import { HeartPulse, LockKeyhole, Mail } from 'lucide-react';
import toast from 'react-hot-toast';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../context/LanguageContext';
import ThemeLanguageControls from '../../components/ThemeLanguageControls';

export default function LoginPage() {
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const redirectTo = location.state?.from?.pathname || '/admin';

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await login({ email, password });
      toast.success(t('adminLogin.success'));
      navigate(redirectTo, { replace: true });
    } catch (error) {
      toast.error(error?.response?.data?.message || t('adminLogin.fail'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen bg-alpha-gradient lg:grid-cols-2">
      <div className="hidden px-10 py-14 text-white lg:flex lg:flex-col lg:justify-between">
        <div>
          <ThemeLanguageControls />
          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur">
            <HeartPulse size={18} /> {t('admin.console')}
          </div>
          <h1 className="mt-8 max-w-xl text-5xl font-bold leading-tight">{t('adminLogin.panelTitle')}</h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-blue-50/90">{t('adminLogin.panelDesc')}</p>
        </div>
        <div className="rounded-[32px] border border-white/20 bg-white/10 p-6 backdrop-blur">
          <p className="text-sm uppercase tracking-[0.3em] text-white/80">Features</p>
          <ul className="mt-4 space-y-3 text-blue-50/90">
            {t('adminLogin.features').map((feature) => <li key={feature}>{feature}</li>)}
          </ul>
        </div>
      </div>
      <div className="flex items-center justify-center px-6 py-10 md:px-10">
        <motion.form initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} onSubmit={onSubmit} className="w-full max-w-xl rounded-[36px] panel-card p-8 shadow-soft md:p-10">
          <div className="inline-flex rounded-2xl bg-alpha-ice p-3 text-alpha-blue"><HeartPulse size={26} /></div>
          <h2 className="mt-5 text-3xl font-bold" style={{ color: 'var(--text-main)' }}>{t('adminLogin.title')}</h2>
          <p className="mt-3 text-muted">{t('adminLogin.desc')}</p>
          <label className="mt-8 block"><span className="mb-2 block font-medium" style={{ color: 'var(--text-main)' }}>{t('adminLogin.email')}</span><div className="flex items-center gap-3 rounded-2xl border px-4 py-3" style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-main)' }}><Mail size={18} className="text-slate-400" /><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full border-none bg-transparent outline-none" style={{ color: 'var(--text-main)' }} placeholder="admin@alphacare.com" /></div></label>
          <label className="mt-5 block"><span className="mb-2 block font-medium" style={{ color: 'var(--text-main)' }}>{t('adminLogin.password')}</span><div className="flex items-center gap-3 rounded-2xl border px-4 py-3" style={{ borderColor: 'var(--border-soft)', background: 'var(--bg-main)' }}><LockKeyhole size={18} className="text-slate-400" /><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full border-none bg-transparent outline-none" style={{ color: 'var(--text-main)' }} placeholder="••••••••" /></div></label>
          <button disabled={loading} className="mt-8 w-full rounded-full bg-alpha-blue px-6 py-3.5 font-semibold text-white shadow-soft transition hover:translate-y-[-2px] disabled:cursor-not-allowed disabled:opacity-70">{loading ? t('adminLogin.submitting') : t('adminLogin.submit')}</button>
        </motion.form>
      </div>
    </div>
  );
}
