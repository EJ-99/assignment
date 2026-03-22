import type { CartItem } from '@/features/cart/types';

export const calculatePrices = (cartItems: CartItem[]) => {
  const itemTotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const shippingFee = itemTotal >= 100000 || itemTotal === 0 ? 0 : 3000;

  return {
    itemTotal,
    shippingFee,
    orderTotal: itemTotal + shippingFee,
  };
};
