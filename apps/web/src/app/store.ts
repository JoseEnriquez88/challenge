import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from '../shared/api/baseApi';

/** A factory, so each test gets an empty store. */
export function makeStore() {
  return configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(baseApi.middleware),
  });
}
