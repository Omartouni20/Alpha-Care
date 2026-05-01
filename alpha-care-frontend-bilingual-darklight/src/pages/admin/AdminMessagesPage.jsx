import { useEffect, useState } from 'react';
import { MailOpen, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { deleteContact, getContacts, updateContactStatus } from '../../api/contactApi';
import { formatDate } from '../../utils/format';
import { useLanguage } from '../../context/LanguageContext';

export default function AdminMessagesPage() {
  const { t } = useLanguage();
  const statuses = ['all', 'new', 'read', 'replied'];
  const [messages, setMessages] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const loadMessages = async (statusValue = filter) => {
    try { setMessages(await getContacts(statusValue === 'all' ? '' : statusValue)); } finally { setLoading(false); }
  };
  useEffect(() => { loadMessages(filter); }, [filter]);

  const handleStatus = async (id, status) => {
    try { await updateContactStatus(id, status); toast.success(t('admin.statusUpdated')); await loadMessages(filter); } catch (error) { toast.error(error?.response?.data?.message || 'Update failed.'); }
  };
  const handleDelete = async (id) => {
    if (!window.confirm(t('admin.deleteConfirmMessage'))) return;
    try { await deleteContact(id); toast.success(t('admin.deletedMessage')); await loadMessages(filter); } catch (error) { toast.error(error?.response?.data?.message || 'Delete failed.'); }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div><p className="text-sm font-semibold uppercase tracking-[0.32em] text-alpha-cyan">Inbox</p><h1 className="mt-3 text-3xl font-bold" style={{ color: 'var(--text-main)' }}>{t('admin.messagesTitle')}</h1><p className="mt-2 text-muted">{t('admin.messagesDesc')}</p></div>
        <div className="flex flex-wrap gap-2">{statuses.map((status) => <button key={status} onClick={() => setFilter(status)} className={`rounded-full px-4 py-2 text-sm font-semibold ${filter === status ? 'bg-alpha-blue text-white' : 'panel-card shadow-soft'}`}>{t(`admin.filters.${status}`)}</button>)}</div>
      </div>
      <div className="space-y-5">
        {loading ? <div className="panel-card rounded-[28px] p-6 shadow-soft">{t('common.loading')}</div> : messages.length === 0 ? <div className="panel-card rounded-[28px] p-6 shadow-soft">{t('admin.noMessages')}</div> : messages.map((message) => (
          <article key={message._id} className="panel-card rounded-[28px] p-6 shadow-soft">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3"><h2 className="text-xl font-bold" style={{ color: 'var(--text-main)' }}>{message.name}</h2><span className={`rounded-full px-3 py-1 text-xs font-semibold ${message.status === 'new' ? 'bg-amber-100 text-amber-700' : message.status === 'read' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'}`}>{t(`admin.filters.${message.status}`)}</span></div>
                <div className="mt-3 flex flex-wrap gap-5 text-sm text-muted"><p>{message.email}</p><p>{message.phone || t('admin.noPhone')}</p><p>{formatDate(message.createdAt)}</p></div>
                <p className="mt-5 leading-8 text-muted">{message.message}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button onClick={() => handleStatus(message._id, 'read')} className="inline-flex items-center gap-2 rounded-full bg-alpha-blue px-4 py-2 text-sm font-semibold text-white"><MailOpen size={16} />{t('admin.markRead')}</button>
                <button onClick={() => handleStatus(message._id, 'replied')} className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">{t('admin.markReplied')}</button>
                <button onClick={() => handleDelete(message._id)} className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-4 py-2 text-sm font-semibold text-white"><Trash2 size={16} />{t('common.delete')}</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
