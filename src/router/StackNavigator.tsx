import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import login from '@apps/auth/pages/login';
import registration from '@apps/auth/pages/registration';
import onborder from '@apps/auth/pages/onborder';

export type StackParamList = {
  Login: undefined;
  Registration: undefined;
  Onboarding: undefined;
};

const Stack = createNativeStackNavigator<StackParamList>();

const StackNavigator = () => {
  return (
    <Stack.Navigator // начальная надстройка для навигации
      initialRouteName="Onboarding"
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="Onboarding" component={onborder} />
      <Stack.Screen name="Login" component={login} />
      <Stack.Screen name="Registration" component={registration} />
    </Stack.Navigator>
  );
};

export default StackNavigator;

