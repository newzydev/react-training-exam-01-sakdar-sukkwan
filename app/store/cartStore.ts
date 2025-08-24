import { create } from 'zustand';
import type { CartItem } from '../types/CartItem';
import type { Product } from '../types/Product';

type CartState = {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
};

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  addToCart: (product) => {
    const { items } = get();
    const existing = items.find(i => i.productId === product.id);
    if (existing) {
      set({
        items: items.map(i => i.productId === product.id ? { ...i, quantity: i.quantity + 1 } : i)
      });
    } else {
      set({ items: [...items, { productId: product.id, product, quantity: 1 }] });
    }
  },
  removeFromCart: (productId) => {
    set({ items: get().items.filter(i => i.productId != productId) });
  },
  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      set({ items: get().items.filter(i => i.productId !== productId) });
      return;
    }
    set({
      items: get().items.map(i => i.productId === productId ? { ...i, quantity } : i)
    });
  },
  clearCart: () => set({ items: [] }),
  getTotalItems: () => get().items.reduce((acc, cur) => acc + cur.quantity, 0),
  getTotalPrice: () => get().items.reduce((acc, cur) => acc + cur.quantity * cur.product.price, 0),
}));
