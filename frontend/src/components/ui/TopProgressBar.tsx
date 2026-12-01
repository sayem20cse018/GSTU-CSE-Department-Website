'use client';
import { useEffect, useState, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

/**
 * Slim green progress bar at the top of the page that animates on route changes.
 * Uses pathname + searchParams changes as the trigger.
 */
export default function TopProgressBar() {
  const pathname     = usePathname();
  const searchParams = useSearchParams();
  const [progress, setProgress] = useState(0);
  const [visible,  setVisible]  = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    // Start animation
    setVisible(true);
    setProgress(10);

    // Quickly animate to 85% then wait
    let p = 10;
    timer.current = setInterval(() => {
      p += Math.random() * 15;
      if (p >= 85) { p = 85; if (timer.current) clearInterval(timer.current); }
      setProgress(p);
    }, 100);

    // Complete after a short delay
    const complete = setTimeout(() => {
      if (timer.current) clearInterval(timer.current);
      setProgress(100);
      setTimeout(() => { setVisible(false); setProgress(0); }, 300);
    }, 400);

    return () => {
      if (timer.current) clearInterval(timer.current);
      clearTimeout(complete);
    };
  }, [pathname, searchParams]);

  if (!visible && progress === 0) return null;

  return (
    <div
      role="progressbar"
      aria-label="Page loading"
      aria-valuenow={Math.round(progress)}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 99999,
        height: '3px',
        width: `${progress}%`,
        background: 'linear-gradient(90deg, #16a34a, #4ade80, #22d3ee)',
        transition: progress === 100 ? 'width 0.1s ease, opacity 0.3s ease' : 'width 0.15s ease',
        opacity: visible ? 1 : 0,
        boxShadow: '0 0 8px rgba(74,222,128,0.6)',
      }}
    />
  );
}
