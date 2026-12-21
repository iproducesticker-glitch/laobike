'use client';
import { useSaved } from '@/lib/saved';
import { HeartIcon } from './Icons';

export function SaveButton({ id, labels }: { id: string; labels: { save: string; unsave: string } }) {
  const { has, toggle } = useSaved();
  const on = has(id);
  return (
    <button type="button" className="heart" aria-pressed={on} aria-label={on ? labels.unsave : labels.save} onClick={() => toggle(id)}>
      <HeartIcon />
    </button>
  );
}
