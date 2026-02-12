import { MOCK_PRODUCTS, type Product } from '../types';

export type getProductsResponse = {
  products: Product[];
  totalCount: number;
};

export async function getProducts(): Promise<getProductsResponse> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        products: MOCK_PRODUCTS,
        totalCount: MOCK_PRODUCTS.length,
      });
    }, 500);
  });
}
