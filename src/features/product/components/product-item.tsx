import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '@/features/cart/hooks/use-cart';
import type { Product } from '../types';
import { Button } from '@/components/ui/button';

type Props = {
  product: Product;
};

export default function ProductItem({ product }: Props) {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);
  const navigate = useNavigate();

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (isAdded) return;

    addToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1000);
  };

  const handleBuyNow = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    navigate('/order');
  };

  return (
    <Link to={`/product/${product.id}`} className='block'>
      <div className='overflow-clip rounded-2xl border border-solid border-gray-soft bg-white'>
        <div className='h-28 overflow-hidden'>
          <img
            alt={product.name}
            className='h-full w-full object-cover'
            src={product.imageUrl}
          />
        </div>
        <div className='flex flex-col gap-2 p-4'>
          <p className='font-semibold text-base text-black'>{product.brand}</p>
          <p className='truncate font-normal text-sm text-gray-medium'>
            {product.name}
          </p>
          <p className='font-medium text-sm text-black'>
            {product.price.toLocaleString()}원
          </p>
          <div className='mt-2 flex gap-2'>
            <Button
              onClick={handleAddToCart}
              aria-disabled={isAdded}
              size='xs'
              className={`rounded-full px-3 uppercase  ${isAdded ? 'text-black bg-gray-300 focus:bg-gray-300' : ''}`}
            >
              {isAdded ? '담김!' : '담기'}
            </Button>
            <Button
              onClick={handleBuyNow}
              size='xs'
              className='rounded-full bg-point px-3 text-black hover:bg-point/80'
            >
              구매
            </Button>
          </div>
        </div>
      </div>
    </Link>
  );
}
