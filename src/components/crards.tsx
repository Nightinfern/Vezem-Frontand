import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Order } from '../../apps/home/data/orders';

interface OrderCardProps {
  from: string;
  to: string;
  date: string;
  departureTime: string;
  price: string;
  weight?: string;
  firstName: string;
  lastName: string;
  order?: Order;
  onPress?: () => void;
}

export const OrderCard: React.FC<OrderCardProps> = ({
  from,
  to,
  date,
  departureTime,
  price,
  weight,
  firstName,
  lastName,
  onPress,
}) => {
  const CardContent = () => (
    <>
      <View style={styles.route}>
        <Text style={styles.location}>{from}</Text>
        <Text style={styles.arrow}>→</Text>
        <Text style={styles.location}>{to}</Text>
      </View>
      <Text style={styles.price}>{price}</Text>
      <Text style={styles.driverName}>
        {firstName} {lastName}
      </Text>
      <View style={styles.info}>
        <View style={styles.dateTimeContainer}>
          <Text style={styles.date}>{date}</Text>
          <Text style={styles.departureTimeLabel}>Отправление:</Text>
          <Text style={styles.departureTime}>{departureTime}</Text>
        </View>
        {weight && <Text style={styles.weight}>{weight}</Text>}
      </View>
    </>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={onPress}
        activeOpacity={0.7}>
        <CardContent />
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.card}>
      <CardContent />
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginVertical: 6,
    marginHorizontal: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  route: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  location: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    flex: 1,
  },
  arrow: {
    fontSize: 18,
    color: '#666',
    marginHorizontal: 8,
  },
  info: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  dateTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  date: {
    fontSize: 14,
    color: '#666',
    marginRight: 8,
  },
  departureTimeLabel: {
    fontSize: 14,
    color: '#666',
    marginRight: 4,
  },
  departureTime: {
    fontSize: 15,
    color: '#1A1A1A',
    fontWeight: '700',
  },
  weight: {
    fontSize: 14,
    color: '#666',
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    marginTop: 4,
    marginBottom: 6,
  },
  driverName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 4,
  },
});

