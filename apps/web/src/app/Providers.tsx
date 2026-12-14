import type { ReactNode } from 'react';
import { Provider } from 'react-redux';
import { ToastProvider } from '../shared/ui/Toast';
import { makeStore } from './store';

const store = makeStore();

export function Providers({ children }: { children: ReactNode }) {
  return (
    <Provider store={store}>
      <ToastProvider>{children}</ToastProvider>
    </Provider>
  );
}
