import React, { useState } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

interface DateInputProps {
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
}

export const DateInput: React.FC<DateInputProps> = ({
  value,
  onChangeText,
  placeholder = 'dd.mm.yyyy',
}) => {
  const formatDate = (text: string): string => {
    // Удаляем все нецифровые символы
    const cleaned = text.replace(/\D/g, '');

    // Ограничиваем до 8 цифр
    const digits = cleaned.substring(0, 8);

    // Форматируем как dd.mm.yyyy
    if (digits.length === 0) return '';
    if (digits.length <= 2) return digits;
    if (digits.length <= 4) {
      return digits.substring(0, 2) + '.' + digits.substring(2);
    }
    return (
      digits.substring(0, 2) +
      '.' +
      digits.substring(2, 4) +
      '.' +
      digits.substring(4)
    );
  };

  const handleChangeText = (text: string) => {
    const formatted = formatDate(text);

    if (onChangeText) {
      onChangeText(formatted);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={value ? formatDate(value) : ''}
        onChangeText={handleChangeText}
        keyboardType="number-pad"
        maxLength={10} // dd.mm.yyyy
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 14,
    fontSize: 16,
    color: '#111827',
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
});

