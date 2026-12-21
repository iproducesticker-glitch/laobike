/** Shown instantly while the home page loads, so a tap never feels ignored. */
export default function Loading() {
  return (
    <div className="skel-page" aria-busy="true" aria-live="polite">
      <div className="skel skel-bar" />
      <div className="skel skel-banner" />
      <div className="grid">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="card"><div className="skel skel-thumb" /><div className="skel skel-line" /><div className="skel skel-line short" /></div>
        ))}
      </div>
    </div>
  );
}
