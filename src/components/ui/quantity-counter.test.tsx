import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import QuantityCounter from './quantity-counter';

describe('QuantityCounter Component', () => {
  it('전달된 수량(quantity)이 화면에 정확히 표시되어야 합니다', () => {
    render(
      <QuantityCounter
        quantity={5}
        onIncrease={vi.fn()}
        onDecrease={vi.fn()}
      />,
    );

    const quantityText = screen.getByText('5');
    expect(quantityText).toBeInTheDocument();
    expect(quantityText).toHaveClass('font-semibold');
  });

  it('플러스(+) 버튼을 클릭하면 onIncrease 함수가 호출되어야 합니다', () => {
    const onIncrease = vi.fn();
    render(
      <QuantityCounter
        quantity={1}
        onIncrease={onIncrease}
        onDecrease={vi.fn()}
      />,
    );

    const buttons = screen.getAllByRole('button');
    const plusButton = buttons[1];

    fireEvent.click(plusButton);
    expect(onIncrease).toHaveBeenCalledTimes(1);
  });

  it('마이너스(-) 버튼을 클릭하면 onDecrease 함수가 호출되어야 합니다', () => {
    const onDecrease = vi.fn();
    render(
      <QuantityCounter
        quantity={2}
        onIncrease={vi.fn()}
        onDecrease={onDecrease}
      />,
    );

    const buttons = screen.getAllByRole('button');
    const minusButton = buttons[0];

    fireEvent.click(minusButton);
    expect(onDecrease).toHaveBeenCalledTimes(1);
  });

  it('disabledDecrease가 true이면 마이너스 버튼이 비활성화되어야 합니다', () => {
    render(
      <QuantityCounter
        quantity={1}
        onIncrease={vi.fn()}
        onDecrease={vi.fn()}
        disabledDecrease={true}
      />,
    );

    const buttons = screen.getAllByRole('button');
    const minusButton = buttons[0];

    expect(minusButton).toBeDisabled();
  });

  it('disabledIncrease가 true이면 플러스 버튼이 비활성화되어야 합니다', () => {
    render(
      <QuantityCounter
        quantity={10}
        onIncrease={vi.fn()}
        onDecrease={vi.fn()}
        disabledIncrease={true}
      />,
    );

    const buttons = screen.getAllByRole('button');
    const plusButton = buttons[1];

    expect(plusButton).toBeDisabled();
  });
});
