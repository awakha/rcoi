import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from '@/shared/api';
import { notificationsReducer } from '@/shared/lib';

export const createStore = () =>
  configureStore({
    reducer: { [baseApi.reducerPath]: baseApi.reducer, notifications: notificationsReducer },
    middleware: (getDefault) => getDefault().concat(baseApi.middleware),
  });
