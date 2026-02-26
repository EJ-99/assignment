import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CreditCardAddButton() {
  const navigate = useNavigate();
  return (
    <button
      onClick={() => navigate('/order/add-card')}
      aria-label='새로운 카드 등록'
      className='flex justify-center items-center w-55 h-36 p-3 rounded-sm bg-[#e5e5e5] hover:bg-[#e5e5e5]/80 focus:hover:bg-[#e5e5e5]/80'
    >
      <Plus className='text-[#575757] size-8' />
    </button>
  );
}
