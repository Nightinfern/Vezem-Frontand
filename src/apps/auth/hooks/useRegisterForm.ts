import { useState } from 'react';
import { isValidEmail } from './useEmailValidation';

export const useRegisterForm = (initialEmail?: string) => {
  const [email, setEmail] = useState(initialEmail || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [city, setCity] = useState('');
  const [isDriver, setIsDriver] = useState(false);
  const [hasLicense, setHasLicense] = useState(false);
  const [birthDate, setBirthDate] = useState('');
  const [carType, setCarType] = useState<'cargo' | 'passenger' | null>(null);
  const [capacity, setCapacity] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const isFormValid = (): boolean => {
    const baseValid =
      isValidEmail(email) &&
      password.length >= 6 &&
      password === confirmPassword &&
      fullName.trim().length > 0 &&
      city.trim().length > 0 &&
      birthDate.length === 10 &&
      acceptedTerms;

    if (!isDriver) {
      return baseValid;
    }

    // Для водителей требуются дополнительные поля
    return baseValid && hasLicense && carType !== null && capacity.trim().length > 0;
  };

  const handleDriverToggle = (value: boolean) => {
    setIsDriver(value);
    if (!value) {
      setHasLicense(false);
      setCarType(null);
      setCapacity('');
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    fullName,
    setFullName,
    city,
    setCity,
    isDriver,
    setIsDriver: handleDriverToggle,
    hasLicense,
    setHasLicense,
    birthDate,
    setBirthDate,
    carType,
    setCarType,
    capacity,
    setCapacity,
    acceptedTerms,
    setAcceptedTerms,
    isFormValid,
  };
};
