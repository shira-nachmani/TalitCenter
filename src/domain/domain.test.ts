import { describe, expect, it } from 'vitest';
import { demoCategories } from '../data/categories';
import { demoProducts } from '../data/products';
import { demoShippingRates } from '../data/shipping';
import { addLine, lineKey, MAX_QUANTITY, missingOptions, parseCart, setQuantity } from './cart';
import { emptyDetails, validateDetails } from './checkoutForm';
import { filterProducts, readFilters, toggleFilter } from './filters';
import { formatPrice } from './money';
import { quoteCart } from './quote';
import { resolveShipping } from './shipping';
import type { Product } from './types';

const product = (over: Partial<Product>): Product => ({
  id: 'p', categoryId: 'c', name: 'מוצר', description: '', price: 1990, images: [],
  available: true, attributes: {}, options: [], ...over,
});
const color = { id: 'color', label: 'צבע', values: [{ id: 'a', label: 'שחור' }, { id: 'b', label: 'לבן' }] };

describe('מחיר', () => {
  it('מציג שקלים ואגורות', () => {
    expect(formatPrice(25000)).toBe('₪\u00a0250');
    expect(formatPrice(123405)).toBe('₪\u00a01,234.05');
  });
});

describe('משלוח', () => {
  const rates = [{ locality: 'ביתר עילית', price: 5500 }];
  it('מזהה יישוב גם עם רווחים ומקפים', () => {
    expect(resolveShipping('  ביתר-עילית ', rates)).toEqual({ status: 'ok', locality: 'ביתר עילית', price: 5500 });
  });
  it('מבחין בין שדה ריק ליישוב ללא מחיר', () => {
    expect(resolveShipping(' ', rates).status).toBe('missing');
    expect(resolveShipping('אילת', rates).status).toBe('unavailable');
  });
});

describe('סל', () => {
  const line = { productId: 'p', options: { color: 'a', size: '1' }, quantity: 1 };
  it('מאחד אותה בחירה ומפריד בחירות שונות', () => {
    const merged = addLine([line], { ...line, options: { size: '1', color: 'a' }, quantity: 2 });
    expect(merged).toHaveLength(1);
    expect(merged[0]?.quantity).toBe(3);
    expect(addLine(merged, { ...line, options: { color: 'b', size: '1' } })).toHaveLength(2);
  });
  it('שומר על טווח הכמות', () => {
    expect(setQuantity([line], lineKey(line), 999)[0]?.quantity).toBe(MAX_QUANTITY);
    expect(setQuantity([line], lineKey(line), 0)[0]?.quantity).toBe(1);
  });
  it('זורק נתונים פגומים ושדות עודפים', () => {
    expect(parseCart('לא תקין{')).toEqual([]);
    expect(parseCart('{}')).toEqual([]);
    const raw = JSON.stringify([{ ...line, price: 1 }, { ...line, quantity: -1 }, { ...line, options: null }, null]);
    expect(parseCart(raw)).toEqual([line]);
  });
  it('מאתר אפשרות חסרה או לא מוכרת', () => {
    const p = product({ options: [color] });
    expect(missingOptions(p, {})).toEqual(['color']);
    expect(missingOptions(p, { color: 'x' })).toEqual(['color']);
    expect(missingOptions(p, { color: 'b' })).toEqual([]);
  });
});

