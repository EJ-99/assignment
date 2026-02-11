import MobileContainer from '@/components/layout/mobile_container';
import RootLayout from '@/components/layout/root_layout';
import Loading from '@/components/Loading';
import { createBrowserRouter } from 'react-router-dom';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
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
        lazy: async () => {
          const page = await import('@/routes/order/page');
          return { Component: page.default };
        },
      },
      {
        path: 'order/add-card',
        lazy: async () => {
          const page = await import('@/routes/order/add-card/page');
          return { Component: page.default };
        },
      },
      {
        path: 'order/success',
        lazy: async () => {
          const page = await import('@/routes/order/success/page');
          return { Component: page.default };
        },
      },
    ],
  },
]);
