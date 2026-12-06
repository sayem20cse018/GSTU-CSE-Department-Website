'use client';
import { useState, useEffect, useCallback } from 'react';
import { AdminPageTitle } from '@/context/AdminPageContext';
import Button     from '@/components/admin/ui/Button';
import Badge      from '@/components/admin/ui/Badge';
import EmptyState from '@/components/admin/ui/EmptyState';
import { useToast }   from '@/components/admin/ui/Toast';
import { useConfirm } from '@/components/admin/ui/ConfirmDialog';
import { cn } from '@/lib/utils/cn';
import { adminGet, adminPost, adminPatch, adminDelete } from '@/lib/api/admin-fetch';

interface AdmissionNotice {
  id: string;
  title: string;
  category: string;
  session?: string;
  description?: string;
  content?: string;
  externalUrl?: string;
  publishedAt: string;
  effectiveAt?: string;
  expiresAt?: string;
  isPinned: boolean;
  isPublished: boolean;
  createdAt: string;
}

const CATEGORIES = [
  { value: 'general',  label: 'General' },
  { value: 'ug',       label: 'Undergraduate' },
  { value: 'graduate', label: 'Graduate' },
  { value: 'result',   label: 'Result' },
  { value: 'merit',    label: 'Merit List' },
  { value: 'fee',      label: 'Fee' },
];

const EMPTY = {
  title: '', category: 'general', session: '', description: '', content: '',
  externalUrl: '', publishedAt: '', effectiveAt: '', expiresAt: '',
  isPinned: false, isPublished: false,
};

const iCls = 'w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white';
const lCls = 'block text-xs font-semibold text-slate-700 mb-1.5';

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-BD', { year: 'numeric', month: 'short', day: 'numeric' });
}

