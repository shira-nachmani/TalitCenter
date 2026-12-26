import { demoCategories } from '../data/categories';
import { demoProducts } from '../data/products';
import { demoShippingRates } from '../data/shipping';
import { quoteCart } from '../domain/quote';
import type { ShopApi } from './shopApi';

/** מימוש מקומי: הכול בזיכרון, בלי רשת ובלי שמירה. */
export const demoShopApi: ShopApi = {
  async getCategories() {
    return demoCategories;
  },
  async getProducts(categoryId) {
    return demoProducts.filter((p) => p.categoryId === categoryId);
  },
  async getProduct(id) {
    return demoProducts.find((p) => p.id === id) ?? null;
  },
  async getShippingLocalities() {
    return demoShippingRates.map((r) => r.locality);
  },
  async quoteCart(lines, city) {
    return quoteCart(lines, demoProducts, demoShippingRates, city);
  },
  async placeOrder(lines, city) {
    const quote = quoteCart(lines, demoProducts, demoShippingRates, city);
    if (!quote.linesValid || quote.total === null) throw new Error('Order is not valid');
    const serial = Math.floor(100000 + Math.random() * 900000);
    return { orderNumber: `DEMO-${serial}`, quote };
  },
};
