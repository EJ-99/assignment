import { useEffect, useState } from 'react';
import type { Card } from '../types';
import { getCards } from '../api/get-cards';

export function useCardList() {
  const [cards, setCards] = useState<Omit<Card, 'securityCode' | 'password'>[]>(
    [],
  );
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const response = await getCards();
        setCards(response.cards);
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  return { cards, isLoading, isEmpty: cards.length === 0 };
}
