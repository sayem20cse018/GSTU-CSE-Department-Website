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

interface UGSection {
  id: string;
  sectionKey: string;
  title: string;
  content: string;
  sortOrder: number;
  isPublished: boolean;
}

const SECTION_KEYS = [
  { value: 'overview',     label: 'Overview' },
  { value: 'eligibility',  label: 'Eligibility' },
  { value: 'procedure',    label: 'Application Procedure' },
  { value: 'test',         label: 'Admission Test' },
  { value: 'documents',    label: 'Required Documents' },
  { value: 'schedule',     label: 'Schedule / Timeline' },
  { value: 'faq',          label: 'FAQ' },
  { value: 'other',        label: 'Other' },
];

const EMPTY = { sectionKey: 'overview', title: '', content: '', sortOrder: 0, isPublished: false };
const iCls = 'w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white';
const lCls = 'block text-xs font-semibold text-slate-700 mb-1.5';

export default function UGContentPage() {
  const [list,    setList]    = useState<UGSection[]>([]);
  const [loading, setLoading] = useState(true);
  const [form,    setForm]    = useState(EMPTY);
  const [editing, setEditing] = useState<UGSection | null>(null);
  const [open,    setOpen]    = useState(false);
  const [saving,  setSaving]  = useState(false);
  const [delId,   setDelId]   = useState<string | null>(null);
  const [err,     setErr]     = useState('');

  const toast = useToast();
  const { confirm, ConfirmDialog } = useConfirm();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      // admin view — fetch all (backend public endpoint returns only published;
      // we pass a flag via query but public endpoint ignores it, so we get published only here)
      const data = await adminGet<UGSection[]>('/admission/content/ug?admin=true');
      setList(data);
    } catch {
      setList([]);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  const F = <K extends keyof typeof EMPTY>(k: K, v: (typeof EMPTY)[K]) =>
    setForm(p => ({ ...p, [k]: v }));

  function openNew() { setEditing(null); setForm(EMPTY); setErr(''); setOpen(true); }
  function openEdit(s: UGSection) {
    setEditing(s);
    setForm({ sectionKey: s.sectionKey, title: s.title, content: s.content, sortOrder: s.sortOrder, isPublished: s.isPublished });
    setErr(''); setOpen(true);
  }

  async function save() {
    if (!form.title.trim())   { setErr('Title is required.'); return; }
    if (!form.content.trim()) { setErr('Content is required.'); return; }
    setSaving(true); setErr('');
    try {
      if (editing) {
        await adminPatch(`/admission/content/ug/${editing.id}`, form);
        toast.success('Section updated!');
      } else {
        await adminPost('/admission/content/ug', form);
        toast.success('Section created!');
      }
      setOpen(false); load();
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Save failed';
      setErr(msg);
    } finally { setSaving(false); }
  }

  async function del(item: UGSection) {
    const ok = await confirm({
      title: 'Delete section?',
      description: `"${item.title}" will be permanently removed.`,
      confirmLabel: 'Delete',
    });
    if (!ok) return;
    setDelId(item.id);
    try { await adminDelete(`/admission/content/ug/${item.id}`); toast.success('Deleted'); load(); }
    catch (e) { toast.error(e instanceof Error ? e.message : 'Delete failed'); }
    finally { setDelId(null); }
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <AdminPageTitle title="UG Admission Content" />
      {ConfirmDialog}

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Undergraduate Admission Content</h1>
          <p className="text-sm text-slate-500 mt-0.5">Sections displayed on the public UG admission page</p>
        </div>
        <Button onClick={openNew} icon={
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} className="w-full h-full">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/>
          </svg>
        }>Add Section</Button>
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-xl p-6 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-slate-900">{editing ? 'Edit' : 'Add'} Section</h3>
              <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-slate-600 p-1 rounded">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
            {err && <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-3 py-2 text-sm mb-4">{err}</div>}
            <div className="space-y-4">
              <div>
                <label className={lCls}>Section Key</label>
                <select value={form.sectionKey} onChange={e => F('sectionKey', e.target.value)} className={iCls}>
                  {SECTION_KEYS.map(k => <option key={k.value} value={k.value}>{k.label}</option>)}
                </select>
              </div>
              <div>
                <label className={lCls}>Title *</label>
                <input value={form.title} onChange={e => F('title', e.target.value)} placeholder="Section title" className={iCls}/>
              </div>
              <div>
                <label className={lCls}>Content *</label>
                <textarea rows={8} value={form.content} onChange={e => F('content', e.target.value)}
                  placeholder="Enter section content (plain text or Markdown)…"
                  className={`${iCls} resize-y font-mono text-xs`}/>
              </div>
              <div>
                <label className={lCls}>Sort Order</label>
                <input type="number" value={form.sortOrder} onChange={e => F('sortOrder', +e.target.value)} className={iCls}/>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.isPublished} onChange={e => F('isPublished', e.target.checked)} className="w-4 h-4 accent-green-600"/>
                <span className="text-sm font-medium text-slate-700">Published (visible on public page)</span>
              </label>
            </div>
            <div className="flex gap-3 mt-6">
              <Button onClick={save} loading={saving} className="flex-1">{editing ? 'Update' : 'Create'}</Button>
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
          <EmptyState title="No sections yet" description="Add the first content section." action={<Button onClick={openNew}>Add Section</Button>}/>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500 font-semibold uppercase tracking-wider">
                <th className="text-left px-5 py-3">Section</th>
                <th className="text-center px-4 py-3 hidden sm:table-cell">Key</th>
                <th className="text-center px-4 py-3 hidden md:table-cell">Order</th>
                <th className="text-center px-4 py-3">Status</th>
                <th className="text-right px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {list.map((s, i) => (
                <tr key={s.id} className={cn('border-b border-slate-100 last:border-0 hover:bg-slate-50', i%2 ? 'bg-white' : '')}>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-900">{s.title}</p>
                    <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{s.content.slice(0, 80)}{s.content.length > 80 ? '…' : ''}</p>
                  </td>
                  <td className="px-4 py-3 text-center hidden sm:table-cell">
                    <code className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded">{s.sectionKey}</code>
                  </td>
                  <td className="px-4 py-3 text-center text-slate-500 hidden md:table-cell">{s.sortOrder}</td>
                  <td className="px-4 py-3 text-center">
                    <Badge variant={s.isPublished ? 'success' : 'neutral'}>{s.isPublished ? 'Live' : 'Draft'}</Badge>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Button size="sm" variant="secondary" onClick={() => openEdit(s)}>Edit</Button>
                      <Button size="sm" variant="danger" loading={delId === s.id} onClick={() => del(s)}>Delete</Button>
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
