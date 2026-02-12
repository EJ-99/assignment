import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ProductList from './product-list';
import type { Product } from '../types';

// Mock ProductItem component
vi.mock('./product-item', () => ({
  default: ({ product }: { product: Product }) => (
    <div data-testid='product-item'>{product.name}</div>
  ),
}));

const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Product 1',
    brand: 'Brand 1',
    price: 100,
    imageUrl: '',
  },
  {
    id: '2',
    name: 'Product 2',
    brand: 'Brand 2',
    price: 200,
    imageUrl: '',
  },
];

describe('ProductList', () => {
  it('상품 목록을 올바르게 렌더링해야 합니다.', () => {
    render(<ProductList products={MOCK_PRODUCTS} />);

    const productItems = screen.getAllByTestId('product-item');

    expect(productItems).toHaveLength(MOCK_PRODUCTS.length);
    expect(productItems[0]).toHaveTextContent('Product 1');
    expect(productItems[1]).toHaveTextContent('Product 2');
  });

  it('상품 목록이 비어있을 때 아무것도 렌더링하지 않아야 합니다.', () => {
    render(<ProductList products={[]} />);

    const productItems = screen.queryAllByTestId('product-item');

    expect(productItems).toHaveLength(0);
  });
});
