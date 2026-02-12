import { useEffect, useState } from 'react';
import type { Product } from '../types';
import { getProducts } from '../api/get-products';

export function useProductList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await getProducts();
        setProducts(response.products);
        setTotalCount(response.totalCount);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return { products, totalCount, isLoading };
}
