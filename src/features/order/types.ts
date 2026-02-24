import type { CartItem } from '@/features/cart/types';

export type OrderType = 'cart' | 'direct';

export type OrderState = {
  items: CartItem[];
  orderType: OrderType | null;
  setOrder: (items: CartItem[], orderType: OrderType) => void;
  clearOrder: () => void;
};
