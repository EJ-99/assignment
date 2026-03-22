import { useCart } from '@/features/cart/hooks/use-cart';
import CartList from '@/features/cart/components/cart-list';
import CartSummary from '@/features/cart/components/cart-summary';
import CartTitle from '@/features/cart/components/cart-title';
import CartEmpty from '@/features/cart/components/cart-empty';

export default function CartContent() {
  const { cartCount } = useCart();

  return cartCount ? (
    <main className='flex flex-col '>
      <CartTitle />
      <CartList />
      <CartSummary />
    </main>
  ) : (
    <main className='mt-20'>
      <CartEmpty />
    </main>
  );
}
