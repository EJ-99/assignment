import { useCartStore } from '@/features/cart/store/cart-store';
import { useOrderStore } from '../store/order-store';
import { useNavigate } from 'react-router';

export default function usePayment() {
  const orderType = useOrderStore((state) => state.orderType);
  const clearCart = useCartStore((state) => state.clearCart);
  const navigate = useNavigate();

  const processPayment = () => {
    if (orderType === 'cart') clearCart();
    navigate('/order/success', { replace: true, state: { fromPayment: true } });
  };

  return { processPayment };
}
