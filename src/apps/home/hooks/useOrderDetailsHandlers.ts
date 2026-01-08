import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../../router/HomeStackNavigator';
import { Order } from '../data/orders';

type OrderDetailsNavigationProp = NativeStackNavigationProp<
  HomeStackParamList,
  'OrderDetails'
>;

interface UseOrderDetailsHandlersProps {
  order: Order;
}

export const useOrderDetailsHandlers = ({ order }: UseOrderDetailsHandlersProps) => {
  const navigation = useNavigation<OrderDetailsNavigationProp>();

  const handleStartChat = () => {
    navigation.navigate('Chat', { order });
  };

  return {
    handleStartChat,
  };
};
