import { createContext, useContext } from 'react';
import type { CartLine } from '../domain/types';
import type { ShopApi } from '../services/shopApi';

export interface CartState {
  lines: CartLine[];
  add(line: CartLine): void;
  setQuantity(key: string, quantity: number): void;
  remove(key: string): void;
  clear(): void;
}

export const ShopApiContext = createContext<ShopApi | null>(null);
export const CartContext = createContext<CartState | null>(null);

export function useShopApi(): ShopApi {
  const api = useContext(ShopApiContext);
  if (!api) throw new Error('ShopApiContext is missing');
  return api;
}

export function useCart(): CartState {
  const cart = useContext(CartContext);
  if (!cart) throw new Error('CartProvider is missing');
  return cart;
}
