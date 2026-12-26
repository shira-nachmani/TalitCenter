import type { ShippingRate } from '../domain/types';

/** נתוני דוגמה זמניים. הטבלה האמיתית תיקבע עם בעל החנות. */
export const demoShippingRates: ShippingRate[] = [
  { locality: 'ירושלים', price: 5000 },
  { locality: 'ביתר עילית', price: 5500 },
  { locality: 'בית שמש', price: 6000 },
  { locality: 'מודיעין עילית', price: 6000 },
  { locality: 'אלעד', price: 6500 },
  { locality: 'בני ברק', price: 7000 },
  { locality: 'פתח תקווה', price: 7000 },
  { locality: 'אשדוד', price: 7500 },
  { locality: 'נתניה', price: 8000 },
  { locality: 'חיפה', price: 9000 },
  { locality: 'טבריה', price: 10000 },
  { locality: 'צפת', price: 11000 },
];
