import { useState } from 'react';
import { useCart } from '@/features/cart/hooks/use-cart';
import type { Product } from '../types';
import { Button } from '@/components/ui/button';

type Props = {
  product: Product;
};

export default function AddToCartButton({ product }: Props) {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    if (isAdded) return;

    addToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1000);
  };

  return (
    <Button
      onClick={handleAddToCart}
      aria-disabled={isAdded}
      size='xs'
      variant='pill'
      className={`uppercase ${
        isAdded
          ? 'bg-gray-300 text-black focus:bg-gray-300'
          : 'bg-primary hover:bg-primary/80 text-primary-foreground'
      }`}
    >
      {isAdded ? '담김!' : '담기'}
    </Button>
  );
}
