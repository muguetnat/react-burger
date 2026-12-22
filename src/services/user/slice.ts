import { createSlice } from '@reduxjs/toolkit';
import { authApi } from '@services/auth/api.ts';

interface TUser {
  email: string;
  name: string;
  password?: string | undefined;
}

interface TUserSlice {
  user: TUser | null;
  isLoading: boolean;
  error: any;
  isAuthChecked: boolean;
}

const initialState: TUserSlice = {
  user: null,
  isLoading: false,
  error: null,
  isAuthChecked: false,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setIsAuthChecked: (state, action) => {
      state.isAuthChecked = action.payload;
    },
    setUser: (state, action) => {
      state.user = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(authApi.endpoints.login.matchFulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthChecked = true;
      })
      .addMatcher(authApi.endpoints.register.matchFulfilled, (state, action) => {
        state.user = action.payload;
        state.isAuthChecked = true;
      })
      .addMatcher(authApi.endpoints.getUser.matchFulfilled, (state, action) => {
        state.user = action.payload;
      })
      .addMatcher(authApi.endpoints.logout.matchFulfilled, (state) => {
        state.user = null;
      });
  },
  selectors: {
    selectIsLoading: (state) => state.isLoading,
    selectError: (state) => state.error,
    selectIsAuthChecked: (state) => state.isAuthChecked,
    selectUser: (state) => state.user,
  },
});

export const { setIsAuthChecked, setUser } = userSlice.actions;
export const { selectIsAuthChecked, selectError, selectIsLoading, selectUser } =
  userSlice.selectors;
