import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import toast from 'react-hot-toast';
import SectionTitle from '../../components/SectionTitle';
import { createContact } from '../../api/contactApi';
import useTrackPageVisit from '../../hooks/useTrackPageVisit';
import { useLanguage } from '../../context/LanguageContext';

export default function ContactPage() {
  const { t } = useLanguage();
  useTrackPageVisit('contact');
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await createContact(form);
      toast.success(t('contact.success'));
      setForm({ name: '', email: '', phone: '', message: '' });
    } catch {
      toast.error(t('contact.fail'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-6 pb-24 pt-32 md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <SectionTitle eyebrow={t('contact.eyebrow')} title={t('contact.title')} description={t('contact.desc')} align="left" />
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <form onSubmit={handleSubmit} className="panel-card rounded-[32px] p-8 shadow-soft">
            <h3 className="text-2xl font-bold" style={{ color: 'var(--text-main)' }}>{t('contact.cardTitle')}</h3>
            <p className="mt-3 text-muted">{t('contact.cardDesc')}</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <label className="block md:col-span-1"><span className="mb-2 block font-medium" style={{ color: 'var(--text-main)' }}>{t('contact.name')}</span><input name="name" value={form.name} onChange={handleChange} required className="w-full rounded-2xl border px-4 py-3 outline-none" style={{ background: 'var(--bg-main)', borderColor: 'var(--border-soft)', color: 'var(--text-main)' }} /></label>
              <label className="block md:col-span-1"><span className="mb-2 block font-medium" style={{ color: 'var(--text-main)' }}>{t('contact.email')}</span><input type="email" name="email" value={form.email} onChange={handleChange} required className="w-full rounded-2xl border px-4 py-3 outline-none" style={{ background: 'var(--bg-main)', borderColor: 'var(--border-soft)', color: 'var(--text-main)' }} /></label>
              <label className="block md:col-span-2"><span className="mb-2 block font-medium" style={{ color: 'var(--text-main)' }}>{t('contact.phone')}</span><input name="phone" value={form.phone} onChange={handleChange} className="w-full rounded-2xl border px-4 py-3 outline-none" style={{ background: 'var(--bg-main)', borderColor: 'var(--border-soft)', color: 'var(--text-main)' }} /></label>
              <label className="block md:col-span-2"><span className="mb-2 block font-medium" style={{ color: 'var(--text-main)' }}>{t('contact.message')}</span><textarea name="message" value={form.message} onChange={handleChange} required rows="6" className="w-full rounded-2xl border px-4 py-3 outline-none" style={{ background: 'var(--bg-main)', borderColor: 'var(--border-soft)', color: 'var(--text-main)' }} /></label>
            </div>
            <button disabled={loading} className="mt-6 rounded-full bg-alpha-blue px-6 py-3.5 font-semibold text-white shadow-soft">{loading ? t('contact.sending') : t('contact.submit')}</button>
          </form>
          <div className="space-y-6">
            <div className="panel-card rounded-[32px] p-8 shadow-soft">
              <h3 className="text-2xl font-bold" style={{ color: 'var(--text-main)' }}>{t('contact.contactInfo')}</h3>
              <div className="mt-6 space-y-5 text-muted">
                <p className="flex items-center gap-3"><Mail size={18} /> hello@alphacare.com</p>
                <p className="flex items-center gap-3"><Phone size={18} /> +20 100 000 0000</p>
                <p className="flex items-center gap-3"><MapPin size={18} /> {t('contact.location')}</p>
              </div>
            </div>
            <div className="rounded-[32px] bg-alpha-gradient p-8 text-white shadow-glow">
              <h3 className="text-2xl font-bold">{t('contact.office')}</h3>
              <p className="mt-4 leading-8 text-blue-50/90">{t('contact.officeValue')}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
