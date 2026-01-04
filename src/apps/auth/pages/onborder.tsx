import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const onborder = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Onborder Screen</Text>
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

export default onborder;

