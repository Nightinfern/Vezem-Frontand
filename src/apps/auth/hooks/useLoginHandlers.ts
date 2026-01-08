import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../router/StackNavigator';

type LoginNavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface UseLoginHandlersProps {
  email: string;
  isFormValid: () => boolean;
  setAuthenticated: (value: boolean) => void;
}

export const useLoginHandlers = ({
  email,
  isFormValid,
  setAuthenticated,
}: UseLoginHandlersProps) => {
  const navigation = useNavigation<LoginNavigationProp>();

  const handleLogin = () => {
    if (isFormValid()) {
      setAuthenticated(true);
    }
  };

  const handleForgotPassword = () => {
    // Логика восстановления пароля
    console.log('Восстановление пароля');
  };

  const handleRegister = () => {
    navigation.navigate('Register', { email });
  };

  return {
    handleLogin,
    handleForgotPassword,
    handleRegister,
  };
};
