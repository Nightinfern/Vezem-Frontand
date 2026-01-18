import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type TaxiOrderButtonProps = {
  title: string;
  onPress?: () => void;
};

const TaxiOrderButton = ({ title, onPress }: TaxiOrderButtonProps) => {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>MIR</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
     
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    marginTop: 24,
    backgroundColor: '#FFDB4D',
    borderRadius: 12,
    paddingVertical: 25,
    paddingHorizontal: 16,
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000000',
    shadowOpacity: 0.05,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  badge: {
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 12,
  },
  badgeText: {
    fontWeight: '700',
    color: '#000000',
    fontSize: 15,
    letterSpacing: 0.5,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    color: '',
    fontSize: 19,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  chevron: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#000000',
  },
});

export default TaxiOrderButton;
