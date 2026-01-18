import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { EmailInput } from '../../../components/EmailInput';
import { PasswordInput } from '../../../components/PasswordInput';
import { CheckboxInput } from '../../../components/CheckboxInput';
import { useLoginForm, useLoginHandlers } from '../hooks';
import VezemLogo from '../../../assets/svg/vezem-logo-taxi-large.svg';

interface LoginProps {
  setAuthenticated: (value: boolean) => void;
}

const Login = ({ setAuthenticated }: LoginProps) => {
  const insets = useSafeAreaInsets();
  const {
    email,
    setEmail,
    password,
    setPassword,
    acceptedTerms,
    setAcceptedTerms,
    isFormValid,
  } = useLoginForm();

  const { handleLogin, handleForgotPassword, handleRegister } = useLoginHandlers({
    email,
    isFormValid,
    setAuthenticated,
  });

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.logoContainer}>
          <VezemLogo width={300} height={100} />
        </View>
        <View style={styles.header}>
          <Text style={styles.title}>Вход</Text>
          <Text style={styles.subtitle}>
            Введите email и пароль для входа в аккаунт
          </Text>
        </View>
        <View style={styles.content}>
          <EmailInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
          />
          <View style={styles.inputWrapper}>
            <PasswordInput
              value={password}
              onChangeText={setPassword}
              placeholder="Пароль"
            />
          </View>
          <View style={styles.linksContainer}>
            <TouchableOpacity
              onPress={handleForgotPassword}
              activeOpacity={0.7}>
              <Text style={styles.linkText}>Восстановить пароль</Text>
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity
              onPress={handleRegister}
              activeOpacity={0.7}>
              <Text style={styles.linkText}>Создать учетную запись</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={[styles.button, isFormValid() && styles.buttonActive]}
            onPress={handleLogin}
            disabled={!isFormValid()}>
            <Text
              style={[
                styles.buttonText,
                isFormValid() && styles.buttonTextActive,
              ]}>
              Войти
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 20) }]}>
        <View style={styles.footerCheckboxWrapper}>
          <CheckboxInput
            value={acceptedTerms}
            onValueChange={setAcceptedTerms}
            label=""
          />
        </View>
        <View style={styles.termsTextContainer}>
          <Text style={styles.termsText}>
            Нажимая кнопку «Войти», Вы принимаете{' '}
          </Text>
          <TouchableOpacity onPress={() => console.log('Пользовательское соглашение')}>
            <Text style={styles.termsLink}>Пользовательское соглашение</Text>
          </TouchableOpacity>
          <Text style={styles.termsText}> и </Text>
          <TouchableOpacity onPress={() => console.log('Политика конфиденциальности')}>
            <Text style={styles.termsLink}>Политику конфиденциальности</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 22,
    paddingTop: 40,
    paddingBottom: 20,
  },
  logoContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
    marginTop: 20,
  },
  header: {
    marginBottom: 40,
  },
  title: {
    color: '#1A1A1A',
    fontWeight: '700',
    fontSize: 31,
    marginBottom: 12,
    lineHeight: 38,
  },
  subtitle: {
    color: '#666666',
    fontSize: 17,
    lineHeight: 24,
  },
  content: {
    width: '100%',
  },
  inputWrapper: {
    marginTop: 16,
  },
  checkboxWrapper: {
    marginTop: 20,
    marginBottom: 8,
  },
  button: {
    backgroundColor: '#F5F5F5',
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  buttonActive: {
    backgroundColor: '#FFDB4D',
    borderColor: '#FFDB4D',
    shadowColor: '#FFDB4D',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  buttonText: {
    color: '#9CA3AF',
    fontSize: 17,
    fontWeight: '600',
  },
  buttonTextActive: {
    color: '#1A1A1A',
  },
  linksContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
    gap: 12,
  },
  linkText: {
    color: '#666666',
    fontSize: 15,
    fontWeight: '500',
  },
  divider: {
    width: 1,
    height: 16,
    backgroundColor: '#E0E0E0',
  },
  footer: {
    paddingHorizontal: 22,
    paddingTop: 10,
    bottom: 30,
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F5F5F5',
  },
  footerCheckboxWrapper: {
    marginTop: 0,
    marginBottom: 0,
  },
  termsTextContainer: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginLeft: 8,
  },
  termsText: {
    fontSize: 18,
    color: '#666666',
    lineHeight: 23,
  },
  termsLink: {
    fontSize: 18,
    color: '#000000',
    textDecorationLine: 'underline',
    lineHeight: 23,
  },
});

export default Login;
