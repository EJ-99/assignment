import type { ReactNode } from 'react';

export default function MobileContainer({ children }: { children: ReactNode }) {
  return (
    <div className='min-h-screen w-full max-w-[480px] mx-auto bg-white shadow-lg'>
      <div className='relative w-full h-full min-h-screen'>{children}</div>
    </div>
  );
}
