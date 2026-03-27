import { Minus, Plus } from 'lucide-react';
import { Button } from './button';

type Props = {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  disabledDecrease?: boolean;
  disabledIncrease?: boolean;
};

export default function QuantityCounter({
  quantity,
  onIncrease,
  onDecrease,
  disabledDecrease,
  disabledIncrease,
}: Props) {
  return (
    <div className='flex gap-4 items-center'>
      <Button
        size='icon'
        onClick={onDecrease}
        disabled={disabledDecrease}
        className='size-7 rounded-full bg-gray-200 text-black'
      >
        <Minus size={20} />
      </Button>
      <p className='font-semibold w-5 text-center'>{quantity}</p>
      <Button
        size='icon'
        onClick={onIncrease}
        disabled={disabledIncrease}
        className='size-7 rounded-full bg-gray-200 text-black'
      >
        <Plus size={20} />
      </Button>
    </div>
  );
}
