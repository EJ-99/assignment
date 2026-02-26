import { MOCK_CARDS, type Card } from '../types';

export type getCardsResponse = {
  cards: Omit<Card, 'securityCode' | 'password'>[];
};

export async function getCards(): Promise<getCardsResponse> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        cards: MOCK_CARDS,
      });
    }, 500);
  });
}
