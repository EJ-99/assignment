import { useRef } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import type { CardFormValues } from '../schema';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export default function PasswordInput() {
  const { control } = useFormContext<CardFormValues>();

  const inputRefs = [
    useRef<HTMLInputElement | null>(null),
    useRef<HTMLInputElement | null>(null),
  ];

  return (
    <Controller
      control={control}
      name='password'
      render={({ field, fieldState }) => {
        const passwordArray = (field.value || '').split('');

        const handleChange = (idx: number, val: string) => {
          const cleaned = val.replace(/[^\d]/g, '').slice(-1);

          const newPassArray = [...passwordArray];
          newPassArray[idx] = cleaned;

          field.onChange(newPassArray.join(''));

          if (cleaned && idx === 0) {
            inputRefs[1].current?.focus();
          }
        };

        const handleKeyDown = (
          idx: number,
          e: React.KeyboardEvent<HTMLInputElement>,
        ) => {
          if (e.key === 'Backspace' && !passwordArray[idx] && idx === 1) {
            inputRefs[0].current?.focus();
          }
        };

        return (
          <Field>
            <FieldLabel
              htmlFor='form-password-0'
              className='text-xs'
              color='gray'
            >
              카드 비밀번호
            </FieldLabel>

            <div className='flex items-center gap-2'>
              {[0, 1].map((idx) => (
                <Input
                  key={idx}
                  id={idx === 0 ? 'form-password-0' : undefined}
                  ref={inputRefs[idx]}
                  value={passwordArray[idx] || ''}
                  onChange={(e) => handleChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  type='password'
                  inputMode='numeric'
                  maxLength={1}
                  aria-invalid={fieldState.invalid}
                  className={cn(
                    'w-10 h-10 text-center text-lg p-0',
                    fieldState.invalid &&
                      'border-destructive ring-destructive/20',
                  )}
                />
              ))}
              <div className='flex justify-center items-center w-10 h-10 bg-transparent text-[8px] text-black'>
                ●
              </div>
              <div className='flex justify-center items-center w-10 h-10 bg-transparent text-[8px] text-black'>
                ●
              </div>
            </div>

            {fieldState.invalid && (
              <FieldError className='text-xs' errors={[fieldState.error]} />
            )}
          </Field>
        );
      }}
    />
  );
}
