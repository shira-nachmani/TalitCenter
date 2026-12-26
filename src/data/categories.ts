import type { Category, ChoiceGroup } from '../domain/types';
import { photo } from './images';

/** ערכים לדוגמה. הוספת חברה, צבע או סוג נעשית כאן, בלי שינוי בעמודים. */
export const groups = {
  brand: {
    id: 'brand', label: 'חברה',
    values: [
      { id: 'brand-a', label: "חברה לדוגמה א'" },
      { id: 'brand-b', label: "חברה לדוגמה ב'" },
    ],
  },
  stripes: {
    id: 'stripes', label: 'צבע הפסים',
    values: [
      { id: 'black', label: 'שחור' },
      { id: 'white', label: 'לבן' },
      { id: 'blue', label: 'כחול' },
      { id: 'silver', label: 'כסף' },
    ],
  },
  bagType: {
    id: 'type', label: 'סוג',
    values: [
      { id: 'leather', label: 'עור' },
      { id: 'velvet', label: 'קטיפה' },
      { id: 'faux-leather', label: 'דמוי עור' },
    ],
  },
  bookType: {
    id: 'type', label: 'סוג',
    values: [
      { id: 'machzor', label: 'מחזורים' },
      { id: 'leather-siddur', label: 'סידורי עור' },
      { id: 'simchonim', label: 'סידורי שמחונים' },
    ],
  },
  katanType: {
    id: 'type', label: 'סוג',
    values: [
      { id: 'wool', label: 'צמר' },
      { id: 'regular', label: 'רגיל' },
      { id: 'undershirt', label: 'גופיית ציצית' },
    ],
  },
  ataraType: {
    id: 'type', label: 'סוג',
    values: [
      { id: 'swarovski', label: 'סברובסקי מקורי' },
      { id: 'velvet', label: 'קטיפה' },
      { id: 'crystal', label: 'קריסטל' },
    ],
  },
  customSize: {
    id: 'size', label: 'גודל',
    values: [
      { id: 'small', label: 'קטן' },
      { id: 'medium', label: 'בינוני' },
      { id: 'large', label: 'גדול' },
    ],
  },
  customColor: {
    id: 'color', label: 'צבע',
    values: [
      { id: 'silver', label: 'כסף' },
      { id: 'white', label: 'לבן' },
      { id: 'blue', label: 'כחול' },
    ],
  },
  kippaType: {
    id: 'type', label: 'סוג',
    values: [
      { id: 'kids', label: 'ילדים' },
      { id: 'velvet', label: 'קטיפה' },
      { id: 'cotton', label: 'כותנה' },
    ],
  },
} satisfies Record<string, ChoiceGroup>;

export const demoCategories: Category[] = [
  { id: 'tallitot', name: 'טליתות', image: photo('tallit-folded'), filters: [groups.brand, groups.stripes] },
  { id: 'tallit-bags', name: 'כיסויים לטלית', image: photo('bag-velvet-burgundy'), filters: [groups.bagType] },
  { id: 'books', name: 'ספרי קודש', image: photo('books-silver'), filters: [groups.bookType] },
  { id: 'tallit-katan', name: 'טלית קטן', image: photo('tzitzit-white'), filters: [groups.katanType] },
  { id: 'atarot', name: 'עטרות לטליתות', image: photo('embroidery-silver'), filters: [groups.ataraType] },
  { id: 'custom', name: 'הטבעה ורקמה', image: photo('bag-velvet-silver'), filters: [groups.customSize, groups.customColor] },
  { id: 'kippot', name: 'כיפות', image: photo('kippot-table'), filters: [groups.kippaType] },
];
