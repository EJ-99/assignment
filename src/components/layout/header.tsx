import { ArrowLeft, Handbag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '@/features/cart/hooks/use-cart';

type Props = {
  back?: boolean;
  cart?: boolean;
};

export default function Header({ back = false, cart = false }: Props) {
  const navigate = useNavigate();
  const { cartCount } = useCart();

  return (
    <header className='sticky top-0 z-50 w-full bg-black h-16 flex items-center px-4'>
      {back && (
        <button
          onClick={() => navigate(-1)}
          aria-label='뒤로 가기'
          className='flex items-center justify-center p-1'
        >
          <ArrowLeft className='text-white size-6' />
        </button>
      )}
      {cart && (
        <Link
          to='/cart'
          className='ml-auto relative flex items-center justify-center p-1'
          aria-label='장바구니'
        >
          <Handbag className='text-white size-6' />
          {cartCount > 0 && (
            <span className='absolute -bottom-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-white text-xs font-bold text-black'>
              {cartCount}
            </span>
          )}
        </Link>
      )}
    </header>
  );
}
