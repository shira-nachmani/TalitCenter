import type { ChoiceGroup, Product } from './types';

export type ActiveFilters = Record<string, string[]>;

/** הערכים שמוצר מציע בקבוצה: מאפיין קבוע או אפשרות לבחירה. */
function valuesOf(product: Product, groupId: string): string[] {
  const fromOptions = product.options.find((o) => o.id === groupId)?.values.map((v) => v.id) ?? [];
  return [...(product.attributes[groupId] ?? []), ...fromOptions];
}

/** בתוך קבוצה די בהתאמה אחת; בין קבוצות נדרשת התאמה בכולן. */
export function filterProducts(products: Product[], active: ActiveFilters): Product[] {
  return products.filter((p) =>
    Object.entries(active).every(
      ([group, wanted]) => wanted.length === 0 || valuesOf(p, group).some((v) => wanted.includes(v)),
    ),
  );
}

/** קריאת הסינון מכתובת העמוד. ערכים לא מוכרים אינם נכללים. */
export function readFilters(params: URLSearchParams, groups: ChoiceGroup[]): ActiveFilters {
  return Object.fromEntries(
    groups.map((g) => [g.id, params.getAll(g.id).filter((v) => g.values.some((x) => x.id === v))]),
  );
}

export function toggleFilter(params: URLSearchParams, group: string, value: string): URLSearchParams {
  const next = new URLSearchParams(params);
  const current = next.getAll(group);
  next.delete(group);
  const updated = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
  updated.forEach((v) => next.append(group, v));
  return next;
}
