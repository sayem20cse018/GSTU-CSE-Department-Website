import type { Metadata } from 'next';
import SectionHero from '@/components/academics/SectionHero';
import { SITE } from '@/constants';
import { fetchSettings } from '@/lib/api/settings';

export const metadata: Metadata = { title: 'History — GSTU CSE' };
export const dynamic = 'force-dynamic';

export default async function HistoryPage() {
  const settings = await fetchSettings().catch(() => null);
  const historyText: string = (settings as unknown as Record<string, string> | null)?.aboutHistory ?? '';

  return (
    <>
      <SectionHero
        tag="About"
        title="Our History"
        description={`The journey of the Department of CSE at ${SITE.university}`}
        icon="📜"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'About', href: '/about' }, { label: 'History' }]}
      />
      <div className="bg-white section-py">
        <div className="container-custom max-w-4xl">
          {historyText.trim() ? (
            <div className="text-slate-600 leading-relaxed text-base" style={{ textAlign: 'justify' }}>
              {historyText.split('\n\n').map((para, i) => (
                <p key={i} className="mb-4 last:mb-0">{para}</p>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📜</span>
              </div>
              <p className="text-slate-500 font-medium">History has not been published yet.</p>
              <p className="text-sm text-slate-400 mt-1">
                The admin can publish history from the About Management section.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
