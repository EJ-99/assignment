import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import ProductItem from './product-item';
import type { Product } from '../types';

// Mock child components to keep this test focused on ProductItem
vi.mock('./add-to-cart-button', () => ({
  default: () => <button data-testid="add-to-cart-button">담기</button>,
}));

vi.mock('./buy-now-button', () => ({
  default: () => <button data-testid="buy-now-button">구매</button>,
}));

const MOCK_PRODUCT: Product = {
  id: '1',
  name: 'Test Product',
  brand: 'Test Brand',
  price: 10000,
  imageUrl: 'https://via.placeholder.com/150',
};

const renderWithRouter = (ui: React.ReactElement) => {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
};

describe('ProductItem', () => {
  it('상품 정보를 올바르게 렌더링해야 합니다.', () => {
    renderWithRouter(<ProductItem product={MOCK_PRODUCT} />);

    expect(screen.getByText('Test Brand')).toBeInTheDocument();
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText('10,000원')).toBeInTheDocument();
    expect(screen.getByRole('img')).toHaveAttribute(
      'src',
      MOCK_PRODUCT.imageUrl,
    );
  });

  it('장바구니 담기 버튼과 구매 버튼이 렌더링되어야 합니다.', () => {
    renderWithRouter(<ProductItem product={MOCK_PRODUCT} />);

    expect(screen.getByTestId('add-to-cart-button')).toBeInTheDocument();
    expect(screen.getByTestId('buy-now-button')).toBeInTheDocument();
  });

  it('상세 페이지로 이동하는 링크가 올바른 URL을 가져야 합니다.', () => {
    renderWithRouter(<ProductItem product={MOCK_PRODUCT} />);

    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/product/1');
  });
});
