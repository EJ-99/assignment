import { screen } from '@testing-library/react';
import * as hooks from '../hooks/use-card-list';
import CreditCardList from './credit-card-list';
import { MOCK_CARDS, renderWithRouter } from '@/tests/test-helper';

vi.mock('../hooks/use-card-list');

describe('CreditCardList Component', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('데이터를 불러오는 중에는 Loading 컴포넌트를 렌더링해야 합니다.', () => {
    vi.mocked(hooks.useCardList).mockReturnValue({
      cards: [],
      isLoading: true,
      isEmpty: true,
    });

    renderWithRouter(<CreditCardList />);
    expect(screen.getByText('잠시만 기다려주세요')).toBeInTheDocument();
  });

  it('보유한 카드가 없을 때는 카드 추가 안내 문구를 렌더링해야 합니다.', () => {
    vi.mocked(hooks.useCardList).mockReturnValue({
      cards: [],
      isLoading: false,
      isEmpty: true,
    });

    renderWithRouter(<CreditCardList />);

    expect(screen.getByText('새로운 카드를 등록해주세요.')).toBeInTheDocument();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
  });

  it('보유한 카드가 있다면 카드 목록을 렌더링합니다.', () => {
    vi.mocked(hooks.useCardList).mockReturnValue({
      cards: MOCK_CARDS,
      isLoading: false,
      isEmpty: false,
    });

    renderWithRouter(<CreditCardList />);

    expect(
      screen.queryByText('새로운 카드를 등록해주세요.'),
    ).not.toBeInTheDocument();
    expect(screen.getByText(MOCK_CARDS[0].owner)).toBeInTheDocument();
    expect(screen.getByText(MOCK_CARDS[0].expirationDate)).toBeInTheDocument();

    const paymentButtons = screen.getAllByRole('button', {
      name: /끝자리 .* 카드로 결제하기/,
    });
    expect(paymentButtons).toHaveLength(MOCK_CARDS.length);
  });
});
