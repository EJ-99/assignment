import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useOrderStore } from '@/features/order/store/order-store';
import type { Product } from '../types';

type Props = {
  product: Product;
};

export default function BuyNowButton({ product }: Props) {
  const navigate = useNavigate();
  const setOrder = useOrderStore((state) => state.setOrder);

  const handleBuyNow = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    setOrder([{ ...product, quantity: 1 }], 'direct');
    navigate('/order');
  };

  return (
    <Button
      onClick={handleBuyNow}
      size='xs'
      variant='pill'
      className='bg-point text-black hover:bg-point/80'
    >
      구매
    </Button>
  );
}
