import { useState } from 'react';
import { isValidEmail } from './useEmailValidation';

export const useLoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const isFormValid = (): boolean => {
    return isValidEmail(email) && password.length >= 6 && acceptedTerms;
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    acceptedTerms,
    setAcceptedTerms,
    isFormValid,
  };
};
