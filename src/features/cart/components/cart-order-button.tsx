import { Button } from '@/components/ui/button';

type Props = {
  cartCount: number;
  onOrder: () => void;
  isLoading?: boolean;
};

export default function CartOrderButton({ cartCount, onOrder }: Props) {
  return (
    <Button
      onClick={onOrder}
      disabled={cartCount === 0}
      variant='pill'
      size='full'
      className='bg-point py-7 text-xl'
    >
      결제하기
    </Button>
  );
}
