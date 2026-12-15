import React, { useMemo } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { PixelBox } from '../components/PixelBox';
import { PixelButton } from '../components/PixelButton';
import { SoundToggleButton } from '../components/SoundToggleButton';
import { CategorySceneBackground } from '../components/svg/CategorySceneBackground';
import { PixelSparkleIcon } from '../components/svg/PixelIcons';
import { useGame } from '../context/GameContext';
import { getCategoryMeta } from '../data/questions';
import { COLORS, getFont } from '../theme/retroTheme';
import { CategoryId } from '../types/game';

interface ThankYouScreenProps {
  categoryId: CategoryId;
  onGoHome: () => void;
  onBackToCategories: () => void;
}

export const ThankYouScreen: React.FC<ThankYouScreenProps> = ({
  categoryId,
  onGoHome,
  onBackToCategories,
}) => {
  const { fontsLoaded, isMuted, toggleMute } = useGame();
  const category = useMemo(() => getCategoryMeta(categoryId), [categoryId]);

  return (
    <View style={styles.container}>
      <CategorySceneBackground categoryId={categoryId} />
      <View style={styles.vignette} />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.topBar}>
          <View style={styles.categoryBadge}>
            <Text
              style={[
                styles.categoryBadgeText,
                { fontFamily: getFont('logo', fontsLoaded) },
              ]}
            >
              {category.uppercaseTitle}
            </Text>
          </View>
          <SoundToggleButton muted={isMuted} onToggle={toggleMute} />
        </View>

        <View style={styles.center}>
          <PixelBox
            backgroundColor={COLORS.retroViolet}
            borderColor={COLORS.goldBadge}
            shadowColor={COLORS.arcadeShadow}
            borderWidth={4}
            style={styles.box}
            contentStyle={styles.boxContent}
          >
            <View style={styles.titleRow}>
              <PixelSparkleIcon size={22} color={COLORS.goldBadge} />
              <Text
                style={[
                  styles.heading,
                  { fontFamily: getFont('logo', fontsLoaded) },
                ]}
              >
                TEŞEKKÜRLER!
              </Text>
              <PixelSparkleIcon size={22} color={COLORS.goldBadge} />
            </View>

            <Text
              style={[
                styles.message,
                { fontFamily: getFont('body', fontsLoaded) },
              ]}
            >
              {category.title} destesindeki tüm soruları bitirdin! Harika bir
              sohbet gecesi için teşekkürler. Ayarlar'dan ilerlemeyi sıfırlayıp
              tekrar oynayabilir veya yeni bir kategori seçebilirsin.
            </Text>

            <View style={styles.buttonsRow}>
              <PixelButton
                title="Ana Menüye Dön"
                onPress={onGoHome}
                variant="primary"
                fontsLoaded={fontsLoaded}
                style={styles.btn}
              />
              <PixelButton
                title="Kategoriler"
                onPress={onBackToCategories}
                variant="dark"
                fontsLoaded={fontsLoaded}
                style={styles.btn}
              />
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
  vignette: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(20, 11, 41, 0.58)',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: 28,
    paddingVertical: 14,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  categoryBadge: {
    backgroundColor: 'rgba(20, 11, 41, 0.9)',
    borderWidth: 2,
    borderColor: COLORS.goldBadge,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  categoryBadgeText: {
    color: COLORS.goldBadge,
    fontSize: 11,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: {
    width: '100%',
    maxWidth: 600,
  },
  boxContent: {
    alignItems: 'center',
    paddingVertical: 22,
    paddingHorizontal: 26,
    gap: 14,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  heading: {
    color: COLORS.goldBadge,
    fontSize: 26,
    textShadowColor: COLORS.arcadePink,
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
  },
  message: {
    color: COLORS.white,
    fontSize: 16,
    lineHeight: 23,
    textAlign: 'center',
  },
  buttonsRow: {
    flexDirection: 'row',
    gap: 14,
    width: '100%',
    marginTop: 6,
  },
  btn: {
    flex: 1,
  },
});
