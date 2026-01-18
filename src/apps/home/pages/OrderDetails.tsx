import React from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TouchableOpacity,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Svg, { Path, Circle } from 'react-native-svg';
import { Order } from '../data/orders';
import { HomeStackParamList } from '../../../router/HomeStackNavigator';
import { useOrderDetails, useOrderDetailsHandlers } from '../hooks';

type OrderDetailsRouteProp = RouteProp<HomeStackParamList, 'OrderDetails'>;
type OrderDetailsNavigationProp = NativeStackNavigationProp<
  HomeStackParamList,
  'OrderDetails'
>;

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

const ChatIcon = () => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
    <Path
      d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z"
      stroke="#FFFFFF"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const LocationIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path
      d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z"
      stroke="#666666"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Circle cx="12" cy="10" r="3" stroke="#666666" strokeWidth="2" />
  </Svg>
);

const ClockIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path
      d="M12 8V12L15 15M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
      stroke="#666666"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const WeightIcon = () => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none">
    <Path
      d="M6 9H18M6 9L4 7V5C4 4.44772 4.44772 4 5 4H19C19.5523 4 20 4.44772 20 5V7L18 9M6 9V19C6 19.5523 6.44772 20 7 20H17C17.5523 20 18 19.5523 18 19V9M10 12H14"
      stroke="#666666"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

const OrderDetails = () => {
  const navigation = useNavigation<OrderDetailsNavigationProp>();
  const route = useRoute<OrderDetailsRouteProp>();
  const { order: routeOrder } = route.params;

  const { order, insets, totalBottomPadding } = useOrderDetails({
    order: routeOrder,
  });
  const { handleStartChat } = useOrderDetailsHandlers({ order });

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 55 }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}>
          <BackIcon />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Детали поездки</Text>
      </View>

      <ScrollView
        style={styles.content}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: totalBottomPadding },
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={styles.infoCard}>
          <View style={styles.driverSection}>
            <View style={styles.driverAvatar}>
              <Text style={styles.driverInitials}>
                {order.firstName[0]}
                {order.lastName[0]}
              </Text>
            </View>
            <View style={styles.driverInfo}>
              <Text style={styles.driverName}>
                {order.firstName} {order.lastName}
              </Text>
              <Text style={styles.driverLabel}>Водитель</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailsSection}>
            <View style={styles.detailRow}>
              <View style={styles.detailItem}>
                <View style={styles.iconWrapper}>
                  <ClockIcon />
                </View>
                <View style={styles.detailText}>
                  <Text style={styles.detailLabel}>Дата</Text>
                  <Text style={styles.detailValue}>{order.date}</Text>
                </View>
              </View>

              <View style={styles.detailItem}>
                <View style={styles.iconWrapper}>
                  <ClockIcon />
                </View>
                <View style={styles.detailText}>
                  <Text style={styles.detailLabel}>Отправление</Text>
                  <Text style={styles.detailValue}>{order.departureTime}</Text>
                </View>
              </View>
            </View>

            {order.weight && (
              <>
                <View style={styles.divider} />
                <View style={styles.detailRow}>
                  <View style={styles.detailItem}>
                    <View style={styles.iconWrapper}>
                      <WeightIcon />
                    </View>
                    <View style={styles.detailText}>
                      <Text style={styles.detailLabel}>Грузоподъемность</Text>
                      <Text style={styles.detailValue}>{order.weight}</Text>
                    </View>
                  </View>
                </View>
              </>
            )}

            <View style={styles.divider} />

            <View style={styles.priceSection}>
              <Text style={styles.priceLabel}>Стоимость</Text>
              <Text style={styles.priceValue}>{order.price}</Text>
            </View>
          </View>
        </View>

        <View style={styles.routeCard}>
          <View style={styles.routeSection}>
            <View style={styles.routeItem}>
              <View style={styles.iconWrapper}>
                <LocationIcon />
              </View>
              <View style={styles.routeText}>
                <Text style={styles.routeLabel}>Откуда</Text>
                <Text style={styles.routeValue}>{order.from}</Text>
              </View>
            </View>

            <View style={styles.routeLine} />

            <View style={styles.routeItem}>
              <View style={styles.iconWrapper}>
                <LocationIcon />
              </View>
              <View style={styles.routeText}>
                <Text style={styles.routeLabel}>Куда</Text>
                <Text style={styles.routeValue}>{order.to}</Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.chatInfoCard}>
          <Text style={styles.chatTitle}>Начните общение с водителем</Text>
          <Text style={styles.chatDescription}>
            После начала чата вы сможете обсудить детали поездки, уточнить
            время встречи и другие вопросы
          </Text>
        </View>

        <View style={styles.buttonCard}>
          <TouchableOpacity
            style={styles.chatButton}
            onPress={handleStartChat}
            activeOpacity={0.8}>
            <ChatIcon />
            <Text style={styles.chatButtonText}>Начать чат</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    marginBottom: 24,
    paddingHorizontal: 22,
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    marginRight: 16,
    padding: 6,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    letterSpacing: -0.5,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 4,
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 22,
    marginHorizontal: 16,
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  driverSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  driverAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  driverInitials: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  driverInfo: {
    flex: 1,
  },
  driverName: {
    fontSize: 19,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  driverLabel: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginVertical: 20,
  },
  routeCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 22,
    marginHorizontal: 16,
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  routeSection: {
    marginBottom: 0,
  },
  routeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
  },
  routeLine: {
    width: 2,
    height: 24,
    backgroundColor: '#E5E5E5',
    marginLeft: 10,
    marginBottom: 18,
    borderRadius: 1,
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FAFAFA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  routeText: {
    flex: 1,
  },
  routeLabel: {
    fontSize: 13,
    color: '#666666',
    marginBottom: 6,
    fontWeight: '500',
  },
  routeValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    letterSpacing: -0.2,
  },
  detailsSection: {
    marginTop: 4,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  detailText: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 13,
    color: '#666666',
    marginBottom: 6,
    fontWeight: '500',
  },
  detailValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
    letterSpacing: -0.2,
  },
  priceSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 4,
  },
  priceLabel: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1A1A1A',
    letterSpacing: -0.3,
  },
  priceValue: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1A1A1A',
    letterSpacing: -0.5,
  },
  chatInfoCard: {
    backgroundColor: '#FAFAFA',
    borderRadius: 12,
    padding: 22,
    marginHorizontal: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  chatTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 10,
    letterSpacing: -0.3,
  },
  chatDescription: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 22,
    fontWeight: '400',
  },
  buttonCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 4,
    marginHorizontal: 16,
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  chatButton: {
    backgroundColor: '#FFDB4D',
    borderRadius: 10,
    paddingVertical: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#FFDB4D',
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  chatButtonText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1A1A1A',
    marginLeft: 10,
    letterSpacing: 0.3,
  },
});

export default OrderDetails;

