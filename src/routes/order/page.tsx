import { useNavigate } from 'react-router';
import SubHeader from '@/components/layout/sub-header';
import CreditCardList from '@/features/order/components/credit-card-list';

export default function OrderPage() {
  const navigate = useNavigate();

  return (
    <>
      <SubHeader
        onCloseClick={() => {
          navigate('/', { replace: true });
        }}
        title='보유카드'
      />
      <main className='py-5 px-10'>
        <CreditCardList />
      </main>
    </>
  );
}
