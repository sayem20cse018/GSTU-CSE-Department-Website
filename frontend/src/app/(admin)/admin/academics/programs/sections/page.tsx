'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { AdminPageTitle } from '@/context/AdminPageContext';
import Button from '@/components/admin/ui/Button';
import Badge from '@/components/admin/ui/Badge';
import PageHeader from '@/components/admin/ui/PageHeader';
import { useToast } from '@/components/admin/ui/Toast';
import { useConfirm } from '@/components/admin/ui/ConfirmDialog';
import { adminGet, adminPost, adminPatch, adminDelete } from '@/lib/api/admin-fetch';
import ImageUpload from '@/components/admin/ui/ImageUpload';

const SECTION_KEYS = [
  { key: 'overview',              label: 'Program Overview',                   order: 1 },
  { key: 'mission_vision',        label: 'Mission & Vision',                   order: 2 },
  { key: 'peo',                   label: 'Program Educational Objectives (PEO)', order: 3 },
  { key: 'plo',                   label: 'Program Learning Outcomes (PLO)',    order: 4 },
  { key: 'peo_mapping',           label: 'PEO–Mission Mapping',                order: 5 },
  { key: 'curriculum_structure',  label: 'Curriculum Structure',               order: 6 },
  { key: 'courses',               label: 'List of Courses',                    order: 7 },
  { key: 'prerequisites',         label: 'Course Prerequisites',               order: 8 },
  { key: 'syllabus',              label: 'Course Syllabus',                     order: 9 },
  { key: 'regulations',           label: 'Academic Regulations',               order: 10 },
];

const DEGREES = ['BSc', 'MSc', 'MPhil', 'PhD'];

interface Program { id: string; name: string; degree: string }
interface Section {
  id: string; sectionKey: string; title: string; content: string;
  sortOrder: number; isPublished: boolean;
  attachments: { id: string; title: string; fileUrl: string; fileType: string }[];
}

const iCls = 'w-full border border-slate-300 rounded-lg px-3 py-2.5 text-sm text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500';
const lCls = 'block text-xs font-semibold text-slate-700 mb-1.5';

