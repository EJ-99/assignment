import { TriangleAlert } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '@/components/ui/button';

type Props = {
  title?: string;
  description?: string;
};

export default function NotFound({
  title = '페이지를 찾을 수 없습니다',
  description = '입력하신 주소를 다시 확인해 주세요.',
}: Props) {
  const navigate = useNavigate();

  return (
    <div className='absolute inset-0 px-6 flex flex-col items-center justify-center gap-8 text-center'>
      <div className='flex flex-col items-center gap-4'>
        <div className='p-3 rounded-full'>
          <TriangleAlert size={64} strokeWidth={1.5} />
        </div>
        <h1 className='text-2xl font-extrabold tracking-tight'>{title}</h1>
        <p className='text-gray-600 max-w-md'>{description}</p>
      </div>

      <div className='flex gap-4 justify-center items-center'>
        <Button
          variant='outline'
          onClick={() => navigate(-1)}
          className='flex-1 px-8 py-6 border-gray-300'
        >
          이전 페이지
        </Button>
        <Button
          onClick={() => navigate('/', { replace: true })}
          className='flex-1 flex gap-2.5 px-8 py-6 bg-black text-white'
        >
          홈페이지
        </Button>
      </div>
    </div>
  );
}
