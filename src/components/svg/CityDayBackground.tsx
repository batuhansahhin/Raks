import React from 'react';
import { Image, StyleSheet, View } from 'react-native';

interface CityDayBackgroundProps {
  dimmed?: boolean;
  carPosition?: 'left' | 'center' | 'hidden';
}

const CITY_DAY_IMG = require('../../../assets/backgrounds/city-day.png');

export const CityDayBackground: React.FC<CityDayBackgroundProps> = ({
  dimmed = false,
}) => {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Image
        source={CITY_DAY_IMG}
        style={styles.image}
        resizeMode="cover"
      />
      {dimmed && <View style={styles.dimOverlay} />}
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '100%',
  },
  dimOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(20, 11, 41, 0.45)',
  },
});
