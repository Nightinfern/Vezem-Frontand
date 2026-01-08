import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Login, Register } from '../apps/auth/pages';

export type RootStackParamList = {
  Login: { setAuthenticated: (value: boolean) => void };
  Register: { email?: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

interface StackNavigatorProps {
  setAuthenticated: (value: boolean) => void;
}

const StackNavigator = ({ setAuthenticated }: StackNavigatorProps) => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: {
          backgroundColor: '#000000',
        },
      }}>
      <Stack.Screen name="Login">
        {(props) => <Login {...props} setAuthenticated={setAuthenticated} />}
      </Stack.Screen>
      <Stack.Screen name="Register" component={Register} />
    </Stack.Navigator>
  );
};

export default StackNavigator;