export default function AdmissionNoticesPage() {
  const [list,    setList]    = useState<AdmissionNotice[]>([]);
  const [loading, setLoading] = useState(true);
  const [form,    setForm]    = useState(EMPTY);
  const [editing, setEditing] = useState<AdmissionNotice | null>(null);
  const [open,    setOpen]    = useState(false);
  const [saving,  setSaving]  = useState(false);
  const [delId,   setDelId]   = useState<string | null>(null);
  const [err,     setErr]     = useState('');

  const toast = useToast();
  const { confirm, ConfirmDialog } = useConfirm();

  const load = useCallback(async () => {
    setLoading(true);
    try { setList(await adminGet<AdmissionNotice[]>('/admission/notices')); }
    catch { setList([]); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const F = <K extends keyof typeof EMPTY>(k: K, v: (typeof EMPTY)[K]) =>
    setForm(p => ({ ...p, [k]: v }));

  function openNew() { setEditing(null); setForm(EMPTY); setErr(''); setOpen(true); }
  function openEdit(n: AdmissionNotice) {
    setEditing(n);
    setForm({
      title: n.title, category: n.category, session: n.session ?? '',
      description: n.description ?? '', content: n.content ?? '',
      externalUrl: n.externalUrl ?? '',
      publishedAt: n.publishedAt ? n.publishedAt.slice(0, 10) : '',
      effectiveAt: n.effectiveAt ? n.effectiveAt.slice(0, 10) : '',
      expiresAt:   n.expiresAt   ? n.expiresAt.slice(0, 10)   : '',
      isPinned: n.isPinned, isPublished: n.isPublished,
    });
    setErr(''); setOpen(true);
  }

  async function save() {
    if (!form.title.trim()) { setErr('Title is required.'); return; }
    setSaving(true); setErr('');
    try {
      const payload: Record<string, unknown> = { ...form };
      if (!form.publishedAt) delete payload.publishedAt;
      if (!form.effectiveAt) delete payload.effectiveAt;
      if (!form.expiresAt)   delete payload.expiresAt;
      if (!form.session)     delete payload.session;
      if (!form.externalUrl) delete payload.externalUrl;

      if (editing) {
        await adminPatch(`/admission/notices/${editing.id}`, payload);
        toast.success('Notice updated!');
      } else {
        await adminPost('/admission/notices', payload);
        toast.success('Notice posted!');
      }
      setOpen(false); load();
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Save failed');
    } finally { setSaving(false); }
  }

  async function del(item: AdmissionNotice) {
    const ok = await confirm({
      title: 'Delete notice?',
      description: `"${item.title}" will be permanently removed.`,
      confirmLabel: 'Delete',
    });
    if (!ok) return;
    setDelId(item.id);
    try { await adminDelete(`/admission/notices/${item.id}`); toast.success('Deleted'); load(); }
    catch (e) { toast.error(e instanceof Error ? e.message : 'Delete failed'); }
    finally { setDelId(null); }
  }

  async function quickToggle(item: AdmissionNotice, field: 'isPublished' | 'isPinned') {
    try {
      await adminPatch(`/admission/notices/${item.id}`, { [field]: !item[field] });
      load();
    } catch (e) { toast.error(e instanceof Error ? e.message : 'Update failed'); }
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <AdminPageTitle title="Admission Notices" />
      {ConfirmDialog}

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Admission Notices</h1>
          <p className="text-sm text-slate-500 mt-0.5">Official admission notices, circulars, and announcements</p>
        </div>
        <Button onClick={openNew} icon={
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} className="w-full h-full">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/>
          </svg>
        }>Post Notice</Button>
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-xl p-6 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-slate-900">{editing ? 'Edit' : 'Post'} Notice</h3>
              <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-slate-600 p-1 rounded">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
            {err && <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-3 py-2 text-sm mb-4">{err}</div>}
            <div className="space-y-4">
              <div>
                <label className={lCls}>Title *</label>
                <input value={form.title} onChange={e => F('title', e.target.value)} placeholder="Notice title" className={iCls}/>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={lCls}>Category</label>
                  <select value={form.category} onChange={e => F('category', e.target.value)} className={iCls}>
                    {CATEGORIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className={lCls}>Session <span className="text-slate-400 font-normal">(optional)</span></label>
                  <input value={form.session} onChange={e => F('session', e.target.value)} placeholder="2024-25" className={iCls}/>
                </div>
              </div>
              <div>
                <label className={lCls}>Description <span className="text-slate-400 font-normal">(short)</span></label>
                <textarea rows={2} value={form.description} onChange={e => F('description', e.target.value)} className={`${iCls} resize-none`}/>
              </div>
              <div>
                <label className={lCls}>Full Content <span className="text-slate-400 font-normal">(optional)</span></label>
                <textarea rows={4} value={form.content} onChange={e => F('content', e.target.value)} className={`${iCls} resize-y`}/>
              </div>
              <div>
                <label className={lCls}>External URL <span className="text-slate-400 font-normal">(optional)</span></label>
                <input type="url" value={form.externalUrl} onChange={e => F('externalUrl', e.target.value)}
                  placeholder="https://…" className={iCls}/>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className={lCls}>Published At</label>
                  <input type="date" value={form.publishedAt} onChange={e => F('publishedAt', e.target.value)} className={iCls}/>
                </div>
                <div>
                  <label className={lCls}>Effective At</label>
                  <input type="date" value={form.effectiveAt} onChange={e => F('effectiveAt', e.target.value)} className={iCls}/>
                </div>
                <div>
                  <label className={lCls}>Expires At</label>
                  <input type="date" value={form.expiresAt} onChange={e => F('expiresAt', e.target.value)} className={iCls}/>
                </div>
              </div>
              <div className="flex gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.isPublished} onChange={e => F('isPublished', e.target.checked)} className="w-4 h-4 accent-green-600"/>
                  <span className="text-sm font-medium text-slate-700">Published</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.isPinned} onChange={e => F('isPinned', e.target.checked)} className="w-4 h-4 accent-amber-500"/>
                  <span className="text-sm font-medium text-slate-700">Pinned</span>
                </label>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <Button onClick={save} loading={saving} className="flex-1">{editing ? 'Update' : 'Post'}</Button>
              <Button variant="secondary" onClick={() => setOpen(false)} className="flex-1">Cancel</Button>
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        {loading ? (
          <div className="p-6 space-y-3">{[1,2,3].map(i => <div key={i} className="h-14 bg-slate-100 rounded-xl animate-pulse"/>)}</div>
        ) : list.length === 0 ? (
          <EmptyState title="No notices yet" description="Post the first admission notice." action={<Button onClick={openNew}>Post Notice</Button>}/>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500 font-semibold uppercase tracking-wider">
                <th className="text-left px-5 py-3">Title</th>
                <th className="text-center px-4 py-3 hidden sm:table-cell">Category</th>
                <th className="text-center px-4 py-3 hidden md:table-cell">Date</th>
                <th className="text-center px-4 py-3">Status</th>
                <th className="text-center px-4 py-3">Pinned</th>
                <th className="text-right px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {list.map((n, i) => (
                <tr key={n.id} className={cn('border-b border-slate-100 last:border-0 hover:bg-slate-50', i%2 ? 'bg-white' : '')}>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-900 line-clamp-1">{n.title}</p>
                    {n.session && <p className="text-xs text-slate-400 mt-0.5">Session: {n.session}</p>}
                  </td>
                  <td className="px-4 py-3 text-center hidden sm:table-cell">
                    <Badge variant="neutral">{n.category}</Badge>
                  </td>
                  <td className="px-4 py-3 text-center text-xs text-slate-400 hidden md:table-cell">
                    {formatDate(n.publishedAt)}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => quickToggle(n, 'isPublished')}
                      className="focus:outline-none"
                      title="Toggle publish"
                    >
                      <Badge variant={n.isPublished ? 'success' : 'neutral'}>{n.isPublished ? 'Live' : 'Draft'}</Badge>
                    </button>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button
                      onClick={() => quickToggle(n, 'isPinned')}
                      className={`text-lg focus:outline-none transition ${n.isPinned ? 'text-amber-500' : 'text-slate-300 hover:text-amber-400'}`}
                      title="Toggle pin"
                    >
                      📌
                    </button>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Button size="sm" variant="secondary" onClick={() => openEdit(n)}>Edit</Button>
                      <Button size="sm" variant="danger" loading={delId === n.id} onClick={() => del(n)}>Delete</Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