export default function ProgramSectionsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const toast = useToast();
  const { confirm, ConfirmDialog } = useConfirm();

  const [programs, setPrograms] = useState<Program[]>([]);
  const [selectedProgramId, setSelectedProgramId] = useState<string>('');
  const [sections, setSections] = useState<Section[]>([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [editingSection, setEditingSection] = useState<Section | null>(null);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState('');
  const [uploadUrl, setUploadUrl] = useState('');
  const [uploadTitle, setUploadTitle] = useState('');
  const [form, setForm] = useState({
    sectionKey: 'overview', title: '', content: '', sortOrder: 0, isPublished: false,
  });

  // Load all programs
  useEffect(() => {
    adminGet<Program[]>('/academics/programs?admin=true')
      .then(d => { setPrograms(Array.isArray(d) ? d : []); })
      .catch(() => {});
  }, []);

  // Set selected program from URL or first available
  useEffect(() => {
    const pid = searchParams.get('programId');
    if (pid) { setSelectedProgramId(pid); return; }
    if (programs.length > 0 && !selectedProgramId) {
      setSelectedProgramId(programs[0].id);
    }
  }, [programs, searchParams, selectedProgramId]);

  const loadSections = useCallback(async () => {
    if (!selectedProgramId) return;
    setLoading(true);
    try {
      const d = await adminGet<Section[]>(`/academics/programs/${selectedProgramId}/sections?admin=true`);
      setSections(Array.isArray(d) ? d : []);
    } catch { setSections([]); }
    finally { setLoading(false); }
  }, [selectedProgramId]);

  useEffect(() => { loadSections(); }, [loadSections]);

  function openNew(sectionKey: string) {
    const meta = SECTION_KEYS.find(s => s.key === sectionKey);
    setEditingSection(null);
    setForm({ sectionKey, title: meta?.label ?? sectionKey, content: '', sortOrder: meta?.order ?? 0, isPublished: false });
    setUploadUrl(''); setUploadTitle(''); setErr('');
    setOpen(true);
  }

  function openEdit(s: Section) {
    setEditingSection(s);
    setForm({ sectionKey: s.sectionKey, title: s.title, content: s.content, sortOrder: s.sortOrder, isPublished: s.isPublished });
    setUploadUrl(''); setUploadTitle(''); setErr('');
    setOpen(true);
  }

  async function save() {
    if (!form.title.trim()) { setErr('Title is required'); return; }
    setSaving(true); setErr('');
    try {
      await adminPost(`/academics/programs/${selectedProgramId}/sections`, form);
      toast.success(editingSection ? 'Section updated!' : 'Section saved!');
      setOpen(false);
      loadSections();
    } catch (e) {
      const m = e instanceof Error ? e.message : 'Save failed';
      setErr(m); toast.error(m);
    } finally { setSaving(false); }
  }

  async function deleteSection(s: Section) {
    const ok = await confirm({ title: `Delete "${s.title}"?`, confirmLabel: 'Delete' });
    if (!ok) return;
    try {
      await adminDelete(`/academics/programs/${selectedProgramId}/sections/${s.id}`);
      toast.success('Deleted'); loadSections();
    } catch (e) { toast.error(e instanceof Error ? e.message : 'Delete failed'); }
  }

  async function togglePublish(s: Section) {
    try {
      await adminPost(`/academics/programs/${selectedProgramId}/sections`, {
        sectionKey: s.sectionKey, title: s.title, content: s.content,
        sortOrder: s.sortOrder, isPublished: !s.isPublished,
      });
      toast.success(s.isPublished ? 'Unpublished' : 'Published');
      loadSections();
    } catch (e) { toast.error(e instanceof Error ? e.message : 'Failed'); }
  }

  async function addDocument(sectionId: string) {
    if (!uploadUrl.trim()) { toast.error('Please provide a file URL'); return; }
    try {
      await adminPost(`/academics/programs/${selectedProgramId}/sections/${sectionId}/documents`, {
        title: uploadTitle || 'Document', fileUrl: uploadUrl,
        fileType: uploadUrl.toLowerCase().endsWith('.pdf') ? 'pdf' : 'file',
      });
      toast.success('Document added'); setUploadUrl(''); setUploadTitle('');
      loadSections();
    } catch (e) { toast.error(e instanceof Error ? e.message : 'Failed'); }
  }

  async function removeDocument(sectionId: string, docId: string) {
    const ok = await confirm({ title: 'Remove this document?', confirmLabel: 'Remove' });
    if (!ok) return;
    try {
      await adminDelete(`/academics/programs/${selectedProgramId}/sections/${sectionId}/documents/${docId}`);
      toast.success('Removed'); loadSections();
    } catch (e) { toast.error(e instanceof Error ? e.message : 'Failed'); }
  }

  const selectedProgram = programs.find(p => p.id === selectedProgramId);
  const publishedCount = sections.filter(s => s.isPublished).length;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <AdminPageTitle title="Academic Content Sections" />
      {ConfirmDialog}

      <PageHeader
        title="Academic Content Sections"
        description="Manage the 10 content sections for each academic program. Only published sections appear publicly."
        action={
          <Button
            variant="secondary"
            onClick={() => router.push('/admin/academics/programs')}
            icon={
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2} className="w-full h-full">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
              </svg>
            }
          >
            Back to Programs
          </Button>
        }
      />

      {/* Program selector */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 mb-6">
        <label className={lCls}>Select Program</label>
        <div className="flex flex-wrap gap-2">
          {programs.length === 0 && (
            <p className="text-sm text-slate-400">No programs found. Create a program first.</p>
          )}
          {programs.map(p => (
            <button
              key={p.id}
              onClick={() => { setSelectedProgramId(p.id); router.push(`/admin/academics/programs/sections?programId=${p.id}`); }}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition ${
                selectedProgramId === p.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {p.degree} — {p.name}
            </button>
          ))}
        </div>
      </div>

      {!selectedProgramId ? null : (
        <>
          {/* Stats bar */}
          <div className="flex items-center gap-4 mb-5 text-sm text-slate-500">
            <span>Program: <strong className="text-slate-900">{selectedProgram?.name}</strong></span>
            <span className="text-slate-300">|</span>
            <span>{publishedCount}/{SECTION_KEYS.length} sections published</span>
          </div>

          {/* Section grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {SECTION_KEYS.map(sk => {
              const existing = sections.find(s => s.sectionKey === sk.key);
              return (
                <div key={sk.key}
                  className={`bg-white border rounded-2xl p-5 ${existing?.isPublished ? 'border-blue-200' : 'border-slate-200'}`}>
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{sk.label}</p>
                      <p className="text-[10px] text-slate-400 font-mono mt-0.5">{sk.key}</p>
                    </div>
                    <Badge variant={existing?.isPublished ? 'success' : existing ? 'warning' : 'neutral'}>
                      {existing?.isPublished ? 'Published' : existing ? 'Draft' : 'Empty'}
                    </Badge>
                  </div>

                  {existing && (
                    <p className="text-xs text-slate-500 line-clamp-2 mb-3 leading-relaxed">
                      {existing.content ? existing.content.slice(0, 120) + '…' : 'No content yet'}
                    </p>
                  )}

                  {existing && existing.attachments.length > 0 && (
                    <div className="flex flex-wrap gap-1 mb-3">
                      {existing.attachments.map(a => (
                        <span key={a.id} className="text-[10px] bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">
                          📎 {a.title}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-2 flex-wrap">
                    <Button size="sm" onClick={() => openNew(sk.key)}>
                      {existing ? 'Edit' : 'Add Content'}
                    </Button>
                    {existing && (
                      <>
                        <Button size="sm" variant="secondary" onClick={() => togglePublish(existing)}>
                          {existing.isPublished ? 'Unpublish' : 'Publish'}
                        </Button>
                        <Button size="sm" variant="danger" onClick={() => deleteSection(existing)}>
                          Delete
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-start justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl my-8 p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-slate-900">
                {SECTION_KEYS.find(s => s.key === form.sectionKey)?.label ?? form.sectionKey}
              </h3>
              <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-slate-600 p-1 rounded">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>

            {err && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm mb-4">{err}</div>
            )}

            <div className="space-y-4">
              <div>
                <label className={lCls}>Section Title</label>
                <input value={form.title} onChange={e => setForm(p => ({ ...p, title: e.target.value }))} className={iCls}/>
              </div>
              <div>
                <label className={lCls}>Content</label>
                <textarea rows={8} value={form.content}
                  onChange={e => setForm(p => ({ ...p, content: e.target.value }))}
                  placeholder="Enter section content. Use blank lines to separate paragraphs."
                  className={`${iCls} resize-y font-mono text-xs`}/>
                <p className="text-[11px] text-slate-400 mt-1">Plain text or Markdown. Blank lines become paragraphs.</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className={lCls}>Display Order</label>
                  <input type="number" value={form.sortOrder}
                    onChange={e => setForm(p => ({ ...p, sortOrder: +e.target.value }))}
                    className={iCls}/>
                </div>
                <div className="flex items-end">
                  <label className="flex items-center gap-2 cursor-pointer pb-1">
                    <input type="checkbox" checked={form.isPublished}
                      onChange={e => setForm(p => ({ ...p, isPublished: e.target.checked }))}
                      className="accent-blue-600 w-4 h-4"/>
                    <span className="text-sm font-medium text-slate-700">Publish immediately</span>
                  </label>
                </div>
              </div>

              {/* Existing attachments */}
              {editingSection && editingSection.attachments.length > 0 && (
                <div>
                  <label className={lCls}>Attached Documents</label>
                  <div className="space-y-2">
                    {editingSection.attachments.map(a => (
                      <div key={a.id} className="flex items-center justify-between bg-slate-50 rounded-lg px-3 py-2">
                        <span className="text-sm text-slate-700">📎 {a.title}</span>
                        <Button size="sm" variant="danger"
                          onClick={() => removeDocument(editingSection.id, a.id)}>
                          Remove
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Add document */}
              {editingSection && (
                <div className="border border-dashed border-slate-300 rounded-xl p-4">
                  <p className="text-xs font-semibold text-slate-600 mb-3">Add Document / PDF</p>
                  <div className="space-y-2">
                    <input value={uploadTitle} onChange={e => setUploadTitle(e.target.value)}
                      placeholder="Document title" className={iCls}/>
                    <div className="text-xs text-slate-500 mb-1">Upload via Cloudinary:</div>
                    <ImageUpload
                      label="Document File"
                      value={uploadUrl}
                      onChange={v => setUploadUrl(v === '__CLEAR__' ? '' : v)}
                      hint="PDF, DOC, DOCX, JPG, PNG supported"
                    />
                    {uploadUrl && (
                      <Button size="sm" onClick={() => addDocument(editingSection.id)}>
                        Attach Document
                      </Button>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-3 mt-6">
              <Button onClick={save} loading={saving} className="flex-1">
                {editingSection ? 'Update Section' : 'Save Section'}
              </Button>
              <Button variant="secondary" onClick={() => setOpen(false)} className="flex-1">Cancel</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
