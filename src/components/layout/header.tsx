import { ArrowLeft, Handbag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '@/features/cart/hooks/use-cart';

type HeaderProps = {
  cart?: boolean;
} & (
  | { back: true; onBackClick: () => void }
  | { back?: false; onBackClick?: never }
);

export default function Header({
  back = false,
  onBackClick,
  cart = false,
}: HeaderProps) {
  return (
    <header className='sticky top-0 z-50 w-full bg-black h-16 flex items-center px-4'>
      {back && (
        <button
          onClick={onBackClick}
          aria-label='뒤로 가기'
          className='flex items-center justify-center p-1'
        >
          <ArrowLeft className='text-white size-6' />
        </button>
      )}
      {cart && (
        <CartIcon className='ml-auto  flex items-center justify-center p-1' />
      )}
    </header>
  );
}

type CartIconProps = {
  className?: string;
};

function CartIcon({ className }: CartIconProps) {
  const { cartCount } = useCart();
  return (
    <Link to='/cart' className={`relative ${className}`} aria-label='장바구니'>
      <Handbag className='text-white size-6' />
      {cartCount > 0 && (
        <span className='absolute -bottom-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-white text-xs font-bold text-black'>
          {cartCount}
        </span>
      )}
    </Link>
  );
}
