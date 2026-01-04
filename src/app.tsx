import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import StackNavigator from '@router/StackNavigator';

const app = () => {
  return (
    <NavigationContainer>
      <StackNavigator />
    </NavigationContainer>
  );
};

export default app;

