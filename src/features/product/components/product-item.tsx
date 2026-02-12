import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '@/features/cart/hooks/use-cart';
import type { Product } from '../types';
import { Button } from '@/components/ui/button';
// Removed Handbag, Check imports

type Props = {
  product: Product;
};

export default function ProductItem({ product }: Props) {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <Link to={`/product/${product.id}`} className='block'>
      <div className='overflow-clip rounded-2xl border border-solid border-[#f2f2f2] bg-white'>
        <div className='h-28 overflow-hidden'>
          <img
            alt={product.name}
            className='h-full w-full object-cover'
            src={product.imageUrl}
          />
        </div>
        <div className='flex flex-col gap-2 p-4'>
          <p className='font-semibold text-base text-black'>{product.brand}</p>
          <p className='truncate font-normal text-sm text-[#7c7a7a]'>
            {product.name}
          </p>
          <p className='font-medium text-sm text-black'>
            {product.price.toLocaleString()}원
          </p>
          {/* Button moved here */}
          <Button
            onClick={handleAddToCart}
            disabled={isAdded}
            size="xs"
            className="mt-2 rounded-full px-3 uppercase self-start disabled:text-black disabled:opacity-100 disabled:bg-gray-300"
          >
            {isAdded ? '담김!' : '담기'}
          </Button>
        </div>
      </div>
    </Link>
  );
}
