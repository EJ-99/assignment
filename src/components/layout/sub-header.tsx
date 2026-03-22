import { ChevronLeft, X } from 'lucide-react';

type Props = {
  onCloseClick: () => void;
  title?: string;
} & (
  | { back: true; onBackClick: () => void }
  | { back?: false; onBackClick?: never }
);

export default function SubHeader({
  onCloseClick,
  title = '',
  back = false,
  onBackClick,
}: Props) {
  return (
    <header className='sticky top-0 z-50 bg-white w-full flex items-center px-4 py-5'>
      {back && (
        <button
          onClick={onBackClick}
          aria-label='뒤로 가기'
          className='flex items-center justify-center p-1'
        >
          <ChevronLeft className='mr-auto size-6' />
        </button>
      )}
      <h1 className='px-4 font-semibold'>{title}</h1>
      <button
        onClick={onCloseClick}
        aria-label='닫기'
        className='ml-auto relative flex items-center justify-center'
      >
        <X className='size-6' />
      </button>
    </header>
  );
}
