import React from 'react';
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SoundToggleButton } from '../components/SoundToggleButton';
import { CityDayBackground } from '../components/svg/CityDayBackground';
import { PixelGearIcon } from '../components/svg/PixelIcons';
import { useGame } from '../context/GameContext';
import { soundService } from '../services/sound';
import { COLORS, getFont } from '../theme/retroTheme';

interface HomeScreenProps {
  onStart: () => void;
  onOpenHowToPlay: () => void;
  onOpenSettings: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  onStart,
  onOpenHowToPlay,
  onOpenSettings,
}) => {
  const { fontsLoaded, isMuted, toggleMute } = useGame();

  return (
    <View style={styles.container}>
      <CityDayBackground carPosition="left" />

      <SafeAreaView style={styles.safeArea}>
        {/* Top Utility Bar: ? on Left, Sound + Settings Gear on Right */}
        <View style={styles.topBar}>
          <Pressable
            onPress={() => {
              void soundService.play('click');
              onOpenHowToPlay();
            }}
            style={({ pressed }) => [
              styles.iconBtn,
              pressed && styles.pressed,
            ]}
            accessibilityLabel="Nasıl Oynanır"
          >
            <Text
              style={[
                styles.questionMark,
                { fontFamily: getFont('logo', fontsLoaded) },
              ]}
            >
              ?
            </Text>
          </Pressable>

          <View style={styles.rightIcons}>
            <SoundToggleButton muted={isMuted} onToggle={toggleMute} />
            <Pressable
              onPress={() => {
                void soundService.play('click');
                onOpenSettings();
              }}
              style={({ pressed }) => [
                styles.iconBtn,
                pressed && styles.pressed,
              ]}
              accessibilityLabel="Ayarlar"
            >
              <PixelGearIcon size={20} color={COLORS.white} />
            </Pressable>
          </View>
        </View>

        {/* Clean Centerpiece: Stacked RAKS GAMES + Retro Violet Pill CTA */}
        <View style={styles.centerBlock}>
          <Text
            style={[
              styles.logoText,
              { fontFamily: getFont('logo', fontsLoaded) },
            ]}
          >
            {'RAKS\nGAMES'}
          </Text>

          <Pressable
            onPress={() => {
              void soundService.play('click');
              onStart();
            }}
            style={({ pressed }) => [
              styles.pillCta,
              pressed && styles.pillPressed,
            ]}
          >
            <Text
              style={[
                styles.pillCtaText,
                { fontFamily: getFont('bodyBold', fontsLoaded) },
              ]}
            >
              hadi başlayalım!
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.skyIndigo,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 28,
    paddingVertical: 14,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  iconBtn: {
    width: 42,
    height: 42,
    backgroundColor: COLORS.retroViolet,
    borderWidth: 3,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.arcadeShadow,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  pressed: {
    transform: [{ translateY: 2 }, { translateX: 2 }],
  },
  questionMark: {
    color: COLORS.white,
    fontSize: 18,
  },
  centerBlock: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 38,
  },
  logoText: {
    fontSize: 52,
    lineHeight: 58,
    color: COLORS.white,
    letterSpacing: 3,
    textAlign: 'center',
    marginBottom: 22,
    textShadowColor: COLORS.arcadePink,
    textShadowOffset: { width: 4, height: 4 },
    textShadowRadius: 0,
  },
  pillCta: {
    backgroundColor: COLORS.retroViolet,
    borderWidth: 4,
    borderColor: COLORS.white,
    borderRadius: 9999,
    paddingVertical: 12,
    paddingHorizontal: 38,
    shadowColor: COLORS.arcadeShadow,
    shadowOffset: { width: 5, height: 5 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  pillPressed: {
    backgroundColor: COLORS.arcadePinkDeep,
    transform: [{ translateY: 2 }, { translateX: 2 }],
  },
  pillCtaText: {
    color: COLORS.white,
    fontSize: 21,
    letterSpacing: 0.6,
  },
});
