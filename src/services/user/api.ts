import { createApi } from '@reduxjs/toolkit/query/react';

import { baseQueryWithRefresh } from '@services/auth/baseQuery.ts';
export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: baseQueryWithRefresh,
  endpoints: (builder) => ({
    updateUser: builder.mutation({
      query: (credentials) => ({
        url: 'auth/user',
        method: 'PATCH',
        body: JSON.stringify(credentials),
      }),
    }),
  }),
});

export const { useUpdateUserMutation } = userApi;
