import { Controller, useFormContext } from 'react-hook-form';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import type { CardFormValues } from '../schema';

export default function OwnerInput() {
  const { control } = useFormContext<CardFormValues>();

  return (
    <Controller
      control={control}
      name='owner'
      render={({ field, fieldState }) => {
        const handleChange = (val: string) => {
          const cleaned = val.replace(/[^a-zA-Z\s\-']/g, '').toUpperCase();
          field.onChange(cleaned);
        };
        return (
          <Field>
            <div className='flex justify-between items-center'>
              <FieldLabel htmlFor='form-owner' className='text-xs' color='gray'>
                카드 소유자 이름
              </FieldLabel>
              <span className='text-xs'>{field.value?.length}/30</span>
            </div>
            <Input
              id='form-owner'
              value={field.value}
              onChange={(e) => handleChange(e.target.value)}
              aria-invalid={fieldState.invalid}
              maxLength={30}
              placeholder='카드에 표시된 이름과 동일하게 입력하세요.'
              className='text-sm'
            />
            {fieldState.invalid && (
              <FieldError className='text-xs' errors={[fieldState.error]} />
            )}
          </Field>
        );
      }}
    />
  );
}
