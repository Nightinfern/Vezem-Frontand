import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export type OrderStatus = 'принят' | 'в_пути' | 'доставлен' | 'отменен';

interface OrderCardWithStatusProps {
  from: string;
  to: string;
  date: string;
  departureTime: string;
  price: string;
  weight?: string;
  firstName: string;
  lastName: string;
  status: OrderStatus;
}

const getStatusColor = (status: OrderStatus): string => {
  switch (status) {
    case 'принят':
      return '#4CAF50';
    case 'в_пути':
      return '#2196F3';
    case 'доставлен':
      return '#9C27B0';
    case 'отменен':
      return '#F44336';
    default:
      return '#666';
  }
};

const getStatusText = (status: OrderStatus): string => {
  switch (status) {
    case 'принят':
      return 'Принят';
    case 'в_пути':
      return 'В пути';
    case 'доставлен':
      return 'Доставлен';
    case 'отменен':
      return 'Отменен';
    default:
      return status;
  }
};

export const OrderCardWithStatus: React.FC<OrderCardWithStatusProps> = ({
  from,
  to,
  date,
  departureTime,
  price,
  weight,
  firstName,
  lastName,
  status,
}) => {
  const statusColor = getStatusColor(status);
  const statusText = getStatusText(status);

  return (
    <View style={styles.card}>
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
      <View style={styles.statusContainer}>
        <View style={[styles.statusBadge, { backgroundColor: statusColor }]}>
          <Text style={styles.statusText}>{statusText}</Text>
        </View>
      </View>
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
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
    borderWidth: 1,
    borderColor: '#F3F4F6',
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
  statusContainer: {
    marginTop: 12,
    alignItems: 'flex-start',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

