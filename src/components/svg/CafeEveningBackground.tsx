import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

const CAFE_EVENING_IMG = require('../../../assets/backgrounds/cafe-evening.jpg');

export const CafeEveningBackground: React.FC = () => {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Image
        source={CAFE_EVENING_IMG}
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
    backgroundColor: 'rgba(20, 11, 41, 0.30)',
  },
});
