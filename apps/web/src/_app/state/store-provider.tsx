'use client';

import { type ReactNode, useState } from 'react';
import { Provider } from 'react-redux';
import { createStore } from './store';

/** Своё хранилище на каждого посетителя: на сервере данные людей не смешиваются */
export function StoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(createStore);
  return <Provider store={store}>{children}</Provider>;
}
