import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

type TaxiServiceCardProps = {
  title: string;
  price: string;
  isActive?: boolean;
  onPress?: () => void;
};

const TaxiServiceCard = ({
  title,
  price,
  isActive = false,
  onPress,
}: TaxiServiceCardProps) => {
  return (
    <Pressable
      style={[styles.card, isActive && styles.cardActive]}
      onPress={onPress}>
      <Text style={[styles.title, isActive && styles.titleActive]}>{title}</Text>
      <Text style={[styles.price, isActive && styles.priceActive]}>{price}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 120,
    paddingVertical: 14,
    paddingHorizontal: 18,
    marginRight: 4,
    borderRadius: 8,
    backgroundColor: 'transparent',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  cardActive: {
    backgroundColor: '#FFFFFF',
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: '#6B7280',
  },
  titleActive: {
    color: '#111827',
    fontWeight: '700',
  },
  price: {
    marginTop: 2,
    fontSize: 15,
    color: '#9CA3AF',
    fontWeight: '500',
  },
  priceActive: {
    color: '#111827',
    fontWeight: '600',
  },
});

export default TaxiServiceCard;
