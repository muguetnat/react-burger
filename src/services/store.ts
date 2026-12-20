import { combineSlices, configureStore as createStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';

import { ingredientsApi } from './api.ts';
import { constructorSlice } from './constructor/constructor-slice.ts';
import { orderSlice } from './constructor/order-slice.ts';
import { ingredientsSlice } from './ingredients/slice.ts';
import { authApi } from './auth/api.ts';
import { userSlice } from './user/slice.ts';
import { userApi } from './user/api.ts';

const rootReducer = combineSlices(
  authApi,
  ingredientsApi,
  ingredientsSlice,
  constructorSlice,
  orderSlice,
  userSlice,
  userApi
);

export const configureStore = () => {
  return createStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) => {
      return getDefaultMiddleware()
        .concat(ingredientsApi.middleware)
        .concat(authApi.middleware)
        .concat(userApi.middleware);
    },
    devTools: import.meta.env.DEV,
  });
};

export type AppStore = ReturnType<typeof configureStore>;

export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];

export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
