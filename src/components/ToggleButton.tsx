import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

interface ToggleButtonProps {
  options: { label: string; value: string }[];
  selectedValue: string;
  onValueChange: (value: string) => void;
}

export const ToggleButton: React.FC<ToggleButtonProps> = ({
  options,
  selectedValue,
  onValueChange,
}) => {
  return (
    <View style={styles.container}>
      {options.map((option, index) => {
        const isActive = option.value === selectedValue;
        return (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.button,
              isActive && styles.buttonActive,
              index === 0 && styles.buttonFirst,
              index === options.length - 1 && styles.buttonLast,
            ]}
            onPress={() => onValueChange(option.value)}
            activeOpacity={0.7}>
            <Text style={[styles.text, isActive && styles.textActive]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    padding: 4,
    gap: 4,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  buttonActive: {
    backgroundColor: '#E5E5E5',
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  buttonFirst: {
    marginRight: 0,
  },
  buttonLast: {
    marginLeft: 0,
  },
  text: {
    fontSize: 16,
    fontWeight: '500',
    color: '#666666',
  },
  textActive: {
    fontWeight: '600',
    color: '#1A1A1A',
  },
});
