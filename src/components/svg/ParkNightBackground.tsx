import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

const PARK_NIGHT_IMG = require('../../../assets/backgrounds/park-night.jpg');

export const ParkNightBackground: React.FC = () => {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Image
        source={PARK_NIGHT_IMG}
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
