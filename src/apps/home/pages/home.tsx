import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const home = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Главный экран</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    fontSize: 20,
  },
});

export default home;

