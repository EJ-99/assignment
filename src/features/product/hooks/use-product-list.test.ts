import { renderHook, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, type Mock } from 'vitest';
import { useProductList } from './use-product-list';
import { getProducts } from '../api/get-products';
import type { Product } from '../types';

vi.mock('../api/get-products');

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

const MOCK_RESPONSE = {
  products: MOCK_PRODUCTS,
  totalCount: MOCK_PRODUCTS.length,
};

describe('useProductList', () => {
  it('초기 상태를 올바르게 반환해야 합니다.', async () => {
    (getProducts as Mock).mockResolvedValue(MOCK_RESPONSE);
    const { result } = renderHook(() => useProductList());

    expect(result.current.products).toEqual([]);
    expect(result.current.totalCount).toBe(0);
    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
  });

  it('데이터를 성공적으로 가져와 상태를 업데이트해야 합니다.', async () => {
    (getProducts as Mock).mockResolvedValue(MOCK_RESPONSE);

    const { result } = renderHook(() => useProductList());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.products).toEqual(MOCK_PRODUCTS);
    expect(result.current.totalCount).toBe(MOCK_PRODUCTS.length);
  });

  it('데이터 가져오기 실패 시 에러를 처리해야 합니다.', async () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {});
    const MOCK_ERROR = new Error('Failed to fetch');
    (getProducts as Mock).mockRejectedValue(MOCK_ERROR);

    const { result } = renderHook(() => useProductList());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.products).toEqual([]);
    expect(result.current.totalCount).toBe(0);
    expect(consoleErrorSpy).toHaveBeenCalledWith(MOCK_ERROR);

    consoleErrorSpy.mockRestore();
  });
});
