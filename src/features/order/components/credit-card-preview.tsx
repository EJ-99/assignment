import { useFormContext, useWatch } from 'react-hook-form';
import CreditCardItem from './credit-card-item';
import type { CardFormValues } from '../schema';

export default function CreditCardPreview() {
  const { control } = useFormContext<CardFormValues>();
  const watchedValues = useWatch({ control });

  const previewExpirationDate =
    watchedValues.expiryMonth || watchedValues.expiryYear
      ? `${watchedValues.expiryMonth}/${watchedValues.expiryYear}`
      : watchedValues.expiryMonth || '';

  return (
    <CreditCardItem
      id=''
      cardNumber={watchedValues.cardNumber || ''}
      owner={watchedValues.owner || ''}
      expirationDate={previewExpirationDate}
    />
  );
}
