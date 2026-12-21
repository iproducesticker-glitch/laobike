/** Small copy of an uploaded photo (480 px), saved next to the full one as `<name>_t.jpg`. */
export function thumbUrl(url: string): string {
  return url.includes('/bike-photos/') && url.endsWith('.jpg') && !url.endsWith('_t.jpg') ? url.slice(0, -4) + '_t.jpg' : url;
}
