import { useState } from 'react';
import type { Card } from '../types';
import { createCard } from '../api/create-card';

type UseCreateCardOptions = {
  onSuccess?: () => void;
  onError?: (err: Error) => void;
};

export function useCreateCard(options?: UseCreateCardOptions) {
  const [isLoading, setIsLoading] = useState(false);

  const mutate = async (newCard: Omit<Card, 'id'>) => {
    setIsLoading(true);

    try {
      await createCard(newCard);
      if (options?.onSuccess) options.onSuccess();
    } catch (err) {
      if (options?.onError)
        options.onError(
          err instanceof Error ? err : new Error('알 수 없는 에러 발생'),
        );
    } finally {
      setIsLoading(false);
    }
  };

  return { mutate, isLoading };
}
