import { createApi } from '@reduxjs/toolkit/query/react';
import type {
  TAuthResponse,
  TLoginRequest,
  TRegisterRequest,
  TResetResponse,
  TUser,
  TUserResponse,
} from './types.ts';

import { baseQueryWithRefresh } from './baseQuery.ts';
export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: baseQueryWithRefresh,
  endpoints: (builder) => ({
    login: builder.mutation<TUser, TLoginRequest>({
      query: (credentials) => ({
        url: 'auth/login',
        method: 'POST',
        body: JSON.stringify(credentials),
      }),
      transformResponse: (response: TAuthResponse) => {
        localStorage.setItem('accessToken', response.accessToken);
        localStorage.setItem('refreshToken', response.refreshToken);
        return response.user;
      },
    }),

    register: builder.mutation<TUser, TRegisterRequest>({
      query: (credentials) => ({
        url: 'auth/register',
        method: 'POST',
        body: JSON.stringify(credentials),
      }),
      transformResponse: (response: TAuthResponse) => {
        if (response.accessToken) {
          localStorage.setItem('accessToken', response.accessToken);
          localStorage.setItem('refreshToken', response.refreshToken);
        }
        return response.user;
      },
    }),

    getUser: builder.query<TUser, void>({
      query: () => ({
        url: 'auth/user',
        method: 'GET',
      }),
      transformResponse: (response: TUserResponse) => response.user,
    }),

    logout: builder.mutation<null, void>({
      query: () => ({
        url: 'auth/logout',
        method: 'POST',
        body: JSON.stringify({ token: localStorage.getItem('refreshToken') }),
      }),
      transformResponse: () => {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        return null;
      },
    }),
    passwordResetReset: builder.mutation<
      TResetResponse,
      { password: string; token: string }
    >({
      query: ({ password, token }) => ({
        url: 'password-reset/reset',
        method: 'POST',
        body: JSON.stringify({ password, token }),
      }),
    }),
    passwordReset: builder.mutation<TResetResponse, { email: string }>({
      query: (email) => ({
        url: 'password-reset',
        method: 'POST',
        body: JSON.stringify(email),
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  usePasswordResetMutation,
  usePasswordResetResetMutation,
  useGetUserQuery,
} = authApi;
