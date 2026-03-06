import type { Card } from '../types';

export type CreateCardResponse = {
  message: string;
};

export function createCard(
  newCard: Omit<Card, 'id'>,
): Promise<CreateCardResponse> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const existingCards = JSON.parse(
        localStorage.getItem('mock_cards') || '[]',
      );

      const addedCard = {
        ...newCard,
        id: Date.now().toString() + Math.random().toString(36).substring(2, 9),
      };

      localStorage.setItem(
        'mock_cards',
        JSON.stringify([...existingCards, addedCard]),
      );

      resolve({
        message: '카드가 추가되었습니다.',
      });
    }, 500);
  });
}
