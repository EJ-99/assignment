export type Product = {
  id: string;
  brand: string;
  name: string;
  price: number;
  imageUrl: string;
};

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    brand: '브랜드A',
    name: '편안하고 착용감이 좋은 신발',
    price: 35000,
    imageUrl:
      'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: '2',
    brand: '브랜드A',
    name: '힙한 컬러가 매력적인 신발',
    price: 25000,
    imageUrl:
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: '3',
    brand: '브랜드B',
    name: '편안하고 착용감이 좋은 신발',
    price: 35000,
    imageUrl:
      'https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: '4',
    brand: '브랜드B',
    name: '힙한 컬러가 매력적인 신발',
    price: 35000,
    imageUrl:
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: '5',
    brand: '브랜드C',
    name: '편안하고 착용감이 좋은 신발',
    price: 35000,
    imageUrl:
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=500&auto=format&fit=crop',
  },
  {
    id: '6',
    brand: '브랜드C',
    name: '힙한 컬러가 매력적인 신발',
    price: 35000,
    imageUrl:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=500&auto=format&fit=crop',
  },
];
