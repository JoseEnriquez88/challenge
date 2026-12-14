import { createBrowserRouter } from 'react-router';
import { Spinner } from '../shared/ui/Spinner';
import { Layout } from './Layout';
import { RouteError } from './RouteError';

export const router = createBrowserRouter([
  {
    Component: Layout,
    HydrateFallback: Spinner,
    children: [
      {
        ErrorBoundary: RouteError,
        children: [
          // Each page downloads only its own code.
          {
            index: true,
            lazy: async () => ({ Component: (await import('../pages/HomePage')).default }),
          },
          {
            path: '*',
            lazy: async () => ({ Component: (await import('../pages/NotFoundPage')).default }),
          },
        ],
      },
    ],
  },
]);
