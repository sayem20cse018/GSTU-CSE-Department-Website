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

interface GradProgram {
  id: string;
  programName: string;
  degreeType: string;
  session?: string;
  overview?: string;
  qualifications?: string;
  cgpaRequired?: string;
  prerequisites?: string;
  testInfo?: string;
  procedure?: string;
  documents?: string;
  instructions?: string;
  sortOrder: number;
  isPublished: boolean;
}

const DEGREE_TYPES = [
  { value: 'masters', label: 'Masters (MSc / MEngg / MPhil)' },
  { value: 'phd',     label: 'PhD' },
];

const EMPTY = {
  programName: '', degreeType: 'masters', session: '', overview: '', qualifications: '',
  cgpaRequired: '', prerequisites: '', testInfo: '', procedure: '', documents: '',
  instructions: '', sortOrder: 0, isPublished: false,
};

const iCls = 'w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white';
const lCls = 'block text-xs font-semibold text-slate-700 mb-1.5';

export default function GradProgramsPage() {
  const [list,    setList]    = useState<GradProgram[]>([]);
  const [loading, setLoading] = useState(true);
  const [form,    setForm]    = useState(EMPTY);
  const [editing, setEditing] = useState<GradProgram | null>(null);
  const [open,    setOpen]    = useState(false);
  const [saving,  setSaving]  = useState(false);
  const [delId,   setDelId]   = useState<string | null>(null);
  const [err,     setErr]     = useState('');

  const toast = useToast();
  const { confirm, ConfirmDialog } = useConfirm();

  const load = useCallback(async () => {
    setLoading(true);
    try { setList(await adminGet<GradProgram[]>('/admission/content/grad')); }
    catch { setList([]); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const F = <K extends keyof typeof EMPTY>(k: K, v: (typeof EMPTY)[K]) =>
    setForm(p => ({ ...p, [k]: v }));

  function openNew() { setEditing(null); setForm(EMPTY); setErr(''); setOpen(true); }
  function openEdit(p: GradProgram) {
    setEditing(p);
    setForm({
      programName: p.programName, degreeType: p.degreeType, session: p.session ?? '',
      overview: p.overview ?? '', qualifications: p.qualifications ?? '',
      cgpaRequired: p.cgpaRequired ?? '', prerequisites: p.prerequisites ?? '',
      testInfo: p.testInfo ?? '', procedure: p.procedure ?? '',
      documents: p.documents ?? '', instructions: p.instructions ?? '',
      sortOrder: p.sortOrder, isPublished: p.isPublished,
    });
    setErr(''); setOpen(true);
  }

  async function save() {
    if (!form.programName.trim()) { setErr('Program name is required.'); return; }
    setSaving(true); setErr('');
    try {
      const payload = { ...form, session: form.session || undefined };
      if (editing) {
        await adminPatch(`/admission/content/grad/${editing.id}`, payload);
        toast.success('Program updated!');
      } else {
        await adminPost('/admission/content/grad', payload);
        toast.success('Program created!');
      }
      setOpen(false); load();
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Save failed');
    } finally { setSaving(false); }
  }

  async function del(item: GradProgram) {
    const ok = await confirm({
      title: 'Delete program?',
      description: `"${item.programName}" will be permanently removed.`,
      confirmLabel: 'Delete',
    });
    if (!ok) return;
    setDelId(item.id);
    try { await adminDelete(`/admission/content/grad/${item.id}`); toast.success('Deleted'); load(); }
    catch (e) { toast.error(e instanceof Error ? e.message : 'Delete failed'); }
    finally { setDelId(null); }
  }

  const BADGE: Record<string, string> = {
    masters: 'bg-violet-100 text-violet-700',
    phd:     'bg-emerald-100 text-emerald-700',
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <AdminPageTitle title="Graduate Programs" />
      {ConfirmDialog}

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Graduate Admission Programs</h1>
          <p className="text-sm text-slate-500 mt-0.5">MSc, MEngg, MPhil, PhD — displayed on the graduate admission page</p>
        </div>
        <Button onClick={openNew} icon={
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} className="w-full h-full">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/>
          </svg>
        }>Add Program</Button>
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl p-6 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-slate-900">{editing ? 'Edit' : 'Add'} Graduate Program</h3>
              <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-slate-600 p-1 rounded">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
            {err && <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg px-3 py-2 text-sm mb-4">{err}</div>}
            <div className="space-y-4">
              <div>
                <label className={lCls}>Program Name *</label>
                <input value={form.programName} onChange={e => F('programName', e.target.value)}
                  placeholder="M.Sc. in Computer Science and Engineering" className={iCls}/>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={lCls}>Degree Type</label>
                  <select value={form.degreeType} onChange={e => F('degreeType', e.target.value)} className={iCls}>
                    {DEGREE_TYPES.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className={lCls}>Session <span className="text-slate-400 font-normal">(optional)</span></label>
                  <input value={form.session} onChange={e => F('session', e.target.value)}
                    placeholder="2024-25" className={iCls}/>
                </div>
              </div>
              {([
                ['overview',       'Overview',                        4],
                ['qualifications', 'Eligibility / Qualifications',   4],
                ['cgpaRequired',   'Minimum CGPA Required',          1],
                ['prerequisites',  'Prerequisites',                  3],
                ['testInfo',       'Admission Test Information',     3],
                ['procedure',      'Application Procedure',          4],
                ['documents',      'Required Documents',             4],
                ['instructions',   'Special Instructions',           3],
              ] as [keyof typeof EMPTY, string, number][]).map(([key, label, rows]) => (
                <div key={key}>
                  <label className={lCls}>{label}</label>
                  {rows === 1 ? (
                    <input value={form[key] as string} onChange={e => F(key, e.target.value)} className={iCls}/>
                  ) : (
                    <textarea rows={rows} value={form[key] as string} onChange={e => F(key, e.target.value)}
                      className={`${iCls} resize-y`}/>
                  )}
                </div>
              ))}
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
          <EmptyState title="No programs yet" description="Add the first graduate program." action={<Button onClick={openNew}>Add Program</Button>}/>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500 font-semibold uppercase tracking-wider">
                <th className="text-left px-5 py-3">Program</th>
                <th className="text-center px-4 py-3">Type</th>
                <th className="text-center px-4 py-3 hidden sm:table-cell">Session</th>
                <th className="text-center px-4 py-3">Status</th>
                <th className="text-right px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {list.map((p, i) => (
                <tr key={p.id} className={cn('border-b border-slate-100 last:border-0 hover:bg-slate-50', i%2 ? 'bg-white' : '')}>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-900">{p.programName}</p>
                    {p.overview && <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{p.overview}</p>}
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${BADGE[p.degreeType] ?? 'bg-slate-100 text-slate-600'}`}>
                      {p.degreeType.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center text-slate-500 text-xs hidden sm:table-cell">{p.session ?? '—'}</td>
                  <td className="px-4 py-3 text-center">
                    <Badge variant={p.isPublished ? 'success' : 'neutral'}>{p.isPublished ? 'Live' : 'Draft'}</Badge>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Button size="sm" variant="secondary" onClick={() => openEdit(p)}>Edit</Button>
                      <Button size="sm" variant="danger" loading={delId === p.id} onClick={() => del(p)}>Delete</Button>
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
