import { calculatePrices } from '@/utils/cart-calculator';
import { useOrderStore } from '../store/order-store';

export default function useOrderSummary() {
  const orderItems = useOrderStore((state) => state.items);
  const clearOrder = useOrderStore((state) => state.clearOrder);
  const { orderTotal } = calculatePrices(orderItems);
  const orderCount = orderItems.reduce(
    (count, item) => count + item.quantity,
    0,
  );

  return { orderTotal, orderCount, orderItems, clearOrder };
}
