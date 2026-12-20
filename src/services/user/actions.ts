import { createAsyncThunk } from '@reduxjs/toolkit';
import { authApi } from '@services/auth/api.ts';
import { setUser, setIsAuthChecked } from './slice.js';

export const checkUserAuth = createAsyncThunk(
  'user/checkUserAuth',
  async (_, { dispatch }) => {
    try {
      if (!!localStorage.getItem('accessToken')) {
        const response = await dispatch(
          authApi.endpoints.getUser.initiate(undefined, {
            forceRefetch: true,
          })
        ).unwrap();
        dispatch(setUser(response));
      }
    } finally {
      dispatch(setIsAuthChecked(true));
    }
  }
);
