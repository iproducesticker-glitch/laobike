/** Turn "020 5555 1234", "+856 20 55551234" etc. into "2055551234" (no country code, no leading 0). */
export function normalizeLaoPhone(input: string): string | null {
  let d = String(input).replace(/\D/g, '');
  if (d.startsWith('856')) d = d.slice(3);
  if (d.startsWith('0')) d = d.slice(1);
  if (d.length < 8 || d.length > 10) return null;
  return d;
}

export function prettyPhone(d: string): string {
  if (d.length === 10) return `+856 ${d.slice(0, 2)} ${d.slice(2, 6)} ${d.slice(6)}`;
  return `+856 ${d}`;
}

export function maskedPhone(last2: string): string {
  return `+856 •• •••• ••${last2}`;
}

export function whatsappLink(d: string): string {
  return `https://wa.me/856${d}`;
}
