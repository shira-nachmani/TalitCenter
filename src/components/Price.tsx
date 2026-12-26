import { formatPrice } from '../domain/money';
import type { Agorot } from '../domain/types';

export function Price({ amount }: { amount: Agorot }) {
  return <bdi dir="ltr" className="price">{formatPrice(amount)}</bdi>;
}
