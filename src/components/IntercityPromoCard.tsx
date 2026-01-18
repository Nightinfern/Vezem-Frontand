import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { IntercityIcon } from './TaxiIcons';

type IntercityPromoCardProps = {
  onPress?: () => void;
};

const IntercityPromoCard = ({ onPress }: IntercityPromoCardProps) => {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.iconWrap}>
        <IntercityIcon />
      </View>
      <View style={styles.textWrap}>
        <Text style={styles.title}>Перевозки между городами</Text>
        <Text style={styles.subtitle}>Груз и посылки с расчетом тарифа</Text>
      </View>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>Открыть</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    marginTop: 14,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ECECEC',
    shadowColor: '#000000',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: '#F7F7F7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  textWrap: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111111',
  },
  subtitle: {
    fontSize: 12,
    color: '#6B6B6B',
    marginTop: 4,
  },
  badge: {
    backgroundColor: '#111111',
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginLeft: 8,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
});

export default IntercityPromoCard;
