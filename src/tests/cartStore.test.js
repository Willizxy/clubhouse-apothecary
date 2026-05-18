import { describe, it, expect, beforeEach } from 'vitest';
import { useCartStore } from '../store/useCartStore';

describe('useCartStore', () => {
  beforeEach(() => {
    // Reset store before each test
    useCartStore.setState({ items: [], isCartOpen: false });
  });

  it('should add an item to the cart', () => {
    const item = { id: 1, name: 'Beard Oil', price: 18 };
    useCartStore.getState().addItem(item);
    
    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0].quantity).toBe(1);
  });

  it('should increase quantity if item already exists', () => {
    const item = { id: 1, name: 'Beard Oil', price: 18 };
    useCartStore.getState().addItem(item);
    useCartStore.getState().addItem(item);
    
    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0].quantity).toBe(2);
  });

  it('should calculate total price correctly', () => {
    const item1 = { id: 1, name: 'Beard Oil', price: 18 };
    const item2 = { id: 2, name: 'Beard Butter', price: 22 };
    
    useCartStore.getState().addItem(item1);
    useCartStore.getState().addItem(item1);
    useCartStore.getState().addItem(item2);
    
    expect(useCartStore.getState().getTotalPrice()).toBe(58); // (18 * 2) + 22
  });

  it('should clear the cart', () => {
    const item = { id: 1, name: 'Beard Oil', price: 18 };
    useCartStore.getState().addItem(item);
    useCartStore.getState().clearCart();
    
    expect(useCartStore.getState().items).toHaveLength(0);
  });
});
