import { create } from 'zustand';

export const useProductsStore = create((set, get) => ({
  products: [],
  isLoading: true,
  error: null,
  isInitialized: false,
  fetchProducts: async () => {
    // Avoid double fetching if already loading
    if (get().isInitialized && get().products.length > 0) {
      set({ isLoading: false });
      return;
    }

    set({ isLoading: true });
    try {
      const res = await fetch('/api/products');
      if (!res.ok) throw new Error(`Fetch failed: ${res.status}`);
      const data = await res.json();
      set({ products: data, isLoading: false, isInitialized: true, error: null });
    } catch (error) {
      console.error('Store: Failed to fetch products', error);
      set({ error: error.message, isLoading: false, isInitialized: true });
    }
  }
}));
