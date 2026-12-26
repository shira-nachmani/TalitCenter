import { lineKey, missingOptions } from './cart';
import { resolveShipping, type ShippingResult } from './shipping';
import type { Agorot, CartLine, Product, ShippingRate } from './types';

export interface QuotedLine {
  key: string;
  line: CartLine;
  status: 'ok' | 'sold-out' | 'unavailable';
  product: Product | null;
  /** תוויות הבחירה להצגה, למשל "צבע: שחור". */
  optionLabels: string[];
  unitPrice: Agorot;
  lineTotal: Agorot;
}

export interface CartQuote {
  lines: QuotedLine[];
  subtotal: Agorot;
  shipping: ShippingResult;
  /** null כל עוד אין מחיר משלוח. */
  total: Agorot | null;
  /** כל השורות זמינות והסל אינו ריק. */
  linesValid: boolean;
}

function quoteLine(line: CartLine, products: Product[]): QuotedLine {
  const product = products.find((p) => p.id === line.productId) ?? null;
  const status =
    !product || missingOptions(product, line.options).length > 0
      ? 'unavailable'
      : product.available ? 'ok' : 'sold-out';
  const unitPrice = product?.price ?? 0;
  const optionLabels = (product?.options ?? []).flatMap((o) => {
    const value = o.values.find((v) => v.id === line.options[o.id]);
    return value ? [`${o.label}: ${value.label}`] : [];
  });
  return {
    key: lineKey(line), line, status, product, optionLabels, unitPrice,
    lineTotal: status === 'ok' ? unitPrice * line.quantity : 0,
  };
}

export function quoteCart(
  cart: CartLine[], products: Product[], rates: ShippingRate[], city = '',
): CartQuote {
  const lines = cart.map((l) => quoteLine(l, products));
  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
  const shipping = resolveShipping(city, rates);
  return {
    lines, subtotal, shipping,
    total: shipping.status === 'ok' ? subtotal + shipping.price : null,
    linesValid: lines.length > 0 && lines.every((l) => l.status === 'ok'),
  };
}
