'use client';
import { useState } from 'react';

interface Props { email: string; }

export default function ContactForm({ email }: Props) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', category: 'general' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const iCls = 'w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition bg-white text-slate-900 placeholder-slate-400';

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus('sending');
    try {
      // Use mailto as fallback — works without backend email config
      // Also send to our API if available
      const api = process.env.NEXT_PUBLIC_API_URL;
      let sent = false;
      if (api) {
        try {
          const r = await fetch(`${api}/contact`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
          });
          if (r.ok) sent = true;
        } catch { /* fallback to mailto */ }
      }
      if (!sent) {
        // Fallback: open mailto
        const body = `Name: ${form.name}\nEmail: ${form.email}\nCategory: ${form.category}\n\n${form.message}`;
        window.location.href = `mailto:${email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
      }
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '', category: 'general' });
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
        <div className="text-5xl mb-4">✅</div>
        <h3 className="text-lg font-bold text-green-800 mb-2">Message Sent!</h3>
        <p className="text-sm text-green-700">
          Thank you for reaching out. We will get back to you at <strong>{form.email || 'your email'}</strong> within 1–2 working days.
        </p>
        <button onClick={() => setStatus('idle')}
          className="mt-5 text-sm font-semibold text-green-700 hover:text-green-900 underline">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {status === 'error' && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
          Something went wrong. Please try again or email us directly.
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
          <input required value={form.name} onChange={e => setForm(p => ({...p, name: e.target.value}))}
            placeholder="Your full name" className={iCls}/>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Email Address *</label>
          <input required type="email" value={form.email} onChange={e => setForm(p => ({...p, email: e.target.value}))}
            placeholder="your@email.com" className={iCls}/>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
        <select value={form.category} onChange={e => setForm(p => ({...p, category: e.target.value}))} className={iCls}>
          <option value="general">General Enquiry</option>
          <option value="admission">Admission</option>
          <option value="academic">Academic</option>
          <option value="research">Research</option>
          <option value="alumni">Alumni</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Subject *</label>
        <input required value={form.subject} onChange={e => setForm(p => ({...p, subject: e.target.value}))}
          placeholder="What is your enquiry about?" className={iCls}/>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Message *</label>
        <textarea required rows={5} value={form.message} onChange={e => setForm(p => ({...p, message: e.target.value}))}
          placeholder="Write your message here…"
          className={`${iCls} resize-none`}/>
      </div>

      <button type="submit" disabled={status === 'sending'}
        className="w-full py-3 text-sm font-bold text-white rounded-xl transition disabled:opacity-70"
        style={{ background: 'linear-gradient(135deg,#166534,#15803d)' }}>
        {status === 'sending' ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
            </svg>
            Sending…
          </span>
        ) : 'Send Message →'}
      </button>

      <p className="text-xs text-slate-400 text-center">
        Or email us directly at{' '}
        <a href={`mailto:${email}`} className="text-green-700 hover:underline">{email}</a>
      </p>
    </form>
  );
}
