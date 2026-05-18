import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isCartOpen: false,
      
      toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
      setCartOpen: (isOpen) => set({ isCartOpen: isOpen }),
      
      addItem: (product, purchaseType = 'once', frequency = 30) => {
        const { items } = get();
        const itemId = `${product.id}-${purchaseType}-${frequency}`;
        const existingItem = items.find((item) => item.cartId === itemId);
        
        const effectivePrice = purchaseType === 'subscription' 
          ? Math.round(product.price * 0.85) 
          : product.price;

        if (existingItem) {
          set({
            items: items.map((item) =>
              item.cartId === itemId
                ? { ...item, quantity: item.quantity + 1 }
                : item
            ),
          });
        } else {
          set({ 
            items: [
              ...items, 
              { 
                ...product, 
                cartId: itemId, 
                quantity: 1, 
                purchaseType, 
                frequency, 
                price: effectivePrice,
                originalPrice: product.price 
              }
            ] 
          });
        }
        
        // Auto open cart when item is added
        set({ isCartOpen: true });
      },
      
      removeItem: (cartId) => {
        set({
          items: get().items.filter((item) => item.cartId !== cartId),
        });
      },
      
      updateQuantity: (cartId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(cartId);
          return;
        }
        
        set({
          items: get().items.map((item) =>
            item.cartId === cartId ? { ...item, quantity } : item
          ),
        });
      },
      
      clearCart: () => set({ items: [] }),
      
      getTotalPrice: () => {
        return get().items.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );
      },
      
      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'clubhouse-cart-storage',
    }
  )
);
