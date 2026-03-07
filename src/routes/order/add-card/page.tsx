import SubHeader from '@/components/layout/sub-header';
import CreditCardForm from '@/features/order/components/credit-card-form';

export default function AddCardPage() {
  return (
    <>
      <SubHeader title='카드 추가' back={true} />
      <main className='flex flex-col w-full px-7'>
        <CreditCardForm />
      </main>
    </>
  );
}
