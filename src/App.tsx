import { RouterProvider } from 'react-router-dom';
import { router } from '@/lib/router';
import { CartProvider } from './features/cart/contexts/cart-context';

function App() {
  return (
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  );
}

export default App;
