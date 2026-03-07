import type { CartItem } from '@/features/cart/types';

export type OrderType = 'cart' | 'direct';

export type OrderState = {
  items: CartItem[];
  orderType: OrderType | null;
  setOrder: (items: CartItem[], orderType: OrderType) => void;
  clearOrder: () => void;
};

export type Card = {
  id: string;
  cardNumber: string;
  expirationDate: string;
  owner: string;
  securityCode: string;
  password: string;
};

export const MOCK_CARDS: Omit<Card, 'securityCode' | 'password'>[] = [
  {
    id: '1',
    cardNumber: '1234567812345678',
    owner: 'JUNHAN HAN',
    expirationDate: '04/26',
  },
  {
    id: '2',
    cardNumber: '2002081820211206',
    owner: 'JUNHAN HAN',
    expirationDate: '03/26',
  },
  {
    id: '3',
    cardNumber: '2002011420211206',
    owner: 'GAON',
    expirationDate: '04/26',
  },
];
