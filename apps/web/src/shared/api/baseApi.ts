import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithReauth } from './baseQuery';

/** The single API client. Each feature adds its endpoints with `injectEndpoints`. */
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  /** `Image` is shared: explore reads images and collections changes which ones hold them. */
  tagTypes: ['Image', 'Collection'],
  endpoints: () => ({}),
});
