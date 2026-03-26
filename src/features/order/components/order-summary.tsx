import { Button } from '@/components/ui/button';
import useOrderSummary from '../hooks/use-order-summary';
import { useNavigate } from 'react-router';
import { useEffect } from 'react';

export default function OrderSummary() {
  const navigate = useNavigate();
  const { orderCount, orderTotal, clearOrder } = useOrderSummary();

  useEffect(() => {
    return () => {
      clearOrder();
    };
  }, [clearOrder]);

  return (
    <main className='pt-50 flex flex-col gap-10 items-center'>
      <div className='flex flex-col gap-2 items-center'>
        <h2 className='text-3xl font-bold'>결제 완료!</h2>
        <p>총 {orderCount}개의 상품을 구매하셨습니다.</p>
      </div>
      <div className='flex flex-col gap-2 items-center font-bold'>
        <p>총 결제 금액</p>
        <p className='text-2xl'>{orderTotal.toLocaleString()}원</p>
      </div>
      <div className='w-full px-6'>
        <Button
          onClick={() => {
            navigate('/', { replace: true });
          }}
          size='full'
          variant='pill'
          className='bg-point py-7 text-xl'
        >
          상품 목록 보기
        </Button>
      </div>
    </main>
  );
}
