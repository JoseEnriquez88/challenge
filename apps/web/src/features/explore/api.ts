import {
  type ImageFiltersResponse,
  imageFiltersResponseSchema,
  imageSchema,
  type ImageSearchResponse,
  imageSearchResponseSchema,
  type NasaImage,
} from '@orbita/contracts';
import { baseApi } from '../../shared/api/baseApi';

/** NASA can take a while, and the API retries once. */
const SEARCH_TIMEOUT_MS = 30_000;

export const exploreApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    searchImages: build.query<ImageSearchResponse, string>({
      // The argument is the query string, already validated.
      query: (search) => ({ url: `images/search?${search}`, timeout: SEARCH_TIMEOUT_MS }),
      transformResponse: (response) => imageSearchResponseSchema.parse(response),
      providesTags: (result) =>
        result?.items.map((image) => ({ type: 'Image' as const, id: image.id })) ?? [],
    }),
    getImage: build.query<NasaImage, string>({
      query: (id) => `images/${encodeURIComponent(id)}`,
      transformResponse: (response) => imageSchema.parse(response),
      providesTags: (_result, _error, id) => [{ type: 'Image', id }],
    }),
    getImageFilters: build.query<ImageFiltersResponse, void>({
      query: () => 'images/filters',
      transformResponse: (response) => imageFiltersResponseSchema.parse(response),
    }),
  }),
});

export const { useSearchImagesQuery, useGetImageQuery, useGetImageFiltersQuery } = exploreApi;
