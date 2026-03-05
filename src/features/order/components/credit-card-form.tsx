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

  const onSubmit = (data: CardFormValues) => {
    console.log(data);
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
            >
              작성 완료
            </Button>
          )}
        </form>
      </FormProvider>
    </>
  );
}
