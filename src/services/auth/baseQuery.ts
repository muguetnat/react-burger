import { request } from './request.js';

import { type BaseQueryFn } from '@reduxjs/toolkit/query/react';
import type {
  TRequestError,
  TCustomBaseQueryArgs,
  TCustomBaseQueryError,
} from './types.ts';

export async function refreshToken() {
  const refreshData = await request('auth/token', {
    body: JSON.stringify({ token: localStorage.getItem('refreshToken') }),
  });

  localStorage.setItem('accessToken', refreshData.accessToken);
  localStorage.setItem('refreshToken', refreshData.refreshToken);

  return refreshData;
}

export async function fetchWithRefresh<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  try {
    return await request(endpoint, options);
  } catch (err) {
    const error = err as TRequestError;
    if (
      error.statusCode === 401 ||
      ((!error.statusCode || error.statusCode === 403) &&
        localStorage.getItem('refreshToken'))
    ) {
      const refreshData = await refreshToken();

      return request(endpoint, {
        ...options,
        headers: {
          ...options.headers,
          Authorization: refreshData.accessToken,
        },
      });
    } else {
      throw error;
    }
  }
}

export const baseQueryWithRefresh: BaseQueryFn<
  TCustomBaseQueryArgs,
  unknown,
  TCustomBaseQueryError
> = async (args) => {
  try {
    const { url, method = 'GET', ...rest } = args;
    const token = localStorage.getItem('accessToken');

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (token) {
      headers.Authorizations = token;
    }

    const options = {
      method,
      headers,
      ...rest,
    };

    const data = await fetchWithRefresh(url, options);
    return { data };
  } catch (err) {
    const error = err as TRequestError;
    return {
      error: {
        status: error.status,
        data: error.data ?? { message: error.message },
      },
    };
  }
};
