import { useEffect, useState } from 'react';
import type { Product } from '../types';
import { getProduct } from '../api/get-product';

export function useProduct(id: string) {
  const [product, setProduct] = useState<Product>();
  const [recommendations, setRecommentdations] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await getProduct(id);
        setProduct(response.product);
        setRecommentdations(response.recommendations);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [id]);

  return { product, recommendations, isLoading };
}
