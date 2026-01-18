import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import TaxiServiceCard from './TaxiServiceCard';

const services = [
  { id: 'standard', title: 'Везёт', price: 'от 119₽', variant: 'standard' },
  { id: 'express', title: 'Экспресс', price: 'от 159₽', variant: 'express' },
  { id: 'cargo', title: 'Грузовой', price: 'от 299₽', variant: 'cargo' },
];

type TaxiServiceListProps = {
  activeId: string;
  onSelect: (id: string) => void;
};

const TaxiServiceList = ({ activeId, onSelect }: TaxiServiceListProps) => {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}>
        <View style={styles.tabContainer}>
          {services.map((service) => (
            <TaxiServiceCard
              key={service.id}
              title={service.title}
              price={service.price}
              isActive={service.id === activeId}
              onPress={() => onSelect(service.id)}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 12,
  },
  scrollContent: {
    paddingRight: 22,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#F3F4F6',
    padding: 4,
    borderRadius: 12,
    gap: 4,
  },
});

export default TaxiServiceList;
