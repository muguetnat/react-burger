import { createApi } from '@reduxjs/toolkit/query/react';

import type { TIngredientsResponse, TOrderRequest, TOrderResponse } from './types';
import type { TIngredient } from '@/utils/types';
import { baseQueryWithRefresh } from '@services/auth/baseQuery.ts';

export const ingredientsApi = createApi({
  reducerPath: 'ingredientsApi',
  tagTypes: ['INGREDIENTS'],
  baseQuery: baseQueryWithRefresh,
  endpoints: (builder) => ({
    getIngredients: builder.query<TIngredient[], void>({
      query: () => ({
        url: 'ingredients',
      }),
      transformResponse: (response: TIngredientsResponse) => {
        return response.data.map((item) => ({ ...item, counter: 0 }));
      },
      providesTags: ['INGREDIENTS'],
    }),
    orders: builder.mutation<TOrderResponse, TOrderRequest>({
      query: (ingredients) => ({
        url: `orders`,
        method: 'POST',
        body: JSON.stringify(ingredients),
      }),
      invalidatesTags: ['INGREDIENTS'],
    }),
  }),
});

export const { useGetIngredientsQuery, useOrdersMutation } = ingredientsApi;
