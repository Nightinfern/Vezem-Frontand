import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Profile from '../apps/profile/pages/Profile';
import Documents from '../apps/profile/pages/Documents';
import TripHistory from '../apps/profile/pages/TripHistory';
import Settings from '../apps/profile/pages/Settings';

export type ProfileStackParamList = {
  ProfileMain: undefined;
  Documents: undefined;
  TripHistory: undefined;
  Settings: undefined;
};

const Stack = createNativeStackNavigator<ProfileStackParamList>();

const ProfileStackNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="ProfileMain" component={Profile} />
      <Stack.Screen name="Documents" component={Documents} />
      <Stack.Screen name="TripHistory" component={TripHistory} />
      <Stack.Screen name="Settings" component={Settings} />
    </Stack.Navigator>
  );
};

export default ProfileStackNavigator;

