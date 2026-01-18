import React from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  Text,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { OrderCardWithStatus } from '../../order/data/OrderCardWithStatus';
import { useTripHistory, type TripHistoryItem } from '../hooks';

const BackIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M19 12H5M5 12L12 19M5 12L12 5"
      stroke="#1A1A1A"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const TripHistory = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { trips } = useTripHistory();

  const renderItem = ({ item }: { item: TripHistoryItem }) => (
    <OrderCardWithStatus
      from={item.from}
      to={item.to}
      date={item.date}
      departureTime={item.departureTime}
      price={item.price}
      weight={item.weight}
      firstName={item.passengerName.split(' ')[0]}
      lastName={item.passengerName.split(' ')[1] || ''}
      status={item.status}
    />
  );

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 10 }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <BackIcon />
        </TouchableOpacity>
        <Text style={styles.title}>История поездок</Text>
      </View>
      <View style={styles.content}>
        <FlatList
          data={trips}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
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
  header: {
    marginBottom: 20,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 16,
    padding: 4,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1A1A',
    letterSpacing: -0.5,
  },
  content: {
    flex: 1,
    marginTop: 10,
  },
  listContent: {
    paddingVertical: 8,
  },
});

export default TripHistory;

