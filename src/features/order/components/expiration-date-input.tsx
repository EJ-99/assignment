import { useRef } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import type { CardFormValues } from '../schema';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export default function ExpirationDateInput() {
  const {
    control,
    formState: { errors },
  } = useFormContext<CardFormValues>();

  const yearInputRef = useRef<HTMLInputElement | null>(null);

  return (
    <Field>
      <FieldLabel htmlFor='form-expiry-month' color='gray' className='text-xs'>
        만료일
      </FieldLabel>
      <div>
        <div
          aria-invalid={!!errors.expiryMonth || !!errors.expiryYear}
          className={cn(
            'flex justify-center items-center w-50 h-12 rounded-md border border-input bg-[#ECEBF1] px-3 py-1',
            'cursor-text',
            'focus-within:border-ring focus-within:ring-ring/50 focus-within:ring-[3px] focus-within:outline-none',
            'aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40',
          )}
        >
          <Controller
            control={control}
            name='expiryMonth'
            render={({ field }) => (
              <Input
                id='form-expiry-month'
                value={field.value}
                placeholder='MM'
                inputMode='numeric'
                className='bg-transparent w-40 border-none text-center tracking-widest focus-visible:ring-0'
                maxLength={2}
                aria-invalid={!!errors.expiryMonth}
                onChange={(e) => {
                  const val = e.target.value.replace(/[^\d]/g, '');
                  field.onChange(val);
                  if (val.length === 2) {
                    yearInputRef.current?.focus();
                  }
                }}
              />
            )}
          />

          <span className='text-gray-400 font-bold'>/</span>
          <Controller
            control={control}
            name='expiryYear'
            render={({ field }) => (
              <Input
                id='form-expiry-year'
                value={field.value}
                placeholder='YY'
                inputMode='numeric'
                className='bg-transparent w-40 border-none text-center tracking-widest focus-visible:ring-0'
                maxLength={2}
                ref={(e) => {
                  field.ref(e);
                  yearInputRef.current = e;
                }}
                onChange={(e) => {
                  const val = e.target.value.replace(/[^\d]/g, '');
                  field.onChange(val);
                }}
              />
            )}
          />
        </div>
      </div>

      {(errors.expiryMonth || errors.expiryYear) && (
        <FieldError
          className='text-xs'
          errors={[errors.expiryMonth, errors.expiryYear].filter(Boolean)}
        />
      )}
    </Field>
  );
}
