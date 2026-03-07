import { renderHook, waitFor } from '@testing-library/react';
import { vi } from 'vitest';
import { useCardList } from './use-card-list';
import * as api from '../api/get-cards';
import { MOCK_CARDS } from '@/tests/test-helper';

describe('useCardList', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('초기 상태를 올바르게 반환해야 합니다.', async () => {
    vi.spyOn(api, 'getCards').mockReturnValue(new Promise(() => {}));

    const { result } = renderHook(() => useCardList());

    expect(result.current.cards).toEqual([]);
    expect(result.current.isEmpty).toBe(true);
    expect(result.current.isLoading).toBe(true);
  });

  it('데이터를 불러오는 동안 isLoading을 true로 변경하고 페칭에 성공하면 cards를 업데이트해야 합니다.', async () => {
    vi.spyOn(api, 'getCards').mockResolvedValue({ cards: MOCK_CARDS });

    const { result } = renderHook(() => useCardList());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.cards).toEqual(MOCK_CARDS);
    expect(result.current.isLoading).toBe(false);
    expect(result.current.isEmpty).toBe(result.current.cards.length === 0);
  });

  it('데이터 페칭에 실패하면 에러를 처리하고 isLoading을 false로 변경합니다.', async () => {
    const consoleSpy = vi
      .spyOn(console, 'error')
      .mockImplementationOnce(() => {});

    const MOCK_ERROR = new Error('데이터 페칭 오류');
    vi.spyOn(api, 'getCards').mockRejectedValue(MOCK_ERROR);

    const { result } = renderHook(() => useCardList());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.cards).toEqual([]);
    expect(result.current.isEmpty).toBe(true);
    expect(consoleSpy).toHaveBeenCalledWith(MOCK_ERROR);
  });
});
