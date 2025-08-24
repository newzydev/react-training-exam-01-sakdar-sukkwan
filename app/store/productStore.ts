import { create } from 'zustand';
import type { Product } from '../types/Product';
import { mockProducts } from '../mockData';

type ProductState = {
  products: Product[];
  loadProducts: () => void;
  getProductsByCategory: (category: string) => Product[];
};

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  loadProducts: () => {
    set({ products: mockProducts });
  },
  getProductsByCategory: (category: string) => {
    if (!category || category === 'all') return get().products;
    return get().products.filter(p => p.category === category);
  },
}));
