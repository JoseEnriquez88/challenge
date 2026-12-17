import { createBrowserRouter } from 'react-router';
import { GuestOnly, RequireAuth } from '../features/auth';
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
            path: 'explorar',
            lazy: async () => ({ Component: (await import('../pages/ExplorePage')).default }),
          },
          {
            path: 'imagenes/:id',
            lazy: async () => ({ Component: (await import('../pages/ImagePage')).default }),
          },
          {
            path: 'comparar',
            lazy: async () => ({ Component: (await import('../pages/ComparePage')).default }),
          },
          {
            // Login and registration are not for someone who is already signed in.
            Component: GuestOnly,
            children: [
              {
                path: 'login',
                lazy: async () => ({ Component: (await import('../pages/LoginPage')).default }),
              },
              {
                path: 'registro',
                lazy: async () => ({ Component: (await import('../pages/RegisterPage')).default }),
              },
            ],
          },
          {
            // Everything that needs a session goes under this route.
            Component: RequireAuth,
            children: [
              {
                path: 'cuenta',
                lazy: async () => ({ Component: (await import('../pages/AccountPage')).default }),
              },
              {
                path: 'colecciones',
                lazy: async () => ({
                  Component: (await import('../pages/CollectionsPage')).default,
                }),
              },
              {
                path: 'etiquetas',
                lazy: async () => ({ Component: (await import('../pages/TagsPage')).default }),
              },
              {
                path: 'colecciones/:id',
                lazy: async () => ({
                  Component: (await import('../pages/CollectionPage')).default,
                }),
              },
            ],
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
