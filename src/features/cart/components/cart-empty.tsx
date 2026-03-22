import { useNavigate } from 'react-router';

import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty';
import { Button } from '@/components/ui/button';
import { Handbag } from 'lucide-react';

export default function CartEmpty() {
  const navigate = useNavigate();
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant='icon'>
          <Handbag />
        </EmptyMedia>
        <EmptyTitle className='font-semibold'>
          장바구니에 담긴 상품이 없습니다.
        </EmptyTitle>
        <EmptyDescription>원하는 신발을 장바구니에 담아보세요</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant='outline' size='sm' onClick={() => navigate('/')}>
          구경하기
        </Button>
      </EmptyContent>
    </Empty>
  );
}
