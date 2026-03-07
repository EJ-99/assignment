import { formatCardNumber } from '@/utils/formatter';
import type { Card } from '../types';

type Props = Omit<Card, 'securityCode' | 'password'>;

export default function CreditCardItem({
  cardNumber = '',
  owner = '',
  expirationDate = '',
}: Props) {
  const formatted = formatCardNumber(cardNumber);

  return (
    <div className='flex flex-col justify-end gap-2 w-55 h-36 p-3 rounded-sm bg-[#333] text-white shadow-lg/20'>
      <div className='w-10 h-6 rounded-sm bg-[#cbba64]'></div>
      <div className='flex flex-col justify-center gap-1 px-1'>
        <div className='grid grid-cols-4 text-sm h-5'>
          {Array.from({ length: 4 }).map((_, idx) => (
            <div
              className={`tracking-widest h-5 ${
                idx === 0
                  ? 'text-left'
                  : idx === 3
                    ? 'text-right'
                    : 'text-center'
              }`}
              key={idx}
            >
              {formatted[idx] || ''}
            </div>
          ))}
        </div>
        <div className='flex justify-between text-xs tracking-widest'>
          <p>{owner || 'NAME'} </p>
          <p>{expirationDate || 'MM/YY'}</p>
        </div>
      </div>
    </div>
  );
}
