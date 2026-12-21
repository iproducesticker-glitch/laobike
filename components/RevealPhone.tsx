'use client';
import { useState } from 'react';
import { ChatIcon, ClockIcon, EyeIcon } from './Icons';

interface Labels { reveal: string; openWa: string; revealed: string; times: string; error: string; tooMany: string }

export function RevealPhone({ id, masked, reveals, labels }: { id: string; masked: string; reveals: number; labels: Labels }) {
  const [state, setState] = useState<{ phone: string; wa: string } | null>(null);
  const [count, setCount] = useState(reveals);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  async function reveal() {
    setBusy(true);
    setErr('');
    try {
      const r = await fetch(`/api/listings/${id}/reveal`, { method: 'POST' });
      if (r.status === 429) { setErr(labels.tooMany); return; }
      if (!r.ok) throw new Error(String(r.status));
      const j = await r.json();
      setState({ phone: j.phone, wa: j.wa });
      // The server counts each person once a day; show the visitor their own reveal right away.
      setCount((c) => c + 1);
    } catch {
      setErr(labels.error);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {state ? (
        <>
          <div className="phone-box" style={{ color: 'var(--ok)', background: 'var(--ok-bg)' }}>{state.phone}</div>
          <a href={state.wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa" style={{ minHeight: 52, fontSize: 16 }}>
            <ChatIcon />{labels.openWa}
          </a>
        </>
      ) : (
        <>
          <div className="phone-box" style={{ background: 'var(--bg)' }}>{masked}</div>
          <button type="button" className="btn btn-primary" onClick={reveal} disabled={busy} style={{ minHeight: 52, fontSize: 16 }}>
            <EyeIcon />{labels.reveal}
          </button>
          {err && <div className="alert" role="alert">{err}</div>}
        </>
      )}
      <span style={{ fontSize: 13, color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
        <ClockIcon />{labels.revealed} {count} {labels.times}
      </span>
    </>
  );
}
