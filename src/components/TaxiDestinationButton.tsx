import React from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

type TaxiDestinationButtonProps = {
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
};

const TaxiDestinationButton = ({
  value,
  onChangeText,
  placeholder = 'Куда поедем?',
}: TaxiDestinationButtonProps) => {
  return (
    <View style={styles.button}>
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 17,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  input: {
    fontSize: 22,
    fontWeight: '400',
    color: '#111827',
    padding: 0,
  },
});

export default TaxiDestinationButton;
