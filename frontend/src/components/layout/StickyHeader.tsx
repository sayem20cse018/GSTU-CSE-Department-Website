'use client';

import { useEffect, useState, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  /** Height when expanded (default) */
  expandedHeight?: number;
  /** Height when shrunk after scroll */
  shrunkHeight?: number;
}

/**
 * Wraps SiteHeader + Navbar in a sticky container.
 * On scroll the wrapper height shrinks, creating an AIUB-style effect.
 * Background, logo, font sizes etc. stay the same — only height changes.
 */
export default function StickyHeader({ children, expandedHeight = 88, shrunkHeight = 56 }: Props) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className="sticky-site-header"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 9999,
        transition: 'transform 0.3s ease',
      }}
      data-scrolled={scrolled ? 'true' : 'false'}
    >
      {/* Inner header — scales vertically on scroll */}
      <div
        style={{
          overflow: 'hidden',
          transition: 'max-height 0.3s ease, box-shadow 0.3s ease',
          maxHeight: scrolled ? `${shrunkHeight}px` : `${expandedHeight}px`,
          boxShadow: scrolled ? '0 2px 16px rgba(0,0,0,0.12)' : 'none',
        }}
      >
        {children}
      </div>
    </div>
  );
}
