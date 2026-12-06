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

interface FeeStructure {
  id: string;
  programName: string;
  degreeType: string;
  session?: string;
  admissionFee?: string;
  tuitionPerCredit?: string;
  semesterFee?: string;
  registrationFee?: string;
  examFee?: string;
  labFee?: string;
  otherFees?: string;
  totalEstimate?: string;
  scholarshipInfo?: string;
  waiverInfo?: string;
  paymentInstructions?: string;
  paymentMethods?: string;
  feePolicy?: string;
  notes?: string;
  effectiveDate?: string;
  sortOrder: number;
  isPublished: boolean;
}

const DEGREE_TYPES = [
  { value: 'undergraduate', label: 'Undergraduate' },
  { value: 'masters',       label: 'Masters' },
  { value: 'phd',           label: 'PhD' },
];

const EMPTY = {
  programName: '', degreeType: 'undergraduate', session: '',
  admissionFee: '', tuitionPerCredit: '', semesterFee: '',
  registrationFee: '', examFee: '', labFee: '', otherFees: '',
  totalEstimate: '', scholarshipInfo: '', waiverInfo: '',
  paymentInstructions: '', paymentMethods: '', feePolicy: '',
  notes: '', effectiveDate: '', sortOrder: 0, isPublished: false,
};

const iCls = 'w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-green-500 bg-white';
const lCls = 'block text-xs font-semibold text-slate-700 mb-1.5';

const DEGREE_BADGE: Record<string, string> = {
  undergraduate: 'bg-blue-100 text-blue-700',
  masters:       'bg-violet-100 text-violet-700',
  phd:           'bg-emerald-100 text-emerald-700',
};

