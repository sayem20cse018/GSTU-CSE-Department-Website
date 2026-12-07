// No caching for public layout — always serve fresh content
export const dynamic = 'force-dynamic';
export const revalidate = 0;
export const maxDuration = 25;

import SiteHeader    from '@/components/layout/SiteHeader';
import Navbar        from '@/components/layout/Navbar';
import Footer        from '@/components/layout/Footer';
import ScrollToTop   from '@/components/ui/ScrollToTop';
import StickyHeader  from '@/components/layout/StickyHeader';

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="dark-invert">
      {/*
        StickyHeader: on scroll the site header shrinks (AIUB style).
        expandedHeight = SiteHeader desktop height (88px)
        shrunkHeight   = collapsed to 0 so only Navbar is visible (52px)
        Navbar itself is sticky via its own position:sticky inside the wrapper.
      */}
      <StickyHeader expandedHeight={88} shrunkHeight={0}>
        <SiteHeader />
      </StickyHeader>
      <Navbar />
      <main className="flex flex-col flex-1 min-h-0">{children}</main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}
