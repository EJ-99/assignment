import SubHeader from '@/components/layout/sub-header';
import CreditCardList from '@/features/order/components/credit-card-list';
import { useOrderStore } from '@/features/order/store/order-store';
import { useEffect } from 'react';
import { useNavigate } from 'react-router';

export default function OrderPage() {
  const { clearOrder, orderType } = useOrderStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!orderType) {
      alert('주문 상품이 없습니다.');
      navigate('/', { replace: true });
    }
  }, []);

  return (
    <>
      <SubHeader
        onCloseClick={() => {
          clearOrder();
          navigate('/');
        }}
        title='보유카드'
      />
      <main className='py-5 px-10'>
        <CreditCardList />
      </main>
    </>
  );
}
