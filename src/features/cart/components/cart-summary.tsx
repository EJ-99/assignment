import { useOrderStore } from '@/features/order/store/order-store';
import { useCart } from '../hooks/use-cart';
import CartOrderButton from './cart-order-button';
import { useNavigate } from 'react-router';

export default function CartSummary() {
  const { itemTotal, orderTotal, shippingFee, cartCount, cartItems } =
    useCart();
  const { setOrder } = useOrderStore();
  const navigate = useNavigate();

  return (
    <div className='w-full py-5 flex flex-col gap-5'>
      <div className='px-5'>
        <PriceRow label='상품 금액' value={itemTotal} />
        <PriceRow label='배송비' value={shippingFee} />
      </div>
      <hr />
      <div className='px-5 flex flex-col gap-10'>
        <PriceRow label='총 금액' value={orderTotal} />
        <CartOrderButton
          cartCount={cartCount}
          onOrder={() => {
            setOrder(cartItems, 'cart');
            navigate('/order');
          }}
        />
      </div>
    </div>
  );
}

type PriceRowProps = {
  label: string;
  value: number;
};

function PriceRow({ label, value }: PriceRowProps) {
  return (
    <div className='w-full flex justify-between items-center'>
      <span className='font-bold'>{label}</span>
      <span className='text-2xl font-bold'>{value.toLocaleString()}원</span>
    </div>
  );
}
