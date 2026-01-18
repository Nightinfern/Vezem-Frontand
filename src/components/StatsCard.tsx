import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface StatsCardProps {
  completed: number;
  cancelled: number;
  inProgress: number;
}

export const StatsCard: React.FC<StatsCardProps> = ({
  completed,
  cancelled,
  inProgress,
}) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Статистика поездок</Text>
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{completed}</Text>
          <Text style={styles.statLabel}>Выполнено</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{inProgress}</Text>
          <Text style={styles.statLabel}>В процессе</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.statItem}>
          <Text style={[styles.statValue, styles.cancelledValue]}>
            {cancelled}
          </Text>
          <Text style={styles.statLabel}>Отменено</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 22,
    marginHorizontal: 16,
    marginVertical: 8,
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
    borderWidth: 1,
    borderColor: '#F3F4F6',
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  cancelledValue: {
    color: '#FF3B30',
  },
  statLabel: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
  },
  divider: {
    width: 1,
    height: 40,
    backgroundColor: '#F3F4F6',
  },
});

