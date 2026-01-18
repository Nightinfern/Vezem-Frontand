import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

interface RadioButtonProps {
  value: boolean;
  onValueChange?: (value: boolean) => void;
  label?: string;
}

export const RadioButton: React.FC<RadioButtonProps> = ({
  value,
  onValueChange,
  label = '',
}) => {
  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onValueChange && onValueChange(!value)}
      activeOpacity={0.7}>
      <View style={[styles.radio, value && styles.radioChecked]}>
        {value && (
          <Svg width={12} height={12} viewBox="0 0 12 12">
            <Circle cx="6" cy="6" r="5" fill="#FFFFFF" />
          </Svg>
        )}
      </View>
      {label && <Text style={styles.label}>{label}</Text>}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  radio: {
    width: 24,
    height: 24,
    borderWidth: 1.5,
    borderColor: '#E5E5E5',
    borderRadius: 12,
    marginRight: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  radioChecked: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  label: {
    fontSize: 16,
    color: '#1A1A1A',
    flex: 1,
  },
});

