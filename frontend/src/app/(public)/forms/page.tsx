import type { Metadata } from 'next';
import SectionHero from '@/components/academics/SectionHero';

export const metadata: Metadata = {
  title: 'Forms & Downloads — GSTU CSE',
  description: 'Download official department forms and documents.',
};
export const dynamic = 'force-dynamic';

interface ResourceFile {
  fileName: string;
  fileUrl: string;
  fileType: string;
}
interface Resource {
  id: string;
  title: string;
  type: string;
  description?: string;
  targetDegree?: string;
  academicYear?: string;
  isPublished: boolean;
  files: ResourceFile[];
}

async function fetchForms(): Promise<Resource[]> {
  try {
    const api = process.env.BACKEND_URL ?? process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api';
    const r = await fetch(`${api}/academics/resources?isPublished=true&limit=100`, {
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return [];
    const d = await r.json() as { data?: Resource[] } | Resource[];
    const list = Array.isArray(d) ? d : ((d as { data?: Resource[] }).data ?? []);
    return list.filter((x: Resource) => x.isPublished);
  } catch { return []; }
}

export default async function FormsPage() {
  const forms = await fetchForms();

  return (
    <>
      <SectionHero
        tag="Resources"
        title="Forms & Downloads"
        description="Download official department forms. Fill out and submit as directed."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Forms' }]}
      />

      <div className="bg-white section-py">
        <div className="container-custom max-w-3xl">

          {forms.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                </svg>
              </div>
              <p className="text-slate-600 font-semibold text-base">No forms available yet.</p>
              <p className="text-sm text-slate-400 mt-1">Forms will appear here once published by the administration.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {forms.map(form => (
                <div key={form.id}
                  className="border border-slate-200 rounded-xl px-5 py-4 hover:border-green-300 hover:shadow-sm transition">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-slate-900 text-sm">{form.title}</p>
                      {form.description && (
                        <p className="text-xs text-slate-500 mt-0.5">{form.description}</p>
                      )}
                      {(form.targetDegree && form.targetDegree !== 'all') && (
                        <span className="inline-block mt-1.5 text-[10px] font-bold px-2 py-0.5 rounded-full bg-green-50 text-green-700">
                          {form.targetDegree}
                        </span>
                      )}
                    </div>

                    {/* Download buttons — one per file */}
                    <div className="flex flex-col gap-1.5 shrink-0">
                      {form.files.length > 0 ? (
                        form.files.map((file, fi) => (
                          <a key={fi}
                            href={file.fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            download
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-green-700 hover:bg-green-800 px-3 py-1.5 rounded-lg transition"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414A1 1 0 0119 9.414V19a2 2 0 01-2 2z"/>
                            </svg>
                            {form.files.length > 1 ? file.fileName : 'Download'}
                          </a>
                        ))
                      ) : (
                        <span className="text-xs text-slate-400">No file attached</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
