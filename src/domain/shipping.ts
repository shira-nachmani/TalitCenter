import type { Agorot, ShippingRate } from './types';

export type ShippingResult =
  | { status: 'missing' }
  | { status: 'unavailable' }
  | { status: 'ok'; locality: string; price: Agorot };

function normalize(name: string): string {
  return name.replace(/["'׳״]/g, '').replace(/[-־–\s]+/g, ' ').trim();
}

export function resolveShipping(city: string, rates: ShippingRate[]): ShippingResult {
  const wanted = normalize(city);
  if (!wanted) return { status: 'missing' };
  const rate = rates.find((r) => normalize(r.locality) === wanted);
  return rate ? { status: 'ok', locality: rate.locality, price: rate.price } : { status: 'unavailable' };
}
