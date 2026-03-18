import { useCart } from '../hooks/use-cart';
import CartItem from './cart-item';

export default function CartList() {
  const { cartItems } = useCart();

  return (
    <ul className='flex flex-col items-center'>
      {cartItems.map((cartItem) => (
        <li key={cartItem.id} className='w-full border-b py-6 px-5'>
          <CartItem cartItem={cartItem} />
        </li>
      ))}
    </ul>
  );
}
