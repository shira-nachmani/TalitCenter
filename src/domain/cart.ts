import type { CartLine, Product, SelectedOptions } from './types';

export const MAX_QUANTITY = 20;

export function lineKey(line: Pick<CartLine, 'productId' | 'options'>): string {
  const options = Object.entries(line.options).sort(([a], [b]) => a.localeCompare(b));
  return JSON.stringify([line.productId, options]);
}

function clampQuantity(quantity: number): number {
  return Math.min(MAX_QUANTITY, Math.max(1, Math.trunc(quantity)));
}

export function addLine(lines: CartLine[], added: CartLine): CartLine[] {
  const key = lineKey(added);
  const existing = lines.find((l) => lineKey(l) === key);
  if (!existing) return [...lines, { ...added, quantity: clampQuantity(added.quantity) }];
  return setQuantity(lines, key, existing.quantity + added.quantity);
}

export function setQuantity(lines: CartLine[], key: string, quantity: number): CartLine[] {
  return lines.map((l) => (lineKey(l) === key ? { ...l, quantity: clampQuantity(quantity) } : l));
}

export function removeLine(lines: CartLine[], key: string): CartLine[] {
  return lines.filter((l) => lineKey(l) !== key);
}

export function countItems(lines: CartLine[]): number {
  return lines.reduce((sum, l) => sum + l.quantity, 0);
}

/** מזהי האפשרויות שטרם נבחרו, או שנבחר בהן ערך שאינו קיים. */
export function missingOptions(product: Product, selected: SelectedOptions): string[] {
  return product.options
    .filter((o) => !o.values.some((v) => v.id === selected[o.id]))
    .map((o) => o.id);
}

/** קריאה בטוחה של הסל השמור. שורה פגומה נזרקת, ושדות עודפים אינם נשמרים. */
export function parseCart(raw: string | null): CartLine[] {
  if (!raw) return [];
  try {
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.reduce<CartLine[]>((lines, item: unknown) => {
      if (typeof item !== 'object' || item === null) return lines;
      const { productId, options, quantity } = item as Record<string, unknown>;
      if (typeof productId !== 'string' || !Number.isInteger(quantity) || (quantity as number) < 1) return lines;
      if (typeof options !== 'object' || options === null || Array.isArray(options)) return lines;
      if (!Object.values(options).every((v) => typeof v === 'string')) return lines;
      return addLine(lines, { productId, options: options as SelectedOptions, quantity: quantity as number });
    }, []);
  } catch {
    return [];
  }
}
