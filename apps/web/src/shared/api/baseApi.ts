import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

/** The single API client. Each feature adds its endpoints with `injectEndpoints`. */
export const baseApi = createApi({
  reducerPath: 'api',
  // Always same origin. The absolute form also works in the test environment.
  baseQuery: fetchBaseQuery({ baseUrl: new URL('/api', window.location.origin).href }),
  endpoints: () => ({}),
});
