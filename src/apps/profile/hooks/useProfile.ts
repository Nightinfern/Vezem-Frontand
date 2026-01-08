import { useState } from 'react';
import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const useProfile = () => {
  const insets = useSafeAreaInsets();
  const [rating, setRating] = useState(4.5);
  const [isDriver, setIsDriver] = useState(false);

  const bottomMargin =
    Platform.OS === 'ios' ? Math.max(insets.bottom, 28) + 60 : 65 + 60;

  return {
    rating,
    setRating,
    isDriver,
    setIsDriver,
    bottomMargin,
  };
};
