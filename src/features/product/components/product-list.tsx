import type { Product } from '../types';
import ProductItem from './product-item';

type Props = {
  products: Product[];
};

export default function ProductList({ products }: Props) {
  return (
    <ul className='grid grid-cols-2 gap-4'>
      {products.map((product) => (
        <li key={product.id}>
          <ProductItem product={product} />
        </li>
      ))}
    </ul>
  );
}