describe('חישוב הזמנה', () => {
  const products = [product({}), product({ id: 'opt', price: 5000, options: [color] }), product({ id: 'gone', available: false })];
  const rates = [{ locality: 'ירושלים', price: 5000 }];
  it('מחשב סכום ביניים, משלוח וסכום סופי', () => {
    const quote = quoteCart([
      { productId: 'p', options: {}, quantity: 3 },
      { productId: 'opt', options: { color: 'a' }, quantity: 1 },
    ], products, rates, 'ירושלים');
    expect(quote).toMatchObject({ subtotal: 10970, total: 15970, linesValid: true });
    expect(quote.lines[1]?.optionLabels).toEqual(['צבע: שחור']);
  });
  it('אין סכום סופי בלי מחיר משלוח', () => {
    const quote = quoteCart([{ productId: 'p', options: {}, quantity: 1 }], products, rates, 'אילת');
    expect(quote.total).toBeNull();
  });
  it('מוצר שאזל, שהוסר או שאפשרותו חסרה אינו מחושב וחוסם', () => {
    const quote = quoteCart([
      { productId: 'gone', options: {}, quantity: 1 },
      { productId: 'removed', options: {}, quantity: 1 },
      { productId: 'opt', options: {}, quantity: 1 },
    ], products, rates);
    expect(quote.lines.map((l) => l.status)).toEqual(['sold-out', 'unavailable', 'unavailable']);
    expect(quote).toMatchObject({ subtotal: 0, linesValid: false });
  });
});

describe('סינון', () => {
  const list = [
    product({ id: '1', attributes: { brand: ['x'] }, options: [color] }),
    product({ id: '2', attributes: { brand: ['y'], color: ['b'] } }),
  ];
  const ids = (f: Record<string, string[]>) => filterProducts(list, f).map((p) => p.id);
  it('"או" בתוך קבוצה, "וגם" בין קבוצות', () => {
    expect(ids({ brand: ['x', 'y'] })).toEqual(['1', '2']);
    expect(ids({ brand: ['y'], color: ['a'] })).toEqual([]);
    expect(ids({ color: ['b'] })).toEqual(['1', '2']);
    expect(ids({ brand: [] })).toEqual(['1', '2']);
  });
  it('נשמר בכתובת ומתעלם מערך לא מוכר', () => {
    const params = toggleFilter(new URLSearchParams('color=zzz'), 'color', 'a');
    expect(readFilters(params, [color])).toEqual({ color: ['a'] });
    expect(toggleFilter(params, 'color', 'a').getAll('color')).toEqual(['zzz']);
  });
});

describe('טופס', () => {
  const valid = { ...emptyDetails, fullName: 'ישראל ישראלי', phone: '050-000 0000', email: 'a@example.com', city: 'ירושלים', street: 'הדוגמה', houseNumber: '1' };
  it('מקבל פרטים תקינים ודורש שדות חובה', () => {
    expect(validateDetails(valid)).toEqual({});
    expect(Object.keys(validateDetails(emptyDetails))).toHaveLength(6);
  });
  it('דוחה טלפון ודוא"ל שגויים', () => {
    expect(validateDetails({ ...valid, phone: '12345' }).phone).toBeDefined();
    expect(validateDetails({ ...valid, email: 'a@b' }).email).toBeDefined();
  });
});

describe('נתוני הדוגמה', () => {
  it('3-4 מוצרים בכל קטגוריה, מזהים ייחודיים ומחירים שלמים', () => {
    expect(demoCategories).toHaveLength(7);
    for (const c of demoCategories) {
      const count = demoProducts.filter((p) => p.categoryId === c.id).length;
      expect(count).toBeGreaterThanOrEqual(3);
      expect(count).toBeLessThanOrEqual(4);
    }
    expect(new Set(demoProducts.map((p) => p.id)).size).toBe(demoProducts.length);
    expect(demoProducts.every((p) => Number.isInteger(p.price) && p.price > 0)).toBe(true);
    expect(Math.min(...demoShippingRates.map((r) => r.price))).toBe(5000);
  });
  it('לכל ערך סינון יש לפחות מוצר אחד', () => {
    for (const c of demoCategories) {
      const products = demoProducts.filter((p) => p.categoryId === c.id);
      for (const g of c.filters) for (const v of g.values) {
        expect(filterProducts(products, { [g.id]: [v.id] }), `${c.id}/${v.id}`).not.toHaveLength(0);
      }
    }
  });
});
