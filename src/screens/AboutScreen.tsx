import React from 'react';
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { PixelBox } from '../components/PixelBox';
import { ParkNightBackground } from '../components/svg/ParkNightBackground';
import { PixelBackArrowIcon } from '../components/svg/PixelIcons';
import { useGame } from '../context/GameContext';
import { soundService } from '../services/sound';
import { COLORS, getFont } from '../theme/retroTheme';

interface AboutScreenProps {
  onBack: () => void;
}

export const AboutScreen: React.FC<AboutScreenProps> = ({ onBack }) => {
  const { fontsLoaded } = useGame();

  return (
    <View style={styles.container}>
      <ParkNightBackground />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Pressable
            onPress={() => {
              void soundService.play('click');
              onBack();
            }}
            style={({ pressed }) => [
              styles.backBtn,
              pressed && styles.pressed,
            ]}
          >
            <PixelBackArrowIcon size={18} />
            <Text
              style={[
                styles.backLabel,
                { fontFamily: getFont('bodyBold', fontsLoaded) },
              ]}
            >
              GERİ
            </Text>
          </Pressable>

          <Text
            style={[
              styles.title,
              { fontFamily: getFont('logo', fontsLoaded) },
            ]}
          >
            OYUN HAKKINDA
          </Text>

          <View style={styles.versionBadge}>
            <Text
              style={[
                styles.versionText,
                { fontFamily: getFont('logo', fontsLoaded) },
              ]}
            >
              v1.0
            </Text>
          </View>
        </View>

        <View style={styles.center}>
          <PixelBox
            backgroundColor={COLORS.retroViolet}
            borderColor={COLORS.white}
            shadowColor={COLORS.arcadeShadow}
            borderWidth={4}
            style={styles.panel}
            contentStyle={styles.panelContent}
          >
            <Text
              style={[
                styles.brandTitle,
                { fontFamily: getFont('logo', fontsLoaded) },
              ]}
            >
              RAKS GAMES
            </Text>

            <Text
              style={[
                styles.story,
                { fontFamily: getFont('body', fontsLoaded) },
              ]}
            >
              RAKS GAMES; telefon ekranlarına gömülmeden, puan yarışı veya süre
              stresi olmadan, sadece gerçek sohbet ve yüksek tansiyonlu ahlaki
              ikilemler etrafında buluşmak için tasarlandı.
            </Text>

            <Text
              style={[
                styles.story,
                { fontFamily: getFont('body', fontsLoaded) },
              ]}
            >
              Tamamen reklamsız, internet bağlantısı gerektirmeden her yerde
              oynanabilir ve 8-bit retro arcade ruhuyla sıfırdan kodlandı.
            </Text>

            <View style={styles.metaRow}>
              <Text
                style={[
                  styles.metaText,
                  { fontFamily: getFont('logo', fontsLoaded) },
                ]}
              >
                SÜRÜM: v1.0 • %100 REKLAMSIZ • OFFLINE
              </Text>
            </View>
          </PixelBox>
        </View>
      </SafeAreaView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.midnightViolet,
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 28,
    paddingVertical: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: COLORS.retroViolet,
    borderWidth: 3,
    borderColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  pressed: {
    transform: [{ translateY: 2 }, { translateX: 2 }],
  },
  backLabel: {
    color: COLORS.white,
    fontSize: 14,
  },
  title: {
    fontSize: 20,
    color: COLORS.white,
    letterSpacing: 1.5,
    textShadowColor: COLORS.arcadePink,
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
  },
  versionBadge: {
    backgroundColor: COLORS.midnightViolet,
    borderWidth: 2,
    borderColor: COLORS.arcadeCyan,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  versionText: {
    color: COLORS.arcadeCyan,
    fontSize: 11,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  panel: {
    width: '100%',
    maxWidth: 640,
  },
  panelContent: {
    padding: 20,
    gap: 12,
    alignItems: 'center',
  },
  brandTitle: {
    color: COLORS.goldBadge,
    fontSize: 22,
    textShadowColor: COLORS.arcadePink,
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
  },
  story: {
    color: COLORS.white,
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
  },
  metaRow: {
    marginTop: 4,
    backgroundColor: COLORS.midnightViolet,
    borderWidth: 2,
    borderColor: COLORS.white,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  metaText: {
    color: COLORS.arcadeCyan,
    fontSize: 10,
  },
});
