import React from 'react';
import { View, StyleSheet, FlatList, Text, ScrollView } from 'react-native';
import { OrderCard } from '../../../components/crards';
import { CategoryCard } from '../../../components/CategoryCard';
import { ordersData, Order, categoriesData } from '../data/orders';
import { useHomeFilters, useHomeHandlers } from '../hooks';

const Home = () => {
  const { selectedCategory, setSelectedCategory } = useHomeFilters();
  const { handleOrderPress } = useHomeHandlers();

  const renderItem = ({ item }: { item: Order }) => (
    <OrderCard
      from={item.from}
      to={item.to}
      date={item.date}
      departureTime={item.departureTime}
      price={item.price}
      weight={item.weight}
      firstName={item.firstName}
      lastName={item.lastName}
      order={item}
      onPress={() => handleOrderPress(item)}
    />
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Водители готовые помочь</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.categoriesSection}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoriesContainer}>
            {categoriesData.map((category) => (
              <CategoryCard
                key={category.id}
                name={category.name}
                isActive={selectedCategory === category.id}
                onPress={() => setSelectedCategory(category.id)}
              />
            ))}
          </ScrollView>
        </View>
        <FlatList
          data={ordersData}
          renderItem={renderItem}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.listContent}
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
    color: 'black',
    fontWeight: '700',
    fontSize: 22,
  },
  content: {
    marginTop: 5,
    flex: 1,
  },
  header: {
    marginTop: 70,
    marginBottom: 20,
  },
  logoContainer: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 8,
    alignItems: 'flex-start',
  },
  categoriesSection: {
    marginBottom: 20,
    paddingLeft: 16,
  },
  categoriesContainer: {
    paddingRight: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  listContent: {
    paddingVertical: 8,
  },
});

export default Home;
