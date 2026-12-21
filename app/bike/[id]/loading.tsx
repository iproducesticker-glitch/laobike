/** Shown instantly while a bike page loads. */
export default function Loading() {
  return (
    <div className="skel-page" aria-busy="true" aria-live="polite">
      <div className="skel skel-gallery" />
      <div className="panel" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div className="skel skel-line" style={{ width: '70%', height: 26 }} />
        <div className="skel skel-line" style={{ width: '45%', height: 30 }} />
        <div className="skel skel-line short" />
      </div>
    </div>
  );
}
