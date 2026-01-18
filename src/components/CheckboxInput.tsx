import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Path } from 'react-native-svg';

interface CheckboxInputProps {
  value?: boolean;
  onValueChange?: (value: boolean) => void;
  label?: string;
}

const CheckIcon = () => (
  <Svg width={16} height={16} viewBox="0 0 24 24" fill="none">
    <Path
      d="M20 6L9 17l-5-5"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export const CheckboxInput: React.FC<CheckboxInputProps> = ({
  value = false,
  onValueChange,
  label = '',
}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onValueChange && onValueChange(!value)}
      activeOpacity={0.7}>
      <View style={[styles.checkbox, value && styles.checkboxChecked]}>
        {value && <CheckIcon />}
      </View>
      {label && <Text style={styles.label}>{label}</Text>}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 1.5,
    borderColor: '#E5E5E5',
    borderRadius: 6,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  checkboxChecked: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  label: {
    fontSize: 16,
    color: '#1A1A1A',
    flex: 1,
  },
});

