import { useEffect, useState } from 'react';
import { Eye, EyeOff, Trash2, UploadCloud } from 'lucide-react';
import toast from 'react-hot-toast';
import { createStory, deleteStory, getAdminStories, updateStory } from '../../api/storiesApi';
import { formatDate } from '../../utils/format';
import { useLanguage } from '../../context/LanguageContext';

export default function AdminStoriesPage() {
  const { t } = useLanguage();
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', video: null });

  const loadStories = async () => {
    try { setStories(await getAdminStories()); } finally { setLoading(false); }
  };
  useEffect(() => { loadStories(); }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!form.video) return;
    setUploading(true);
    try {
      await createStory(form);
      toast.success(t('admin.storyCreated'));
      setForm({ title: '', description: '', video: null });
      e.target.reset();
      await loadStories();
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Upload failed.');
    } finally { setUploading(false); }
  };

  const handleToggle = async (story) => {
    try {
      await updateStory(story._id, { isActive: !story.isActive });
      toast.success(t('admin.storyUpdated'));
      await loadStories();
    } catch (error) { toast.error(error?.response?.data?.message || 'Update failed.'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(t('admin.deleteConfirmStory'))) return;
    try { await deleteStory(id); toast.success(t('admin.deletedStory')); await loadStories(); } catch (error) { toast.error(error?.response?.data?.message || 'Delete failed.'); }
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.32em] text-alpha-cyan">{t('common.stories')}</p>
        <h1 className="mt-3 text-3xl font-bold" style={{ color: 'var(--text-main)' }}>{t('admin.storiesTitle')}</h1>
        <p className="mt-2 text-muted">{t('admin.storiesDesc')}</p>
      </div>
      <form onSubmit={handleCreate} className="panel-card rounded-[28px] p-6 shadow-soft">
        <div className="flex items-center gap-3"><div className="rounded-2xl bg-alpha-ice p-3 text-alpha-blue"><UploadCloud size={20} /></div><h2 className="text-xl font-bold" style={{ color: 'var(--text-main)' }}>{t('admin.uploadStory')}</h2></div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <input placeholder={t('admin.storyTitle')} value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} required className="w-full rounded-2xl border px-4 py-3 outline-none" style={{ background: 'var(--bg-main)', borderColor: 'var(--border-soft)', color: 'var(--text-main)' }} />
          <input type="file" accept="video/*" onChange={(e) => setForm((p) => ({ ...p, video: e.target.files?.[0] || null }))} required className="w-full rounded-2xl border px-4 py-3 outline-none" style={{ background: 'var(--bg-main)', borderColor: 'var(--border-soft)', color: 'var(--text-main)' }} />
          <textarea placeholder={t('admin.storyDescription')} value={form.description} onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))} rows="3" className="w-full rounded-2xl border px-4 py-3 outline-none md:col-span-2" style={{ background: 'var(--bg-main)', borderColor: 'var(--border-soft)', color: 'var(--text-main)' }} />
        </div>
        <button disabled={uploading} className="mt-5 rounded-full bg-alpha-blue px-6 py-3.5 font-semibold text-white">{uploading ? t('admin.uploading') : t('admin.upload')}</button>
      </form>
      <div className="space-y-5">
        {loading ? <div className="panel-card rounded-[28px] p-6 shadow-soft">{t('common.loading')}</div> : stories.length === 0 ? <div className="panel-card rounded-[28px] p-6 shadow-soft">{t('admin.noStories')}</div> : stories.map((story) => (
          <article key={story._id} className="panel-card rounded-[28px] p-6 shadow-soft">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3"><h2 className="text-xl font-bold" style={{ color: 'var(--text-main)' }}>{story.title}</h2><span className={`rounded-full px-3 py-1 text-xs font-semibold ${story.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-700'}`}>{story.isActive ? t('common.active') : t('common.hidden')}</span></div>
                {story.description ? <p className="mt-3 leading-7 text-muted">{story.description}</p> : null}
                <div className="mt-3 flex flex-wrap gap-5 text-sm text-muted"><p>{formatDate(story.createdAt)}</p><p>{story.views || 0} views</p></div>
              </div>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => handleToggle(story)} className="inline-flex items-center gap-2 rounded-full bg-alpha-blue px-4 py-2 text-sm font-semibold text-white">{story.isActive ? <EyeOff size={16} /> : <Eye size={16} />}{story.isActive ? t('common.hide') : t('common.show')}</button>
                <button onClick={() => handleDelete(story._id)} className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-4 py-2 text-sm font-semibold text-white"><Trash2 size={16} />{t('common.delete')}</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
