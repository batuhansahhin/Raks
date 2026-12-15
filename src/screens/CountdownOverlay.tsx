import React, { useEffect, useRef, useState } from 'react';
import { Animated, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { PixelBox } from '../components/PixelBox';
import { CategorySceneBackground } from '../components/svg/CategorySceneBackground';
import { useGame } from '../context/GameContext';
import { hapticService } from '../services/haptics';
import { soundService } from '../services/sound';
import { COLORS, getFont } from '../theme/retroTheme';
import { CategoryId } from '../types/game';

interface CountdownOverlayProps {
  categoryId: CategoryId;
  onComplete: () => void;
}

export const CountdownOverlay: React.FC<CountdownOverlayProps> = ({
  categoryId,
  onComplete,
}) => {
  const { fontsLoaded } = useGame();
  const [count, setCount] = useState<number>(3);
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    scaleAnim.setValue(0.8);
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 5,
      tension: 120,
      useNativeDriver: true,
    }).start();

    void soundService.play('countdownTick');
    void hapticService.light();

    const timer = setTimeout(() => {
      if (count > 1) {
        setCount((prev) => prev - 1);
      } else {
        void soundService.play('countdownGo');
        void hapticService.medium();
        onComplete();
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [count, onComplete, scaleAnim]);

  return (
    <View style={styles.container}>
      <CategorySceneBackground categoryId={categoryId} />
      <View style={styles.vignette} />

      <SafeAreaView style={styles.safeArea}>
        <PixelBox
          backgroundColor={COLORS.deepMaroon}
          borderColor={COLORS.white}
          innerHighlightColor="rgba(255, 0, 85, 0.35)"
          shadowColor={COLORS.arcadeShadow}
          borderWidth={4}
          style={styles.box}
          contentStyle={styles.boxContent}
        >
          <Animated.Text
            style={[
              styles.countNumber,
              {
                fontFamily: getFont('logo', fontsLoaded),
                transform: [{ scale: scaleAnim }],
              },
            ]}
          >
            {count}
          </Animated.Text>

          <View style={styles.divider} />

          <Text
            style={[
              styles.ruleLine,
              { fontFamily: getFont('bodyBold', fontsLoaded) },
            ]}
          >
            Eğlen!
          </Text>
          <Text
            style={[
              styles.ruleLine,
              { fontFamily: getFont('bodyBold', fontsLoaded) },
            ]}
          >
            Kimseyi kırma!
          </Text>
          <Text
            style={[
              styles.ruleLine,
              { fontFamily: getFont('bodyBold', fontsLoaded) },
            ]}
          >
            Şaşırmaya hazırlan!
          </Text>
        </PixelBox>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.midnightViolet,
  },
  vignette: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(20, 11, 41, 0.65)',
  },
  safeArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  box: {
    width: '100%',
    maxWidth: 420,
  },
  boxContent: {
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 24,
  },
  countNumber: {
    fontSize: 60,
    color: COLORS.goldBadge,
    textShadowColor: COLORS.arcadePink,
    textShadowOffset: { width: 4, height: 4 },
    textShadowRadius: 0,
    marginBottom: 8,
  },
  divider: {
    width: '72%',
    height: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    marginBottom: 12,
  },
  ruleLine: {
    fontSize: 20,
    color: COLORS.white,
    lineHeight: 28,
    textAlign: 'center',
  },
});
