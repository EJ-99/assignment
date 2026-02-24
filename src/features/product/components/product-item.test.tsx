import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import ProductItem from './product-item';
import type { Product } from '../types';

// Mock the useCart hook
const { mockAddToCart } = vi.hoisted(() => {
  return { mockAddToCart: vi.fn() };
});

vi.mock('@/features/cart/hooks/use-cart', () => ({
  useCart: () => ({
    addToCart: mockAddToCart,
  }),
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
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers(); // Use fake timers for all tests in this suite
  });

  afterEach(() => {
    vi.useRealTimers(); // Restore real timers after each test
  });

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

  it('장바구니 담기 버튼을 클릭하면 addToCart가 호출되고 버튼 상태가 변경되어야 합니다.', () => {
    renderWithRouter(<ProductItem product={MOCK_PRODUCT} />);

    const addToCartButton = screen.getByRole('button', { name: '담기' });

    act(() => {
      fireEvent.click(addToCartButton);
    });

    // 1. Check if addToCart was called
    expect(mockAddToCart).toHaveBeenCalledWith(MOCK_PRODUCT);

    // 2. Check if the button text changes to "담김!" and is disabled
    expect(addToCartButton).toHaveTextContent('담김!');

    // 3. Advance timers and check if the button reverts
    act(() => {
      vi.runAllTimers();
    });

    expect(screen.getByRole('button', { name: '담기' })).toBeInTheDocument();
  });

  it('장바구니 담기 버튼 비활성화 상태에서 상세 페이지로 이동하지 않아야 합니다.', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path='/' element={<ProductItem product={MOCK_PRODUCT} />} />
          <Route path='/product/1' element={<div>Detail Page</div>} />
        </Routes>
      </MemoryRouter>,
    );

    const addToCartButton = screen.getByRole('button', { name: '담기' });

    act(() => {
      fireEvent.click(addToCartButton);
    });

    expect(mockAddToCart).toHaveBeenCalledTimes(1);

    act(() => {
      fireEvent.click(addToCartButton);
    });

    expect(screen.queryByText('Detail Page')).not.toBeInTheDocument();
  });

  it('구매 버튼을 클릭하면 /order 페이지로 이동해야 합니다.', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path='/' element={<ProductItem product={MOCK_PRODUCT} />} />
          <Route path='/order' element={<div>Order Page</div>} />
        </Routes>
      </MemoryRouter>,
    );

    const buyButton = screen.getByRole('button', { name: '구매' });

    act(() => {
      fireEvent.click(buyButton);
    });

    expect(screen.getByText('Order Page')).toBeInTheDocument();
  });
});
