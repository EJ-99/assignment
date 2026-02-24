import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { OrderState, OrderType } from '../types';
import type { CartItem } from '@/features/cart/types';

export const useOrderStore = create<OrderState>()(
  persist(
    (set) => ({
      items: [],
      orderType: null,
      setOrder: (items: CartItem[], orderType: OrderType) =>
        set({ items, orderType }),
      clearOrder: () => set({ items: [], orderType: null }),
    }),
    {
      name: 'order-storage',
    },
  ),
);
