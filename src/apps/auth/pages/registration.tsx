import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const registration = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Регистрация</Text>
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

export default registration;
