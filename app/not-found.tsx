import Link from 'next/link';
export default function NotFound() {
  return (
    <div className="empty" style={{ maxWidth: 560, margin: '40px auto' }}>
      <p>404 · ບໍ່ພົບໜ້ານີ້ / Page not found</p>
      <Link href="/">← LaoBike.com</Link>
    </div>
  );
}
