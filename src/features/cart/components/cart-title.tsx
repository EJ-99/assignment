import { useCart } from '../hooks/use-cart';

export default function CartTitle() {
  const { cartCount } = useCart();

  return (
    <div className='w-full mb-3 pt-8 pl-6'>
      <h1 className='text-3xl font-bold mb-2'>장바구니</h1>
      <p>
        현재 <span className='font-semibold'>{cartCount}</span>개의 상품이
        담겨있습니다.
      </p>
    </div>
  );
}
