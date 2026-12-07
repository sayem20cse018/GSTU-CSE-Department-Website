import type { Metadata } from 'next';
import SectionHero from '@/components/academics/SectionHero';
import AcademicProgramPage from '@/components/academics/AcademicProgramPage';

export const metadata: Metadata = { title: 'BSc in CSE — GSTU CSE Academics' };
export const dynamic = 'force-dynamic';

export default async function BScPage() {
  return (
    <>
      <SectionHero
        tag="Undergraduate"
        title="Bachelor of Science in CSE"
        description="4-Year Undergraduate Program in Computer Science and Engineering"
        icon="🎓"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Academics', href: '/academics' },
          { label: 'BSc in CSE' },
        ]}
      />
      <AcademicProgramPage degree="BSc" />
    </>
  );
}
