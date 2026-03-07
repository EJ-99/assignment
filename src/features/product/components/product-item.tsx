import { Link } from 'react-router-dom';
import type { Product } from '../types';
import AddToCartButton from './add-to-cart-button';
import BuyNowButton from './buy-now-button';

type Props = {
  product: Product;
};

export default function ProductItem({ product }: Props) {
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
            <AddToCartButton product={product} />
            <BuyNowButton product={product} />
          </div>
        </div>
      </div>
    </Link>
  );
}
