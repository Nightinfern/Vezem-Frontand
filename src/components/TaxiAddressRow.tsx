import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type TaxiAddressRowProps = {
  label: string;
  value: string;
  variant?: 'from' | 'to';
  accessory?: React.ReactNode;
  onPress?: () => void;
};

const TaxiAddressRow = ({
  label,
  value,
  variant = 'from',
  accessory,
  onPress,
}: TaxiAddressRowProps) => {
  return (
    <Pressable style={styles.row} onPress={onPress}>
      <View style={styles.markerColumn}>
        <View
          style={[
            styles.marker,
            variant === 'from' ? styles.markerFrom : styles.markerTo,
          ]}
        />
        <View style={styles.markerLine} />
      </View>
      <View style={styles.textColumn}>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
      {accessory ? <View style={styles.accessory}>{accessory}</View> : null}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    borderRadius: 16,
    backgroundColor: '#F7F7F7',
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  markerColumn: {
    width: 16,
    alignItems: 'center',
    marginRight: 10,
  },
  marker: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginBottom: 6,
  },
  markerFrom: {
    backgroundColor: '#FF3B30',
  },
  markerTo: {
    backgroundColor: '#111111',
  },
  markerLine: {
    width: 2,
    height: 18,
    backgroundColor: '#D5D5D5',
    borderRadius: 1,
  },
  textColumn: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    color: '#8A8A8A',
    marginBottom: 2,
  },
  value: {
    fontSize: 16,
    color: '#111111',
    fontWeight: '600',
  },
  accessory: {
    marginLeft: 8,
  },
});

export default TaxiAddressRow;
