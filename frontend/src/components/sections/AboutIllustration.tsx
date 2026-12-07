'use client';

import { useEffect, useRef } from 'react';

/**
 * About section right-side illustration:
 * — 4 laptops in 2×2 grid
 * — Each laptop has a live animated code terminal
 * — Green glow shadow
 */

const CODE_SNIPPETS = [
  ['const ai = new Neural()', 'ai.train(dataset)', '→ acc: 97.3%', 'model.save("cse")'],
  ['def sort(arr):', '  if len(arr)<=1:', '    return arr', '  pivot=arr[0]'],
  ['SELECT name, gpa', 'FROM students', 'WHERE dept="CSE"', 'ORDER BY gpa DESC'],
  ['<CSE />', 'props.teach()', 'useState(research)', 'export default GSTU'],
];

function Laptop({ snippets, delay }: { snippets: string[]; delay: number }) {
  const lineRef = useRef<HTMLDivElement[]>([]);

  return (
    <div className="about-laptop-wrap" style={{ animationDelay: `${delay}s` }}>
      {/* Green glow behind laptop */}
      <div className="about-laptop-glow"/>
      {/* Laptop shell */}
      <div className="about-laptop">
        {/* Screen */}
        <div className="about-laptop-screen">
          {/* Title bar */}
          <div className="about-screen-bar">
            <span className="about-dot r"/>
            <span className="about-dot y"/>
            <span className="about-dot g"/>
            <span className="about-screen-title">terminal</span>
          </div>
          {/* Code area */}
          <div className="about-code-area">
            <span className="about-prompt">$ </span>
            {snippets.map((line, i) => (
              <div
                key={i}
                className="about-code-line"
                ref={el => { if (el) lineRef.current[i] = el; }}
                style={{ animationDelay: `${delay + i * 0.6}s` }}
              >
                {i > 0 && <span className="about-code-num">{i}</span>}
                <span className="about-code-text">{line}</span>
              </div>
            ))}
            <span className="about-cursor">█</span>
          </div>
        </div>
        {/* Keyboard */}
        <div className="about-laptop-base">
          <div className="about-laptop-keyboard"/>
        </div>
      </div>
    </div>
  );
}

export default function AboutIllustration() {
  return (
    <div className="about-illus-wrap" aria-hidden="true">
      {/* Big ambient green glow */}
      <div className="about-illus-glow"/>
      <div className="about-illus-glow2"/>

      {/* 2×2 laptop grid */}
      <div className="about-laptops-grid">
        {CODE_SNIPPETS.map((snip, i) => (
          <Laptop key={i} snippets={snip} delay={i * 0.4}/>
        ))}
      </div>

      {/* Floating code tags */}
      <span className="about-float-tag about-tag-1">&lt;/&gt;</span>
      <span className="about-float-tag about-tag-2">01</span>
      <span className="about-float-tag about-tag-3">{'{ }'}</span>
      <span className="about-float-tag about-tag-4">10</span>
      <span className="about-float-tag about-tag-5">const</span>
      <span className="about-float-tag about-tag-6">00</span>

      {/* Grid dots bg */}
      <svg className="about-illus-dots" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="about-illus-dots" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#22c55e" opacity="0.18"/>
          </pattern>
        </defs>
        <rect width="400" height="400" fill="url(#about-illus-dots)"/>
      </svg>
    </div>
  );
}
