import { type Card } from '../types';

export type getCardsResponse = {
  cards: Omit<Card, 'securityCode' | 'password'>[];
};

export async function getCards(): Promise<getCardsResponse> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const cards = JSON.parse(localStorage.getItem('mock_cards') || '[]');

      resolve({
        cards,
      });
    }, 500);
  });
}
