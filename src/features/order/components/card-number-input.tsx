import { useRef, useState } from 'react';
import { useFormContext, useController } from 'react-hook-form';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import type { CardFormValues } from '../schema';
import { cn } from '@/lib/utils';

export default function CardNumberInput() {
  const { control } = useFormContext<CardFormValues>();

  const { field, fieldState } = useController({
    name: 'cardNumber',
    control,
  });

  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  const [parts, setParts] = useState<string[]>(() => {
    const val = field.value || '';
    return [
      val.slice(0, 4),
      val.slice(4, 8),
      val.slice(8, 12),
      val.slice(12, 16),
    ];
  });

  const handleChange = (idx: number, val: string) => {
    const cleaned = val.replace(/[^\d]/g, '').slice(0, 4);

    const newParts = [...parts];
    newParts[idx] = cleaned;

    setParts(newParts);
    field.onChange(newParts.join(''));

    if (cleaned.length === 4 && idx < 3) {
      let nextIdx = parts.findIndex((p, i) => i > idx && p.length < 4);
      if (nextIdx === -1) nextIdx = 3;

      const nextInput = inputRefs[nextIdx].current;

      if (nextInput) {
        const inputLen = nextInput.value.length;
        inputRefs[nextIdx].current?.focus();
        inputRefs[nextIdx].current?.setSelectionRange(inputLen, inputLen);
      }
    }
  };

  return (
    <Field>
      <FieldLabel htmlFor='form-card-number' className='text-xs' color='gray'>
        카드 번호
      </FieldLabel>
      <div
        aria-invalid={fieldState.invalid}
        className={cn(
          'flex items-center justify-center w-full min-w-0 h-12 rounded-md border border-input bg-[#ECEBF1] px-3 py-1 text-base shadow-xs transition-[color,box-shadow] md:text-sm',
          'cursor-text',
          'focus-within:border-ring focus-within:ring-ring/50 focus-within:ring-[3px] focus-within:outline-none',
          'aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40',
        )}
      >
        {parts.map((part, idx) => (
          <div key={idx} className='flex items-center w-full'>
            <input
              id={idx === 0 ? 'form-card-number' : ''}
              ref={inputRefs[idx]}
              value={part}
              onChange={(e) => handleChange(idx, e.target.value)}
              inputMode='numeric'
              aria-label={`카드 번호 ${idx + 1}번째 4자리`}
              type={idx >= 2 ? 'password' : 'text'}
              maxLength={4}
              autoComplete='off'
              className='w-full min-w-0 bg-transparent text-center tracking-widest outline-none border-none'
            />
            {idx < 3 && <span className='text-gray-400'>-</span>}
          </div>
        ))}
      </div>
      {fieldState.invalid && (
        <FieldError className='text-xs' errors={[fieldState.error]} />
      )}
    </Field>
  );
}
