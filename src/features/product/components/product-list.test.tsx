import { screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ProductList from './product-list';
import { MOCK_PRODUCTS, renderWithRouter } from '@/tests/test-helper';
import type { Product } from '../types';

// Mock ProductItem component
vi.mock('./product-item', () => ({
  default: ({ product }: { product: Product }) => (
    <div data-testid='product-item'>{product.name}</div>
  ),
}));

describe('ProductList', () => {
  it('상품 목록을 올바르게 렌더링해야 합니다.', () => {
    renderWithRouter(<ProductList products={MOCK_PRODUCTS} />);

    const productItems = screen.getAllByTestId('product-item');

    expect(productItems).toHaveLength(MOCK_PRODUCTS.length);
    expect(productItems[0]).toHaveTextContent(MOCK_PRODUCTS[0].name);
    expect(productItems[1]).toHaveTextContent(MOCK_PRODUCTS[1].name);
  });

  it('상품 목록이 비어있을 때 아무것도 렌더링하지 않아야 합니다.', () => {
    renderWithRouter(<ProductList products={[]} />);

    const productItems = screen.queryAllByTestId('product-item');

    expect(productItems).toHaveLength(0);
  });
});
