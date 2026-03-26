import Loading from '@/components/loading';
import { useCardList } from '../hooks/use-card-list';
import CreditCardAddButton from './credit-card-add-button';
import CreditCardItem from './credit-card-item';
import { Button } from '@/components/ui/button';
import usePayment from '../hooks/use-payment';

type CreditCardListProps = {
  onPaymentSuccess?: () => void;
};

export default function CreditCardList({
  onPaymentSuccess,
}: CreditCardListProps) {
  const { cards, isLoading, isEmpty } = useCardList();
  const { processPayment } = usePayment();

  const handlePayment = () => {
    onPaymentSuccess?.();
    processPayment();
  };

  if (isLoading) return <Loading />;
  return (
    <div className='flex flex-col items-center gap-3'>
      {isEmpty && <p className='text-sm'>새로운 카드를 등록해주세요.</p>}
      <section className='flex flex-col items-center gap-15'>
        {!isEmpty && (
          <ul className='flex flex-col items-center gap-10'>
            {cards.map((card) => (
              <li key={card.id} className='flex flex-col items-center gap-3'>
                <CreditCardItem {...card} />
                <Button
                  onClick={handlePayment}
                  aria-label={`끝자리 ${card.cardNumber.slice(-4)} 카드로 결제하기`}
                  className='bg-point text-xs font-bold hover:bg-point/80 focus:bg-point/80'
                  variant='pill'
                  size='full'
                >
                  이 카드로 결제하기
                </Button>
              </li>
            ))}
          </ul>
        )}
        <CreditCardAddButton />
      </section>
    </div>
  );
}
