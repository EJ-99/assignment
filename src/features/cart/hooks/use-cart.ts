import { useCartStore } from '../store/cart-store';
import { calculatePrices } from '@/utils/cart-calculator';

export function useCart() {
  const { cartItems, addToCart, removeFromCart, updateQuantity, clearCart } =
    useCartStore();

  const { itemTotal, shippingFee, orderTotal } = calculatePrices(cartItems);

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartCount,
    itemTotal,
    shippingFee,
    orderTotal,
  };
}
