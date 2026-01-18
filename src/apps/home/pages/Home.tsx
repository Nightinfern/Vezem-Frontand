import React, { useEffect, useState } from 'react';
import { Keyboard, ScrollView, StyleSheet, Text, View } from 'react-native';
import TaxiBottomSheet from '../../../components/TaxiBottomSheet';
import TaxiDestinationButton from '../../../components/TaxiDestinationButton';
import TaxiMapMock from '../../../components/TaxiMapMock';
import TaxiOrderButton from '../../../components/TaxiOrderButton';
import TaxiServiceList from '../../../components/TaxiServiceList';

const Home = () => {
  const [activeService, setActiveService] = useState('standard');
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);

  useEffect(() => {
    const keyboardWillShow = Keyboard.addListener('keyboardDidShow', () => {
      setIsKeyboardVisible(true);
    });
    const keyboardWillHide = Keyboard.addListener('keyboardDidHide', () => {
      setIsKeyboardVisible(false);
    });

    return () => {
      keyboardWillShow.remove();
      keyboardWillHide.remove();
    };
  }, []);

  return (
    <View style={styles.container}>
 
      <TaxiMapMock />
      <TaxiBottomSheet
        position="bottom"
        initialSnap="mid"
        collapsedHeight={170}
        tapToExpand>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.sheetContent}>
          <View style={styles.headerBlock}>
            <Text style={styles.headerTitle}>Укажи адресс</Text>
            <Text style={styles.headerSubtitle}>Быстро, по фиксированным тарифам</Text>
          </View>

          <TaxiDestinationButton onPress={() => {}} />

          {!isKeyboardVisible && (
            <>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Выбери тариф</Text>
                <Text style={styles.headerSubtitle}>Быстро, по фиксированным тарифам</Text>
              </View>

              <TaxiServiceList
                activeId={activeService}
                onSelect={(id) => setActiveService(id)}
              />

              <TaxiOrderButton title="Заказать" onPress={() => {}} />
            </>
          )}
        </ScrollView>
      </TaxiBottomSheet>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  sheetContent: {
    paddingBottom: 40,
    paddingTop: 10,
  },
  headerBlock: {
    paddingTop: 8,
    paddingBottom: 24,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1A1A',
    letterSpacing: -0.5,
  },
  headerSubtitle: {
    marginTop: 8,
    fontSize: 16,
    color: '#666666',
    lineHeight: 22,
  },
  sectionHeader: {
    marginTop: 32,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1A1A1A',
    letterSpacing: -0.3,
  },
});

export default Home;
