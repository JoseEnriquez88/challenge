import {
  type Exhibition,
  type ExhibitionDraft,
  exhibitionDraftSchema,
  exhibitionSchema,
  type PublicExhibition,
  publicExhibitionSchema,
  type PublishExhibitionRequest,
} from '@orbita/contracts';
import { baseApi } from '../../shared/api/baseApi';

const url = (collectionId: string) =>
  `collections/${encodeURIComponent(collectionId)}/exhibition`;

const exhibitionApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** `null` means nothing is published, which is not an error. */
    getExhibition: build.query<Exhibition | null, string>({
      async queryFn(collectionId, _api, _extra, baseQuery) {
        const result = await baseQuery(url(collectionId));
        if (result.error) {
          return result.error.status === 404 ? { data: null } : { error: result.error };
        }
        return { data: exhibitionSchema.parse(result.data) };
      },
      providesTags: ['Exhibition'],
    }),
    /** `null` when the address does not exist or was withdrawn. */
    getPublicExhibition: build.query<PublicExhibition | null, string>({
      async queryFn(slug, _api, _extra, baseQuery) {
        const result = await baseQuery(`exhibitions/${encodeURIComponent(slug)}`);
        if (result.error) {
          return result.error.status === 404 ? { data: null } : { error: result.error };
        }
        return { data: publicExhibitionSchema.parse(result.data) };
      },
      providesTags: ['Exhibition'],
    }),
    proposeExhibition: build.mutation<ExhibitionDraft, string>({
      query: (collectionId) => ({ url: `${url(collectionId)}/draft`, method: 'POST' }),
      transformResponse: (response) => exhibitionDraftSchema.parse(response),
    }),
    publishExhibition: build.mutation<
      Exhibition,
      { collectionId: string; body: PublishExhibitionRequest }
    >({
      query: ({ collectionId, body }) => ({ url: url(collectionId), method: 'POST', body }),
      transformResponse: (response) => exhibitionSchema.parse(response),
      invalidatesTags: ['Exhibition'],
    }),
    withdrawExhibition: build.mutation<void, string>({
      query: (collectionId) => ({ url: url(collectionId), method: 'DELETE' }),
      invalidatesTags: ['Exhibition'],
    }),
  }),
});

export const {
  useGetExhibitionQuery,
  useGetPublicExhibitionQuery,
  useProposeExhibitionMutation,
  usePublishExhibitionMutation,
  useWithdrawExhibitionMutation,
} = exhibitionApi;
