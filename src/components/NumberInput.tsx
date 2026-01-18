import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

interface NumberInputProps {
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  unit?: string;
}

export const NumberInput: React.FC<NumberInputProps> = ({
  value,
  onChangeText,
  placeholder = '',
  unit = '',
}) => {
  const handleChangeText = (text: string) => {
    // Разрешаем только цифры
    const cleaned = text.replace(/\D/g, '');
    if (onChangeText) {
      onChangeText(cleaned);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={value}
        onChangeText={handleChangeText}
        keyboardType="number-pad"
      />
      {unit && <Text style={styles.unit}>{unit}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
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
  unit: {
    marginLeft: 12,
    fontSize: 16,
    color: '#666666',
    minWidth: 40,
  },
});

