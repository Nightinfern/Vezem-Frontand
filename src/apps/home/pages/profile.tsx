import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const profile = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Профиль</Text>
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

export default profile;

