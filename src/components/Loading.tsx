import { Spinner } from './ui/spinner';

export default function Loading() {
  return (
    <div className='absolute inset-0 w-full h-full flex flex-col gap-2 items-center justify-center bg-white/50 backdrop-blur-xs'>
      <Spinner className='size-6' />
      <span className='text-sm font-medium'>잠시만 기다려주세요</span>
    </div>
  );
}
