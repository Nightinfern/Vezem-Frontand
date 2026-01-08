import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../../router/HomeStackNavigator';
import { Order } from '../data/orders';

type HomeNavigationProp = NativeStackNavigationProp<HomeStackParamList, 'HomeMain'>;

export const useHomeHandlers = () => {
  const navigation = useNavigation<HomeNavigationProp>();

  const handleOrderPress = (order: Order) => {
    navigation.navigate('OrderDetails', { order });
  };

  return {
    handleOrderPress,
  };
};
