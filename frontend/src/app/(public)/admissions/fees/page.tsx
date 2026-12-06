import type { Metadata } from 'next';
import SectionHero from '@/components/academics/SectionHero';

export const metadata: Metadata = { title: 'Tuition & Fees — GSTU CSE' };
export const dynamic = 'force-dynamic';

interface AttachmentItem { id: string; title: string; fileUrl: string; fileType: string }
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
  attachments: AttachmentItem[];
}

async function fetchFees(): Promise<FeeStructure[]> {
  try {
    const api = process.env.BACKEND_URL ?? process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000/api';
    const r = await fetch(`${api}/admission/fees`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) return [];
    const d = (await r.json()) as { data?: FeeStructure[] } | FeeStructure[];
    return Array.isArray(d) ? d : (d.data ?? []);
  } catch {
    return [];
  }
}

const DEGREE_LABEL: Record<string, string> = {
  undergraduate: 'Undergraduate',
  masters: 'Masters',
  phd: 'PhD',
};

const DEGREE_COLOR: Record<string, string> = {
  undergraduate: 'bg-blue-50 border-blue-100',
  masters: 'bg-violet-50 border-violet-100',
  phd: 'bg-emerald-50 border-emerald-100',
};

function FeeRow({ label, value }: { label: string; value?: string }) {
  if (!value) return null;
  return (
    <div className="flex justify-between py-2.5 border-b border-slate-100 last:border-0 text-sm">
      <span className="text-slate-500">{label}</span>
      <span className="font-semibold text-slate-800 text-right max-w-xs">{value}</span>
    </div>
  );
}

export default async function TuitionFeesPage() {
  const fees = await fetchFees();

  const groups = fees.reduce<Record<string, FeeStructure[]>>((acc, fee) => {
    const key = fee.degreeType ?? 'other';
    if (!acc[key]) acc[key] = [];
    acc[key].push(fee);
    return acc;
  }, {});

  const degreeOrder = ['undergraduate', 'masters', 'phd'];
  const orderedKeys = [
    ...degreeOrder.filter(k => groups[k]),
    ...Object.keys(groups).filter(k => !degreeOrder.includes(k)),
  ];

  return (
    <>
      <SectionHero
        tag="Admissions"
        title="Tuition & Fees"
        description="Current tuition, fees, and payment information for all programs."
        icon="💰"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Admissions', href: '/admissions' },
          { label: 'Tuition & Fees' },
        ]}
      />

      <div className="bg-white section-py">
        <div className="container-custom max-w-5xl">
          {fees.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">💰</span>
              </div>
              <h2 className="text-xl font-semibold text-slate-700 mb-2">
                Tuition and fee information is not available yet
              </h2>
              <p className="text-slate-500 text-sm">
                Fee structures will appear here once published by the administration.
              </p>
            </div>
          ) : (
            <div className="space-y-12">
              {orderedKeys.map(degreeType => (
                <section key={degreeType}>
                  <h2 className="text-2xl font-bold text-slate-900 mb-6 pb-2 border-b-2 border-green-200">
                    {DEGREE_LABEL[degreeType] ?? degreeType.charAt(0).toUpperCase() + degreeType.slice(1)} Programs
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {groups[degreeType].map(fee => (
                      <div
                        key={fee.id}
                        className={`border rounded-2xl overflow-hidden ${DEGREE_COLOR[degreeType] ?? 'bg-white border-slate-200'}`}
                      >
                        <div className="px-5 py-4 border-b border-slate-200 bg-white/70">
                          <h3 className="font-bold text-slate-900">{fee.programName}</h3>
                          <div className="flex gap-3 mt-1 text-xs text-slate-500">
                            {fee.session && <span>Session: {fee.session}</span>}
                            {fee.effectiveDate && (
                              <span>
                                Effective:{' '}
                                {new Date(fee.effectiveDate).toLocaleDateString('en-BD', {
                                  year: 'numeric', month: 'long',
                                })}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="px-5 py-4 bg-white">
                          <FeeRow label="Admission Fee" value={fee.admissionFee} />
                          <FeeRow label="Tuition / Credit" value={fee.tuitionPerCredit} />
                          <FeeRow label="Semester Fee" value={fee.semesterFee} />
                          <FeeRow label="Registration Fee" value={fee.registrationFee} />
                          <FeeRow label="Exam Fee" value={fee.examFee} />
                          <FeeRow label="Lab Fee" value={fee.labFee} />
                          {fee.otherFees && (() => {
                            try {
                              const items = JSON.parse(fee.otherFees) as Array<{ label: string; amount: string }>;
                              return items.map((item, i) => (
                                <FeeRow key={i} label={item.label} value={item.amount} />
                              ));
                            } catch {
                              return <FeeRow label="Other Fees" value={fee.otherFees} />;
                            }
                          })()}
                          {fee.totalEstimate && (
                            <div className="flex justify-between pt-3 mt-2 border-t-2 border-slate-200 text-sm font-bold">
                              <span className="text-slate-800">Total Estimate</span>
                              <span className="text-green-700">{fee.totalEstimate}</span>
                            </div>
                          )}
                        </div>

                        {(fee.scholarshipInfo || fee.waiverInfo || fee.paymentInstructions ||
                          fee.paymentMethods || fee.feePolicy || fee.notes ||
                          fee.attachments.length > 0) && (
                          <div className="px-5 pb-5 space-y-3 bg-white/60 border-t border-slate-100">
                            {fee.scholarshipInfo && (
                              <div className="pt-3">
                                <p className="text-xs font-bold text-slate-600 mb-1">Scholarship</p>
                                <p className="text-xs text-slate-500 leading-relaxed">{fee.scholarshipInfo}</p>
                              </div>
                            )}
                            {fee.waiverInfo && (
                              <div>
                                <p className="text-xs font-bold text-slate-600 mb-1">Fee Waiver</p>
                                <p className="text-xs text-slate-500 leading-relaxed">{fee.waiverInfo}</p>
                              </div>
                            )}
                            {fee.paymentMethods && (
                              <div>
                                <p className="text-xs font-bold text-slate-600 mb-1">Payment Methods</p>
                                <p className="text-xs text-slate-500 leading-relaxed">{fee.paymentMethods}</p>
                              </div>
                            )}
                            {fee.paymentInstructions && (
                              <div>
                                <p className="text-xs font-bold text-slate-600 mb-1">Payment Instructions</p>
                                <p className="text-xs text-slate-500 leading-relaxed whitespace-pre-line">{fee.paymentInstructions}</p>
                              </div>
                            )}
                            {fee.feePolicy && (
                              <div>
                                <p className="text-xs font-bold text-slate-600 mb-1">Fee Policy</p>
                                <p className="text-xs text-slate-500 leading-relaxed">{fee.feePolicy}</p>
                              </div>
                            )}
                            {fee.notes && (
                              <div className="bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
                                <p className="text-xs font-bold text-amber-700 mb-0.5">Note</p>
                                <p className="text-xs text-amber-600 leading-relaxed">{fee.notes}</p>
                              </div>
                            )}
                            {fee.attachments.length > 0 && (
                              <div className="flex flex-wrap gap-2 pt-1">
                                {fee.attachments.map(att => (
                                  <a
                                    key={att.id}
                                    href={att.fileUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg text-xs font-semibold hover:bg-blue-100 transition"
                                  >
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                                    </svg>
                                    {att.title}
                                  </a>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
