import { screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import AddToCartButton from './add-to-cart-button';
import { MOCK_PRODUCT, renderWithRouter } from '@/tests/test-helper';

const mockAddToCart = vi.fn();

vi.mock('@/features/cart/hooks/use-cart', () => ({
  useCart: () => ({
    addToCart: mockAddToCart,
  }),
}));

describe('AddToCartButton', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('클릭 시 addToCart가 호출되고 버튼 상태가 "담김!"으로 변경되어야 합니다.', () => {
    renderWithRouter(<AddToCartButton product={MOCK_PRODUCT} />);
    const button = screen.getByRole('button', { name: '담기' });

    act(() => {
      fireEvent.click(button);
    });

    expect(mockAddToCart).toHaveBeenCalledWith(MOCK_PRODUCT);
    expect(button).toHaveTextContent('담김!');
  });

  it('1초 후에 버튼 텍스트가 다시 "담기"로 돌아와야 합니다.', () => {
    renderWithRouter(<AddToCartButton product={MOCK_PRODUCT} />);
    const button = screen.getByRole('button', { name: '담기' });

    act(() => {
      fireEvent.click(button);
    });

    expect(button).toHaveTextContent('담김!');

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(button).toHaveTextContent('담기');
  });

  it('이벤트 버블링이 중단되어야 합니다.', () => {
    const parentClick = vi.fn();
    renderWithRouter(
      <div onClick={parentClick}>
        <AddToCartButton product={MOCK_PRODUCT} />
      </div>,
    );
    const button = screen.getByRole('button', { name: '담기' });

    act(() => {
      fireEvent.click(button);
    });

    expect(parentClick).not.toHaveBeenCalled();
  });
});
