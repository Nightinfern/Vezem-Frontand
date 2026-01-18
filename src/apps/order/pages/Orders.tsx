import React from 'react';
import { View, StyleSheet, FlatList, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { OrderCardWithStatus } from '../data/OrderCardWithStatus';
import { MyOrder } from '../data/orders';
import { useOrders } from '../hooks';

const Orders = () => {
  const { orders } = useOrders();
  const insets = useSafeAreaInsets();

  const renderItem = ({ item }: { item: MyOrder }) => (
    <OrderCardWithStatus
      from={item.from}
      to={item.to}
      date={item.date}
      departureTime={item.departureTime}
      price={item.price}
      weight={item.weight}
      firstName={item.firstName}
      lastName={item.lastName}
      status={item.status}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Мои заказы</Text>
      </View>
      <View style={styles.content}>
        <FlatList
          data={orders}
          renderItem={renderItem}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: Math.max(insets.bottom, 20) + 100 },
          ]}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  title: {
    left: 22,
    color: '#1A1A1A',
    fontWeight: '700',
    fontSize: 35,
    letterSpacing: -0.5,
  },
  content: {
    marginTop: 10,
    flex: 1,
  },
  header: {
    marginTop: 120,
    marginBottom: 7,
  },
  listContent: {
    paddingVertical: 8,
  },
});

export default Orders;

