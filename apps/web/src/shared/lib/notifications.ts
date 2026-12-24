'use client';

import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';
import { useCallback } from 'react';
import { useDispatch } from 'react-redux';

export interface Notification {
  id: string;
  text: string;
  tone: 'info' | 'error';
}

const slice = createSlice({
  name: 'notifications',
  initialState: [] as Notification[],
  reducers: {
    added: {
      reducer: (state, { payload }: PayloadAction<Notification>) => {
        state.push(payload);
      },
      prepare: (text: string, tone: Notification['tone']) => ({
        payload: { id: nanoid(), text, tone },
      }),
    },
    removed: (state, { payload }: PayloadAction<string>) =>
      state.filter(({ id }) => id !== payload),
  },
  selectors: { selectNotifications: (state) => state },
});

export const notificationsReducer = slice.reducer;
export const { added: notificationAdded, removed: notificationRemoved } = slice.actions;
export const { selectNotifications } = slice.selectors;

/** Показывает короткое сообщение внизу экрана */
export function useNotify() {
  const dispatch = useDispatch();
  return useCallback(
    (text: string, tone: Notification['tone'] = 'info') => {
      dispatch(notificationAdded(text, tone));
    },
    [dispatch],
  );
}
