import { Controller, useFormContext } from 'react-hook-form';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import type { CardFormValues } from '../schema';
import { Input } from '@/components/ui/input';
import { CircleQuestionMark } from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';

export default function SecurityCodeInput() {
  const { control } = useFormContext<CardFormValues>();

  return (
    <Controller
      control={control}
      name='securityCode'
      render={({ field, fieldState }) => {
        const handleChange = (val: string) => {
          field.onChange(val);
        };

        return (
          <Field>
            <FieldLabel
              htmlFor='form-security-code'
              className='text-xs'
              color='gray'
            >
              보안코드(CVC/CVV)
            </FieldLabel>
            <div className='flex items-center gap-3'>
              <Input
                id='form-security-code'
                value={field.value}
                onChange={(e) => handleChange(e.target.value)}
                inputMode='numeric'
                aria-invalid={fieldState.invalid}
                type='password'
                maxLength={3}
                className='w-20 text-center tracking-widest'
              />
              <Popover>
                <PopoverTrigger asChild>
                  <button
                    className='flex justify-center items-center'
                    type='button'
                    aria-label='보안코드 도움말'
                  >
                    <CircleQuestionMark className='size-7 text-gray-400' />
                  </button>
                </PopoverTrigger>
                <PopoverContent
                  align='center'
                  side='right'
                  className='sm:text-xs text-[11px] text-center w-44 break-keep leading-relaxed sm:py-3 sm:px-4 p-2'
                >
                  카드 뒷면에 적힌 <br /> 숫자 3자리를 입력해주세요.
                </PopoverContent>
              </Popover>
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
