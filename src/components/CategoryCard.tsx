import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface CategoryCardProps {
  name: string;
  isActive?: boolean;
  onPress?: () => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  name,
  isActive = false,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={[styles.card, isActive && styles.cardActive]}
      onPress={onPress}
      activeOpacity={0.7}>
      <Text
        style={[styles.text, isActive && styles.textActive]}
        numberOfLines={2}
        adjustsFontSizeToFit>
        {name}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    minWidth: 55,
    height: 37,
    backgroundColor: '#F5F5F5',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  cardActive: {
    backgroundColor: '#000000',
  },
  text: {
    fontSize: 15,
    fontWeight: '600',
    color: '#666666',
    textAlign: 'center',
    flexShrink: 1,
  },
  textActive: {
    color: '#FFFFFF',
  },
});

