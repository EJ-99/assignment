import { Button } from '@/components/ui/button';
import type { Product } from '../types';
import QuantityCounter from '@/components/ui/quantity-counter';
import { useState } from 'react';
import { useCart } from '@/features/cart/hooks/use-cart';

type Props = {
  product: Product;
};

export default function ProductDetail({ product }: Props) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, quantity);
    alert(`현재 상품 ${quantity}개가 장바구니에 담겼습니다.`);
  };

  return (
    <div className='flex flex-col gap-8'>
      <div className='flex flex-col gap-8'>
        <img
          alt={product.name}
          className='w-full aspect-square rounded-4xl object-cover'
          src={product.imageUrl}
        />
        <div className='flex justify-between px-3'>
          <div className='flex flex-col gap-2'>
            <p className='text-3xl font-bold'>{product.brand}</p>
            <p>{product.name}</p>
            <p className='text-xl font-semibold'>
              {product.price.toLocaleString()}원
            </p>
          </div>
          <QuantityCounter
            quantity={quantity}
            onDecrease={() => setQuantity((prev) => Math.max(1, prev - 1))}
            onIncrease={() => setQuantity((prev) => prev + 1)}
            disabledDecrease={quantity <= 1}
          />
        </div>
      </div>
      <Button
        onClick={handleAddToCart}
        variant='pill'
        size='full'
        className='bg-black py-7 text-white text-xl font-semibold'
      >
        장바구니 담기
      </Button>
    </div>
  );
}
