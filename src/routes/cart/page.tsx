import Header from '@/components/layout/header';
import CartList from '@/features/cart/components/cart-list';
import CartSummary from '@/features/cart/components/cart-summary';
import CartTitle from '@/features/cart/components/cart-title';

export default function CartPage() {
  return (
    <>
      <Header back={true} />
      <main className='flex flex-col '>
        <CartTitle />
        <CartList />
        <CartSummary />
      </main>
    </>
  );
}
