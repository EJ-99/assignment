import { Navigate, Outlet } from 'react-router';
import { useOrderStore } from '../store/order-store';

export default function OrderGuard() {
  const orderType = useOrderStore((state) => state.orderType);

  if (!orderType) {
    return <Navigate to='/?error=no-order' replace />;
  }
  return <Outlet />;
}
