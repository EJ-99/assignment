import SubHeader from '@/components/layout/sub-header';
import CreditCardList from '@/features/order/components/credit-card-list';

export default function OrderPage() {
  return (
    <>
      <SubHeader title='보유카드' />
      <main className='py-5 px-10'>
        <CreditCardList />
      </main>
    </>
  );
}