export default function FeesPage() {
  const [list,    setList]    = useState<FeeStructure[]>([]);
  const [loading, setLoading] = useState(true);
  const [form,    setForm]    = useState(EMPTY);
  const [editing, setEditing] = useState<FeeStructure | null>(null);
  const [open,    setOpen]    = useState(false);
  const [saving,  setSaving]  = useState(false);
  const [delId,   setDelId]   = useState<string | null>(null);
  const [err,     setErr]     = useState('');

  const toast = useToast();
  const { confirm, ConfirmDialog } = useConfirm();

  const load = useCallback(async () => {
    setLoading(true);
    try { setList(await adminGet<FeeStructure[]>('/admission/fees')); }
    catch { setList([]); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { load(); }, [load]);

  const F = <K extends keyof typeof EMPTY>(k: K, v: (typeof EMPTY)[K]) =>
    setForm(p => ({ ...p, [k]: v }));

  function openNew() { setEditing(null); setForm(EMPTY); setErr(''); setOpen(true); }
  function openEdit(f: FeeStructure) {
    setEditing(f);
    setForm({
      programName: f.programName, degreeType: f.degreeType, session: f.session ?? '',
      admissionFee: f.admissionFee ?? '', tuitionPerCredit: f.tuitionPerCredit ?? '',
      semesterFee: f.semesterFee ?? '', registrationFee: f.registrationFee ?? '',
      examFee: f.examFee ?? '', labFee: f.labFee ?? '', otherFees: f.otherFees ?? '',
      totalEstimate: f.totalEstimate ?? '', scholarshipInfo: f.scholarshipInfo ?? '',
      waiverInfo: f.waiverInfo ?? '', paymentInstructions: f.paymentInstructions ?? '',
      paymentMethods: f.paymentMethods ?? '', feePolicy: f.feePolicy ?? '',
      notes: f.notes ?? '',
      effectiveDate: f.effectiveDate ? f.effectiveDate.slice(0, 10) : '',
      sortOrder: f.sortOrder, isPublished: f.isPublished,
    });
    setErr(''); setOpen(true);
  }

  async function save() {
    if (!form.programName.trim()) { setErr('Program name is required.'); return; }
    setSaving(true); setErr('');
    try {
      const payload: Record<string, unknown> = { ...form };
      if (!form.session)        delete payload.session;
      if (!form.effectiveDate)  delete payload.effectiveDate;
      // Remove empty optional string fields
      const optionals = ['admissionFee','tuitionPerCredit','semesterFee','registrationFee',
        'examFee','labFee','otherFees','totalEstimate','scholarshipInfo','waiverInfo',
        'paymentInstructions','paymentMethods','feePolicy','notes'];
      for (const key of optionals) {
        if (!payload[key]) delete payload[key];
      }
      if (editing) {
        await adminPatch(`/admission/fees/${editing.id}`, payload);
        toast.success('Fee structure updated!');
      } else {
        await adminPost('/admission/fees', payload);
        toast.success('Fee structure created!');
      }
      setOpen(false); load();
    } catch (e) {
      setErr(e instanceof Error ? e.message : 'Save failed');
    } finally { setSaving(false); }
  }

  async function del(item: FeeStructure) {
    const ok = await confirm({
      title: 'Delete fee structure?',
      description: `"${item.programName}" will be permanently removed.`,
      confirmLabel: 'Delete',
    });
    if (!ok) return;
    setDelId(item.id);
    try { await adminDelete(`/admission/fees/${item.id}`); toast.success('Deleted'); load(); }
    catch (e) { toast.error(e instanceof Error ? e.message : 'Delete failed'); }
    finally { setDelId(null); }
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <AdminPageTitle title="Tuition & Fees" />
      {ConfirmDialog}

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Tuition & Fees</h1>
          <p className="text-sm text-slate-500 mt-0.5">Fee structures for all programs</p>
        </div>
        <Button onClick={openNew} icon={
          <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} className="w-full h-full">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4"/>
          </svg>
        }>Add Fee Structure</Button>
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-2xl p-6 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-slate-900">{editing ? 'Edit' : 'Add'} Fee Structure</h3>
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
                  placeholder="B.Sc. in Computer Science and Engineering" className={iCls}/>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className={lCls}>Degree Type</label>
                  <select value={form.degreeType} onChange={e => F('degreeType', e.target.value)} className={iCls}>
                    {DEGREE_TYPES.map(d => <option key={d.value} value={d.value}>{d.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className={lCls}>Session</label>
                  <input value={form.session} onChange={e => F('session', e.target.value)} placeholder="2024-25" className={iCls}/>
                </div>
                <div>
                  <label className={lCls}>Effective Date</label>
                  <input type="date" value={form.effectiveDate} onChange={e => F('effectiveDate', e.target.value)} className={iCls}/>
                </div>
              </div>

              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200 pb-1">Fee Items</p>
              <div className="grid grid-cols-2 gap-3">
                {([
                  ['admissionFee',      'Admission Fee'],
                  ['tuitionPerCredit',  'Tuition / Credit Hour'],
                  ['semesterFee',       'Semester Fee'],
                  ['registrationFee',   'Registration Fee'],
                  ['examFee',           'Exam Fee'],
                  ['labFee',            'Lab Fee'],
                ] as [keyof typeof EMPTY, string][]).map(([key, label]) => (
                  <div key={key}>
                    <label className={lCls}>{label}</label>
                    <input value={form[key] as string} onChange={e => F(key, e.target.value)}
                      placeholder="e.g. BDT 5,000" className={iCls}/>
                  </div>
                ))}
              </div>
              <div>
                <label className={lCls}>Other Fees <span className="text-slate-400 font-normal">(JSON: [{`{label, amount}`}] or plain text)</span></label>
                <textarea rows={2} value={form.otherFees} onChange={e => F('otherFees', e.target.value)} className={`${iCls} resize-none font-mono text-xs`}/>
              </div>
              <div>
                <label className={lCls}>Total Estimate</label>
                <input value={form.totalEstimate} onChange={e => F('totalEstimate', e.target.value)}
                  placeholder="Approx. BDT X per semester" className={iCls}/>
              </div>

              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200 pb-1">Additional Info</p>
              {([
                ['scholarshipInfo',      'Scholarship Information', 2],
                ['waiverInfo',          'Fee Waiver Policy',       2],
                ['paymentMethods',      'Payment Methods',         2],
                ['paymentInstructions', 'Payment Instructions',    3],
                ['feePolicy',           'Fee Policy',              2],
                ['notes',               'Notes',                   2],
              ] as [keyof typeof EMPTY, string, number][]).map(([key, label, rows]) => (
                <div key={key}>
                  <label className={lCls}>{label}</label>
                  <textarea rows={rows} value={form[key] as string} onChange={e => F(key, e.target.value)} className={`${iCls} resize-none`}/>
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
          <EmptyState title="No fee structures yet" description="Add the first fee structure." action={<Button onClick={openNew}>Add Fee Structure</Button>}/>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500 font-semibold uppercase tracking-wider">
                <th className="text-left px-5 py-3">Program</th>
                <th className="text-center px-4 py-3">Type</th>
                <th className="text-center px-4 py-3 hidden sm:table-cell">Session</th>
                <th className="text-center px-4 py-3 hidden md:table-cell">Total Est.</th>
                <th className="text-center px-4 py-3">Status</th>
                <th className="text-right px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {list.map((f, i) => (
                <tr key={f.id} className={cn('border-b border-slate-100 last:border-0 hover:bg-slate-50', i%2 ? 'bg-white' : '')}>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-900">{f.programName}</p>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${DEGREE_BADGE[f.degreeType] ?? 'bg-slate-100 text-slate-600'}`}>
                      {f.degreeType.charAt(0).toUpperCase() + f.degreeType.slice(1)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center text-slate-500 text-xs hidden sm:table-cell">{f.session ?? '—'}</td>
                  <td className="px-4 py-3 text-center text-slate-600 text-xs hidden md:table-cell">{f.totalEstimate ?? '—'}</td>
                  <td className="px-4 py-3 text-center">
                    <Badge variant={f.isPublished ? 'success' : 'neutral'}>{f.isPublished ? 'Live' : 'Draft'}</Badge>
                  </td>
                  <td className="px-5 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Button size="sm" variant="secondary" onClick={() => openEdit(f)}>Edit</Button>
                      <Button size="sm" variant="danger" loading={delId === f.id} onClick={() => del(f)}>Delete</Button>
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
