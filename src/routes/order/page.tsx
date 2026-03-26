import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router';
import SubHeader from '@/components/layout/sub-header';
import CreditCardList from '@/features/order/components/credit-card-list';
import { useOrderStore } from '@/features/order/store/order-store';

export default function OrderPage() {
  const { clearOrder } = useOrderStore();
  const navigate = useNavigate();

  const isProcessingPayment = useRef(false);

  useEffect(() => {
    return () => {
      if (!isProcessingPayment.current) {
        clearOrder();
      }
    };
  }, [clearOrder]);

  return (
    <>
      <SubHeader
        onCloseClick={() => {
          navigate('/', { replace: true });
        }}
        title='보유카드'
      />
      <main className='py-5 px-10'>
        <CreditCardList
          onPaymentSuccess={() => {
            isProcessingPayment.current = true;
          }}
        />
      </main>
    </>
  );
}
