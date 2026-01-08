import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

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
        placeholderTextColor="#999"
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
    borderColor: '#000000',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 20,
    fontSize: 16,
    color: '#1A1A1A',
    backgroundColor: '#FFFFFF',
  },
  unit: {
    marginLeft: 12,
    fontSize: 16,
    color: '#666666',
    minWidth: 40,
  },
});

