import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import type { Product } from '@/features/product/types';

export const MOCK_PRODUCT: Product = {
  id: '1',
  name: 'Test Product',
  brand: 'Test Brand',
  price: 10000,
  imageUrl: 'https://via.placeholder.com/150',
};

export const MOCK_PRODUCTS: Product[] = [
  MOCK_PRODUCT,
  {
    id: '2',
    name: 'Product 2',
    brand: 'Brand 2',
    price: 20000,
    imageUrl: 'https://via.placeholder.com/150',
  },
];

export const renderWithRouter = (ui: React.ReactElement) => {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
};
