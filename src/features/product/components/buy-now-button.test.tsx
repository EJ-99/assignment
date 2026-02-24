import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import BuyNowButton from './buy-now-button';
import type { Product } from '../types';

const mockNavigate = vi.fn();
const mockSetOrder = vi.fn();

vi.mock('react-router-dom', async (importOriginal) => {
  const actual = (await importOriginal()) as any;
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

vi.mock('@/features/order/store/order-store', () => ({
  useOrderStore: (selector: any) =>
    selector({
      setOrder: mockSetOrder,
    }),
}));

const MOCK_PRODUCT: Product = {
  id: '1',
  name: 'Test Product',
  brand: 'Test Brand',
  price: 10000,
  imageUrl: 'https://via.placeholder.com/150',
};

describe('BuyNowButton', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('클릭 시 setOrder가 호출되고 /order 페이지로 이동해야 합니다.', () => {
    render(
      <MemoryRouter>
        <BuyNowButton product={MOCK_PRODUCT} />
      </MemoryRouter>,
    );
    const button = screen.getByRole('button', { name: '구매' });

    act(() => {
      fireEvent.click(button);
    });

    expect(mockSetOrder).toHaveBeenCalledWith(
      [{ ...MOCK_PRODUCT, quantity: 1 }],
      'direct',
    );
    expect(mockNavigate).toHaveBeenCalledWith('/order');
  });

  it('이벤트 버블링이 중단되어야 합니다.', () => {
    const parentClick = vi.fn();
    render(
      <MemoryRouter>
        <div onClick={parentClick}>
          <BuyNowButton product={MOCK_PRODUCT} />
        </div>
      </MemoryRouter>,
    );
    const button = screen.getByRole('button', { name: '구매' });

    act(() => {
      fireEvent.click(button);
    });

    expect(parentClick).not.toHaveBeenCalled();
  });
});
