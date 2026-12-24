'use client';

import { Toast } from 'radix-ui';
import { useDispatch, useSelector } from 'react-redux';
import { cn, notificationRemoved, selectNotifications } from '../lib';

export function Toaster() {
  const notifications = useSelector(selectNotifications);
  const dispatch = useDispatch();

  return (
    <Toast.Provider label="Сообщение" swipeDirection="down">
      {notifications.map(({ id, text, tone }) => (
        <Toast.Root
          key={id}
          type={tone === 'error' ? 'foreground' : 'background'}
          duration={tone === 'error' ? 8000 : 5000}
          onOpenChange={(isOpen) => !isOpen && dispatch(notificationRemoved(id))}
          className={cn(
            'animate-rise rounded-md p-4 shadow-lg',
            tone === 'error' ? 'bg-alert-fill text-white' : 'bg-selected text-on-selected',
          )}
        >
          <Toast.Description>{text}</Toast.Description>
        </Toast.Root>
      ))}
      <Toast.Viewport
        label="Сообщения ({hotkey})"
        className="fixed inset-x-4 bottom-6 z-50 mx-auto grid max-w-130 gap-2"
      />
    </Toast.Provider>
  );
}
