import type { CartQuote } from '../domain/quote';
import type { CartLine, Category, Product } from '../domain/types';

export interface OrderConfirmation {
  orderNumber: string;
  quote: CartQuote;
}

/**
 * הגבול היחיד בין העמודים לבין מקור הנתונים.
 * לחיבור שרת: ממשו את הממשק הזה והחליפו את המימוש ב-main.tsx.
 */
export interface ShopApi {
  getCategories(): Promise<Category[]>;
  getProducts(categoryId: string): Promise<Product[]>;
  getProduct(id: string): Promise<Product | null>;
  getShippingLocalities(): Promise<string[]>;
  quoteCart(lines: CartLine[], city?: string): Promise<CartQuote>;
  /** בהדגמה מועברים רק הסל והיישוב. פרטי הלקוח אינם יוצאים מהעמוד. */
  placeOrder(lines: CartLine[], city: string): Promise<OrderConfirmation>;
}
