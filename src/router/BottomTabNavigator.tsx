import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import home from '@apps/home/pages/home';
import profile from '@apps/home/pages/profile';
import settings from '@apps/home/pages/settings';
import CustomTabBar from '@components/CustomTabBar';

export type BottomTabParamList = {
  Home: undefined;
  Profile: undefined;
  Settings: undefined;
};

const BottomTab = createBottomTabNavigator();

const screenOptions = { // начальная надстройка для навигации
  headerShown: false,
};

const BottomTabNavigator = () => {
  return (
    <BottomTab.Navigator 
    tabBar={CustomTabBar}
    screenOptions={screenOptions} >
      <BottomTab.Screen name="Home" component={home} />
      <BottomTab.Screen name="Profile" component={profile} />
      <BottomTab.Screen name="Settings" component={settings} />
    </BottomTab.Navigator>
  );
};

export default BottomTabNavigator;

