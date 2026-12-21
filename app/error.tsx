'use client';
import { useEffect } from 'react';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  const lo = typeof document !== 'undefined' && !document.cookie.includes('lang=en');
  return (
    <div className="panel" style={{ maxWidth: 460, margin: '40px auto', padding: 28, textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <h1 style={{ margin: 0, fontSize: 22 }}>{lo ? 'ມີບາງຢ່າງຜິດພາດ' : 'Something went wrong'}</h1>
      <p style={{ margin: 0, color: 'var(--muted)' }}>{lo ? 'ກະລຸນາລອງໃໝ່ອີກຄັ້ງ.' : 'Please try again.'}</p>
      <button type="button" className="btn btn-primary" onClick={reset} style={{ borderRadius: 999 }}>{lo ? 'ລອງໃໝ່' : 'Try again'}</button>
    </div>
  );
}
