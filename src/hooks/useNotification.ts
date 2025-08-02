import { useState, useEffect } from 'react';

export function useNotification() {
  const [permission, setPermission] = useState(Notification.permission);

  useEffect(() => {
    if (permission === 'default') {
      Notification.requestPermission().then((perm) => setPermission(perm));
    }
  }, [permission]);

  const notify = (title: string, options?: NotificationOptions) => {
    if (permission === 'granted') {
      new Notification(title, options);
    }
  };

  return { notify };
}