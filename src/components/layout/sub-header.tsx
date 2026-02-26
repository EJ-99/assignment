import { ChevronLeft, X } from 'lucide-react';
import { useNavigate } from 'react-router';

type Props = {
  title?: string;
  back?: boolean;
};

export default function SubHeader({ title = '', back = false }: Props) {
  const navigate = useNavigate();

  return (
    <header className='sticky top-0 z-50 bg-white w-full flex items-center px-4 py-5'>
      {back && (
        <button
          onClick={() => navigate(-1)}
          aria-label='뒤로 가기'
          className='flex items-center justify-center p-1'
        >
          <ChevronLeft className='mr-auto size-6' />
        </button>
      )}
      <h1 className='px-4 font-semibold'>{title}</h1>
      <button
        onClick={() => navigate(-1)}
        aria-label='닫기'
        className='ml-auto relative flex items-center justify-center'
      >
        <X className='size-6' />
      </button>
    </header>
  );
}
