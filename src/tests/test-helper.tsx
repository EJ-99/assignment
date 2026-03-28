import { render } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router';
import type { Product } from '@/features/product/types';
import type { Card } from '@/features/order/types';

export const renderWithRouter = (
  ui: React.ReactElement,
  { route = '/', path = '/' } = {},
) => {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <Routes>
        <Route path={path} element={ui} />
      </Routes>
    </MemoryRouter>,
  );
};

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

export const MOCK_CARDS: Omit<Card, 'securityCode' | 'password'>[] = [
  {
    id: '1',
    cardNumber: '1111111111111111',
    owner: 'OWNER1 NAME',
    expirationDate: '01/26',
  },
  {
    id: '2',
    cardNumber: '2222222222222222',
    owner: 'OWNER2 NAME',
    expirationDate: '02/27',
  },
];
