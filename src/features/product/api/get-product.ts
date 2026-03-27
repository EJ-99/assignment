import { MOCK_PRODUCTS, type Product } from '../types';

export type getProductResponse = {
  product: Product;
  recommendations: Product[];
};

export async function getProduct(id: string): Promise<getProductResponse> {
  return new Promise((resolve, reject) => {
    const product = MOCK_PRODUCTS.find((p) => p.id === id);

    if (!product) {
      reject(new Error('상품을 찾을 수 없습니다.'));
      return;
    }

    const recommendations = MOCK_PRODUCTS.filter(
      (p) => p.brand === product.brand && p.id !== id,
    )
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    setTimeout(() => {
      resolve({
        product,
        recommendations,
      });
    }, 500);
  });
}
