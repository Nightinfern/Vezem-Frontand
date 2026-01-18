import React from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Rect, Path, Circle, Text as SvgText } from 'react-native-svg';

const TaxiMapMock = () => {
  return (
    <View style={styles.container}>
      <Svg width="100%" height="100%" viewBox="0 0 360 740">
        <Rect width="360" height="740" fill="#FFFFFF" />
        <Rect x="12" y="80" width="120" height="90" rx="10" fill="#FAFAFA" />
        <Rect x="190" y="110" width="140" height="100" rx="12" fill="#F5F5F5" />
        <Rect x="40" y="250" width="110" height="90" rx="10" fill="#FAFAFA" />
        <Rect x="210" y="280" width="120" height="90" rx="10" fill="#F5F5F5" />
        <Rect x="70" y="440" width="120" height="90" rx="10" fill="#FAFAFA" />
        <Rect x="220" y="470" width="110" height="85" rx="10" fill="#F5F5F5" />

        <Path
          d="M20 200H340M40 200V420M120 120H320M120 120V260M120 260H320M70 360H330M60 520H330M100 520V700"
          stroke="#E5E5E5"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <Path
          d="M20 220H340M60 220V410M140 150H320M140 150V270M140 270H320M80 380H330M70 540H330M120 540V700"
          stroke="#F0F0F0"
          strokeWidth="3"
          strokeLinecap="round"
        />

        <SvgText x="36" y="195" fontSize="12" fill="#999999">
          Lenina St
        </SvgText>
        <SvgText x="220" y="145" fontSize="12" fill="#999999">
          Sovetskaya St
        </SvgText>
        <SvgText x="86" y="350" fontSize="12" fill="#999999">
          Mira Ave
        </SvgText>
        <SvgText x="80" y="535" fontSize="12" fill="#999999">
          Kirova St
        </SvgText>

      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
  },
});

export default TaxiMapMock;
