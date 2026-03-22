import { useNavigate } from 'react-router';
import Header from '@/components/layout/header';
import CartContent from '@/features/cart/components/cart-content';

export default function CartPage() {
  const navigate = useNavigate();
  return (
    <>
      <Header back={true} onBackClick={() => navigate(-1)} />
      <CartContent />
    </>
  );
}
