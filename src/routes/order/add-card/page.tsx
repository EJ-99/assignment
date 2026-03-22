import SubHeader from '@/components/layout/sub-header';
import CreditCardForm from '@/features/order/components/credit-card-form';
import { useNavigate } from 'react-router';

export default function AddCardPage() {
  const navigate = useNavigate();
  return (
    <>
      <SubHeader
        onCloseClick={() => navigate(-1)}
        title='카드 추가'
        back={true}
        onBackClick={() => navigate(-1)}
      />
      <main className='flex flex-col w-full px-7'>
        <CreditCardForm />
      </main>
    </>
  );
}
