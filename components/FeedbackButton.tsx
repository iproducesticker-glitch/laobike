'use client';
import { useEffect, useRef, useState, useTransition } from 'react';
import { usePathname } from 'next/navigation';
import { sendFeedback } from '@/app/actions/feedback';

type Labels = { open: string; title: string; sub: string; placeholder: string; contact: string; send: string; sending: string; thanks: string; error: string; tooMany: string; close: string };

export function FeedbackButton({ labels: l }: { labels: Labels }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [contact, setContact] = useState('');
  const [status, setStatus] = useState<'' | 'sent' | 'error' | 'limit'>('');
  const [pending, start] = useTransition();
  const box = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!open) return;
    box.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (path.startsWith('/admin')) return null;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!message.trim()) return;
    start(async () => {
      const r = await sendFeedback({ message, contact, page: path });
      if ('ok' in r) { setStatus('sent'); setMessage(''); setContact(''); }
      else setStatus(r.error === 'limit' ? 'limit' : 'error');
    });
  }

  return (
    <>
      <button type="button" className="fb-fab" aria-label={l.open} onClick={() => { setOpen(true); setStatus(''); }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" /><path d="M8.5 11h7M8.5 14.5h4" />
        </svg>
      </button>
      {open && (
        <div className="fb-backdrop" onClick={() => setOpen(false)}>
          <div className="fb-sheet" role="dialog" aria-modal="true" aria-labelledby="fb-title" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
              <h2 id="fb-title" style={{ margin: 0, fontSize: 19 }}>{l.title}</h2>
              <button type="button" className="fb-x" aria-label={l.close} onClick={() => setOpen(false)}>×</button>
            </div>
            {status === 'sent' ? (
              <p className="fb-thanks" role="status">✓ {l.thanks}</p>
            ) : (
              <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--muted)' }}>{l.sub}</p>
                <textarea ref={box} className="f" rows={4} maxLength={2000} required value={message} onChange={(e) => setMessage(e.target.value)} placeholder={l.placeholder} style={{ resize: 'vertical' }} />
                <input className="f" maxLength={120} value={contact} onChange={(e) => setContact(e.target.value)} placeholder={l.contact} />
                {status === 'error' && <div className="alert" role="alert">{l.error}</div>}
                {status === 'limit' && <div className="alert" role="alert">{l.tooMany}</div>}
                <button type="submit" className="btn btn-primary" disabled={pending || !message.trim()} style={{ minHeight: 48 }}>{pending ? l.sending : l.send}</button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
