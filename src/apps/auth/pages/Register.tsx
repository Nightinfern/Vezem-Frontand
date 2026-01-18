import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRoute, RouteProp } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootStackParamList } from '../../../router/StackNavigator';
import { EmailInput } from '../../../components/EmailInput';
import { PasswordInput } from '../../../components/PasswordInput';
import { TextInput } from '../../../components/TextInput';
import { DateInput } from '../../../components/DateInput';
import { CheckboxInput } from '../../../components/CheckboxInput';
import { RadioButton } from '../../../components/RadioButton';
import { NumberInput } from '../../../components/NumberInput';
import { useRegisterForm, useRegisterHandlers } from '../hooks';

type RegisterRouteProp = RouteProp<RootStackParamList, 'Register'>;

const Register = () => {
  const route = useRoute<RegisterRouteProp>();
  const insets = useSafeAreaInsets();
  const { email: initialEmail } = route.params || {};

  const {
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
    setIsDriver,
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
  } = useRegisterForm(initialEmail);

  const { handleRegister } = useRegisterHandlers({
    isFormValid,
    email,
    password,
    fullName,
    city,
    hasLicense,
    birthDate,
  });

  return (
    <View style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Регистрация</Text>
          <Text style={styles.subtitle}>
            Заполните данные для создания аккаунта
          </Text>
        </View>
        <View style={styles.content}>
          <EmailInput
            value={email}
            onChangeText={setEmail}
            placeholder="Email"
            editable={!initialEmail}
          />
          <View style={styles.inputWrapper}>
            <PasswordInput
              value={password}
              onChangeText={setPassword}
              placeholder="Пароль"
            />
          </View>
          <View style={styles.inputWrapper}>
            <PasswordInput
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Подтвердите пароль"
            />
          </View>
          <View style={styles.inputWrapper}>
            <TextInput
              value={fullName}
              onChangeText={setFullName}
              placeholder="ФИО"
            />
          </View>
          <View style={styles.inputWrapper}>
            <TextInput
              value={city}
              onChangeText={setCity}
              placeholder="Город"
            />
          </View>
          <View style={styles.inputWrapper}>
            <DateInput
              value={birthDate}
              onChangeText={setBirthDate}
              placeholder="Дата рождения (dd.mm.yyyy)"
            />
          </View>
        <View style={styles.checkboxWrapper}>
          <CheckboxInput
            value={isDriver}
            onValueChange={setIsDriver}
            label="Я водитель"
          />
        </View>
          {isDriver && (
            <>
              <View style={styles.checkboxWrapper}>
                <CheckboxInput
                  value={hasLicense}
                  onValueChange={setHasLicense}
                  label="Наличие прав"
                />
              </View>
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Тип машины</Text>
                <View style={styles.radioGroup}>
                  <RadioButton
                    value={carType === 'cargo'}
                    onValueChange={() => setCarType(carType === 'cargo' ? null : 'cargo')}
                    label="Грузовая"
                  />
                  <RadioButton
                    value={carType === 'passenger'}
                    onValueChange={() => setCarType(carType === 'passenger' ? null : 'passenger')}
                    label="Легковая"
                  />
                </View>
              </View>
              {carType && (
                <View style={styles.inputWrapper}>
                  <NumberInput
                    value={capacity}
                    onChangeText={setCapacity}
                    placeholder="Вместимость"
                    unit={carType === 'cargo' ? 'кг' : 'чел.'}
                  />
                </View>
              )}
            </>
          )}
          <TouchableOpacity
            style={[styles.button, isFormValid() && styles.buttonActive]}
            onPress={handleRegister}
            disabled={!isFormValid()}>
            <Text
              style={[
                styles.buttonText,
                isFormValid() && styles.buttonTextActive,
              ]}>
              Зарегистрироваться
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
            Нажимая кнопку «Зарегистрироваться», Вы принимаете{' '}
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
    paddingTop: 100,
    paddingBottom: 20,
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
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  radioGroup: {
    marginTop: 8,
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
  footer: {
    paddingHorizontal: 22,
    paddingTop: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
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

export default Register;
