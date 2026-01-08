import { Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Order } from '../data/orders';

interface UseOrderDetailsProps {
  order: Order;
}

export const useOrderDetails = ({ order }: UseOrderDetailsProps) => {
  const insets = useSafeAreaInsets();

  // Высота таб бара: 64 (minHeight) + 24 (paddingVertical) + paddingBottom
  const tabBarHeight = 64 + 24 + (Platform.OS === 'ios' ? Math.max(insets.bottom, 28) : 65);
  const totalBottomPadding = tabBarHeight + 40;

  return {
    order,
    insets,
    totalBottomPadding,
  };
};
