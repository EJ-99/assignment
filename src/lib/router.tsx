import MobileContainer from '@/components/layout/mobile-container';
import RootLayout from '@/components/layout/root_layout';
import Loading from '@/components/loading';
import NotFound from '@/components/not-found';
import OrderGuard from '@/features/order/components/order-guard';
import { createBrowserRouter } from 'react-router-dom';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: (
      <MobileContainer>
        <NotFound />
      </MobileContainer>
    ),
    hydrateFallbackElement: (
      <MobileContainer>
        <Loading />
      </MobileContainer>
    ),
    children: [
      {
        index: true,
        lazy: async () => {
          const page = await import('@/routes/page');
          return { Component: page.default };
        },
      },
      {
        path: 'product',
        lazy: async () => {
          const page = await import('@/routes/page');
          return { Component: page.default };
        },
      },
      {
        path: 'product/:id',
        lazy: async () => {
          const page = await import('@/routes/product/[id]/page');
          return { Component: page.default };
        },
      },
      {
        path: 'cart',
        lazy: async () => {
          const page = await import('@/routes/cart/page');
          return { Component: page.default };
        },
      },
      {
        path: 'order',
        element: <OrderGuard />,
        children: [
          {
            index: true,
            lazy: async () => {
              const page = await import('@/routes/order/page');
              return { Component: page.default };
            },
          },
          {
            path: 'add-card',
            lazy: async () => {
              const page = await import('@/routes/order/add-card/page');
              return { Component: page.default };
            },
          },
          {
            path: 'success',
            lazy: async () => {
              const page = await import('@/routes/order/success/page');
              return { Component: page.default };
            },
          },
        ],
      },
    ],
  },
]);
