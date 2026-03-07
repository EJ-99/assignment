import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@/features/product/types';
import type { CartItem } from '../types';

type CartState = {
  cartItems: CartItem[];
  addToCart: (product: Product) => void;
  clearCart: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      cartItems: [],
      addToCart: (product: Product) => {
        set((state) => {
          const existingItem = state.cartItems.find(
            (item) => item.id === product.id,
          );
          if (existingItem) {
            return {
              cartItems: state.cartItems.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item,
              ),
            };
          }
          return {
            cartItems: [...state.cartItems, { ...product, quantity: 1 }],
          };
        });
      },
      clearCart: () => set({ cartItems: [] }),
    }),
    {
      name: 'cart-storage',
    },
  ),
);
