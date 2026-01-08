import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from '../apps/home/pages/Home';
import OrderDetails from '../apps/home/pages/OrderDetails';
import Chat from '../apps/Chat/pages/Chat';
import { Order } from '../apps/home/data/orders';

export type HomeStackParamList = {
  HomeMain: undefined;
  OrderDetails: { order: Order };
  Chat: { order: Order };
};

const Stack = createNativeStackNavigator<HomeStackParamList>();

const HomeStackNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="HomeMain" component={Home} />
      <Stack.Screen name="OrderDetails" component={OrderDetails} />
      <Stack.Screen
        name="Chat"
        component={Chat}
        options={{
          presentation: 'modal',
          animation: 'slide_from_bottom',
        }}
      />
    </Stack.Navigator>
  );
};

export default HomeStackNavigator;

