interface UseRegisterHandlersProps {
  isFormValid: () => boolean;
  email: string;
  password: string;
  fullName: string;
  city: string;
  hasLicense: boolean;
  birthDate: string;
}

export const useRegisterHandlers = ({
  isFormValid,
  email,
  password,
  fullName,
  city,
  hasLicense,
  birthDate,
}: UseRegisterHandlersProps) => {
  const handleRegister = () => {
    if (isFormValid()) {
      console.log('Регистрация:', {
        email,
        password,
        fullName,
        city,
        hasLicense,
        birthDate,
      });
      // Логика регистрации
    }
  };

  return {
    handleRegister,
  };
};
