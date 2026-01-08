import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ChatList from '../apps/Chat/pages/ChatList';
import Chat from '../apps/Chat/pages/Chat';
import { Order } from '../apps/home/data/orders';

export type ChatStackParamList = {
  ChatList: undefined;
  Chat: { order: Order };
};

const Stack = createNativeStackNavigator<ChatStackParamList>();

const ChatStackNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="ChatList" component={ChatList} />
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

export default ChatStackNavigator;

