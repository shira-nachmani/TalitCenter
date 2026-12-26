import type { Agorot } from './types';

export function formatPrice(amount: Agorot): string {
  const shekels = Math.trunc(amount / 100).toLocaleString('en-US');
  const rest = amount % 100;
  return `₪\u00a0${shekels}${rest ? `.${String(rest).padStart(2, '0')}` : ''}`;
}
