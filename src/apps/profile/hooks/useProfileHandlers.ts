import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Alert } from 'react-native';
import { ProfileStackParamList } from '../../../router/ProfileStackNavigator';
import { MainStackParamList } from '../../../router/MainStackNavigator';

type ProfileNavigationProp = NativeStackNavigationProp<ProfileStackParamList>;
type MainNavigationProp = NativeStackNavigationProp<MainStackParamList>;

interface UseProfileHandlersProps {
  setIsDriver: (value: boolean) => void;
}

export const useProfileHandlers = ({
  setIsDriver,
}: UseProfileHandlersProps) => {
  const profileNavigation = useNavigation<ProfileNavigationProp>();

  const handleRatingChange = (newRating: number) => {
    // Логика изменения рейтинга
  };

  const handleBecomeDriver = () => {
    setIsDriver(true);
    console.log('Стать водителем');
  };

  const handleHistory = () => {
    profileNavigation.navigate('TripHistory');
  };

  const handleDocuments = () => {
    profileNavigation.navigate('Documents');
  };

  const handleSupport = () => {
    const parentNav = profileNavigation.getParent<MainNavigationProp>();
    if (parentNav) {
      parentNav.navigate('SupportChat');
    }
  };

  const handleSettings = () => {
    profileNavigation.navigate('Settings');
  };

  const handleLogout = () => {
    Alert.alert('Выход', 'Вы уверены, что хотите выйти?', [
      { text: 'Отмена', style: 'cancel' },
      {
        text: 'Выйти',
        style: 'destructive',
        onPress: () => {
          console.log('Выход из аккаунта');
          // Логика выхода
        },
      },
    ]);
  };

  return {
    handleRatingChange,
    handleBecomeDriver,
    handleHistory,
    handleDocuments,
    handleSupport,
    handleSettings,
    handleLogout,
  };
};
