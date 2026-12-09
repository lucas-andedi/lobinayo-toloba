import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function formatProvince(p) {
  if (!p) return '';
  return p.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}
