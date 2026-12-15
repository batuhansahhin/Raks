import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

const NIGHT_CITY_BRIDGE_IMG = require('../../../assets/backgrounds/night-city-bridge.jpg');

export const NightCityBridgeBackground: React.FC = () => {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Image
        source={NIGHT_CITY_BRIDGE_IMG}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.scrim} />
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '100%',
  },
  scrim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(20, 11, 41, 0.42)',
  },
});
