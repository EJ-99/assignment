import { describe, it, expect } from 'vitest';
import { getProducts } from './get-products';

describe('getProducts', () => {
  it('상품 목록과 총 개수를 반환해야 합니다.', async () => {
    const response = await getProducts();
    expect(response).toHaveProperty('products');
    expect(response).toHaveProperty('totalCount');
    expect(Array.isArray(response.products)).toBe(true);
    expect(typeof response.totalCount).toBe('number');
    expect(response.products.length).toBe(response.totalCount);
  });
});
