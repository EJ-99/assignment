import type { CartItem } from '../types';
import { useCartStore } from '../store/cart-store';
import QuantityCounter from '@/components/ui/quantity-counter';

type Props = {
  cartItem: CartItem;
};
export default function CartItem({ cartItem }: Props) {
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  const handleDecrease = () => {
    if (cartItem.quantity > 1) {
      updateQuantity(cartItem.id, cartItem.quantity - 1);
    } else {
      if (confirm('상품을 장바구니에서 삭제하시겠습니까?')) {
        removeFromCart(cartItem.id);
      }
    }
  };

  return (
    <div className='w-full flex gap-13'>
      <img
        alt={cartItem.name}
        className='aspect-square w-35 rounded-3xl object-cover'
        src={cartItem.imageUrl}
      />
      <div className='flex flex-col justify-center gap-6'>
        <div>
          <p className='font-medium'>{cartItem.brand}</p>
          <p className='text-2xl font-bold'>
            {cartItem.price.toLocaleString()}원
          </p>
        </div>
        <QuantityCounter
          onDecrease={handleDecrease}
          onIncrease={() => updateQuantity(cartItem.id, cartItem.quantity + 1)}
          quantity={cartItem.quantity}
        />
      </div>
    </div>
  );
}
