import { screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import BuyNowButton from './buy-now-button';
import { MOCK_PRODUCT, renderWithRouter } from '@/tests/test-helper';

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

describe('BuyNowButton', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('클릭 시 setOrder가 호출되고 /order 페이지로 이동해야 합니다.', () => {
    renderWithRouter(<BuyNowButton product={MOCK_PRODUCT} />);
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
    renderWithRouter(
      <div onClick={parentClick}>
        <BuyNowButton product={MOCK_PRODUCT} />
      </div>,
    );
    const button = screen.getByRole('button', { name: '구매' });

    act(() => {
      fireEvent.click(button);
    });

    expect(parentClick).not.toHaveBeenCalled();
  });
});
