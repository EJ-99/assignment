import { zodResolver } from '@hookform/resolvers/zod';
import { FormProvider, useForm } from 'react-hook-form';
import { cardFormSchema, type CardFormValues } from '../schema';
import { FieldGroup } from '@/components/ui/field';
import CardNumberInput from './card-number-input';
import ExpiraionDateInput from './expiration-date-input';
import OwnerInput from './owner-input';
import SecurityCodeInput from './security-code-input';
import PasswordInput from './password-input';
import { Button } from '@/components/ui/button';
import { useCreateCard } from '../hooks/use-create-card';
import Loading from '@/components/loading';
import { useNavigate } from 'react-router';

export default function CreditCardForm() {
  const form = useForm<CardFormValues>({
    resolver: zodResolver(cardFormSchema),
    mode: 'onChange',
    defaultValues: {
      cardNumber: '',
      expiryMonth: '',
      expiryYear: '',
      owner: '',
      securityCode: '',
      password: '',
    },
  });

  const { isValid } = form.formState;
  const navigate = useNavigate();
  const { isLoading, mutate } = useCreateCard({
    onSuccess: () => {
      navigate('/order');
    },
    onError: (err: Error) => {
      console.error(err);
    },
  });

  const onSubmit = async (data: CardFormValues) => {
    const newCard = {
      cardNumber: data.cardNumber,
      expirationDate: [data.expiryMonth, data.expiryYear].join('/'),
      owner: data.owner,
      securityCode: data.securityCode,
      password: data.password,
    };

    await mutate(newCard);
  };

  return (
    <>
      <FormProvider {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className='flex flex-col gap-10'
        >
          <FieldGroup>
            <CardNumberInput />
            <ExpiraionDateInput />
            <OwnerInput />
            <SecurityCodeInput />
            <PasswordInput />
          </FieldGroup>
          {isValid && (
            <Button
              type='submit'
              variant='pill'
              size='full'
              className='bg-black text-white'
              disabled={isLoading}
            >
              작성 완료
            </Button>
          )}
        </form>
      </FormProvider>
      {isLoading && <Loading />}
    </>
  );
}
