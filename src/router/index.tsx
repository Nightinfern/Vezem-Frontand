import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import StackNavigator from './StackNavigator';
import MainStackNavigator from './MainStackNavigator';

const RootNavigator = () => {
  const [isAuthenticated, setAuthenticated] = useState(false);

  return (
    <NavigationContainer>
      {isAuthenticated ? (
        <MainStackNavigator />
      ) : (
        <StackNavigator setAuthenticated={setAuthenticated} />
      )}
    </NavigationContainer>
  );
};

export default RootNavigator;
