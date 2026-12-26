import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { addLine, parseCart, removeLine, setQuantity } from '../domain/cart';
import type { CartLine } from '../domain/types';
import { CartContext, type CartState } from './contexts';

const STORAGE_KEY = 'tallit-center-cart';

function load(): CartLine[] {
  try {
    return parseCart(localStorage.getItem(STORAGE_KEY));
  } catch {
    return []; // האחסון חסום בדפדפן: הסל יפעל עד לסגירת העמוד
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // ראו load
    }
  }, [lines]);

  const cart = useMemo<CartState>(() => ({
    lines,
    add: (line) => setLines((current) => addLine(current, line)),
    setQuantity: (key, quantity) => setLines((current) => setQuantity(current, key, quantity)),
    remove: (key) => setLines((current) => removeLine(current, key)),
    clear: () => setLines([]),
  }), [lines]);

  return <CartContext value={cart}>{children}</CartContext>;
}
