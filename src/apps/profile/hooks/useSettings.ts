import { useState } from 'react';

export const useSettings = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  return {
    notificationsEnabled,
    setNotificationsEnabled,
  };
};
