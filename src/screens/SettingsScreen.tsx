import React, { useState } from 'react';
import {
  Linking,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { PixelBox } from '../components/PixelBox';
import { PixelButton } from '../components/PixelButton';
import { ParkNightBackground } from '../components/svg/ParkNightBackground';
import {
  PixelBackArrowIcon,
  PixelRestoreIcon,
} from '../components/svg/PixelIcons';
import { useGame } from '../context/GameContext';
import { SUGGESTION_FORM_URL } from '../config';
import { soundService } from '../services/sound';
import { COLORS, getFont } from '../theme/retroTheme';

interface SettingsScreenProps {
  onBack: () => void;
  onOpenPrivacy: () => void;
  onOpenAbout: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  onBack,
  onOpenPrivacy,
  onOpenAbout,
}) => {
  const {
    fontsLoaded,
    isMuted,
    toggleMute,
    hapticEnabled,
    toggleHaptic,
    restorePurchases,
    resetAllProgress,
    isPurchasing,
  } = useGame();

  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleRestore = async () => {
    setStatusMessage(null);
    const res = await restorePurchases();
    const hasAnyUnlock =
      res.entitlements.isVipAllAccess ||
      res.entitlements.unlockedAdultDeck ||
      Object.values(res.entitlements.unlockedExpansions).some(Boolean);
    if (res.success && hasAnyUnlock) {
      setStatusMessage('Satın alımların başarıyla geri yüklendi!');
    } else if (res.errorMessage) {
      setStatusMessage(res.errorMessage);
    } else {
      setStatusMessage('Geri yüklenecek önceki satın alım bulunamadı.');
    }
  };

  const handleResetProgress = async () => {
    await resetAllProgress();
    setStatusMessage('Tüm destelerdeki görülen sorular sıfırlandı!');
  };

  const handleSuggestQuestion = () => {
    if (!SUGGESTION_FORM_URL) {
      setStatusMessage('Soru öneri formu çok yakında açılacak.');
      return;
    }
    void Linking.openURL(SUGGESTION_FORM_URL).catch(() => {
      setStatusMessage('Form açılamadı. Lütfen daha sonra tekrar dene.');
    });
  };

  return (
    <View style={styles.container}>
      <ParkNightBackground />

      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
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
            AYARLAR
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

        {/* Centered Retro Violet Settings Panel */}
        <View style={styles.center}>
          <PixelBox
            backgroundColor={COLORS.retroViolet}
            borderColor={COLORS.white}
            shadowColor={COLORS.arcadeShadow}
            borderWidth={4}
            style={styles.panel}
            contentStyle={styles.panelContent}
          >
            {/* Row 1: SFX & Haptic Toggles */}
            <View style={styles.row}>
              <View style={styles.toggleCard}>
                <Text
                  style={[
                    styles.toggleLabel,
                    { fontFamily: getFont('bodyBold', fontsLoaded) },
                  ]}
                >
                  Ses Efektleri (SFX)
                </Text>
                <Pressable
                  onPress={() => void toggleMute()}
                  style={[
                    styles.switchBtn,
                    !isMuted ? styles.switchOn : styles.switchOff,
                  ]}
                >
                  <Text
                    style={[
                      styles.switchText,
                      {
                        color: !isMuted
                          ? COLORS.midnightViolet
                          : COLORS.mutedText,
                        fontFamily: getFont('logo', fontsLoaded),
                      },
                    ]}
                  >
                    {!isMuted ? 'AÇIK' : 'KAPALI'}
                  </Text>
                </Pressable>
              </View>

              <View style={styles.toggleCard}>
                <Text
                  style={[
                    styles.toggleLabel,
                    { fontFamily: getFont('bodyBold', fontsLoaded) },
                  ]}
                >
                  Titreşim (Haptic)
                </Text>
                <Pressable
                  onPress={() => void toggleHaptic()}
                  style={[
                    styles.switchBtn,
                    hapticEnabled ? styles.switchOn : styles.switchOff,
                  ]}
                >
                  <Text
                    style={[
                      styles.switchText,
                      {
                        color: hapticEnabled
                          ? COLORS.midnightViolet
                          : COLORS.mutedText,
                        fontFamily: getFont('logo', fontsLoaded),
                      },
                    ]}
                  >
                    {hapticEnabled ? 'AÇIK' : 'KAPALI'}
                  </Text>
                </Pressable>
              </View>
            </View>

            {/* Row 2: Mandatory Restore Purchases CTA */}
            <PixelButton
              title={
                isPurchasing
                  ? 'Kontrol Ediliyor...'
                  : 'Satın Alımları Geri Yükle'
              }
              onPress={handleRestore}
              variant="primary"
              disabled={isPurchasing}
              fontsLoaded={fontsLoaded}
              leftIcon={<PixelRestoreIcon size={18} color={COLORS.goldBadge} />}
              textStyle={styles.restoreText}
            />

            {statusMessage ? (
              <Text
                style={[
                  styles.statusText,
                  { fontFamily: getFont('bodyBold', fontsLoaded) },
                ]}
              >
                {statusMessage}
              </Text>
            ) : null}

            {/* Row 3: Secondary Action Links (Soru Öner, KVKK, Hakkında, İlerlemeyi Sıfırla) */}
            <View style={styles.row}>
              <PixelButton
                title="Soru Öner"
                onPress={handleSuggestQuestion}
                variant="dark"
                fontsLoaded={fontsLoaded}
                style={styles.flexBtn}
                textStyle={styles.secondaryBtnText}
              />
              <PixelButton
                title="KVKK & Gizlilik Politikası"
                onPress={onOpenPrivacy}
                variant="dark"
                fontsLoaded={fontsLoaded}
                style={styles.flexBtn}
                textStyle={styles.secondaryBtnText}
              />
              <PixelButton
                title="Hakkında"
                onPress={onOpenAbout}
                variant="dark"
                fontsLoaded={fontsLoaded}
                style={styles.flexBtn}
                textStyle={styles.secondaryBtnText}
              />
              <PixelButton
                title="İlerlemeyi Sıfırla"
                onPress={handleResetProgress}
                variant="dark"
                fontsLoaded={fontsLoaded}
                style={styles.flexBtn}
                textStyle={styles.resetBtnText}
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
  safeArea: {
    flex: 1,
    paddingHorizontal: 26,
    paddingVertical: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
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
    letterSpacing: 2,
    textShadowColor: COLORS.arcadePink,
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
  },
  versionBadge: {
    backgroundColor: COLORS.midnightViolet,
    borderWidth: 2,
    borderColor: COLORS.white,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  versionText: {
    color: COLORS.mutedText,
    fontSize: 11,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  panel: {
    width: '100%',
    maxWidth: 740,
  },
  panelContent: {
    padding: 16,
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  toggleCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.midnightViolet,
    borderWidth: 3,
    borderColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 9,
    gap: 8,
  },
  toggleLabel: {
    color: COLORS.white,
    fontSize: 15,
    flex: 1,
  },
  switchBtn: {
    borderWidth: 2,
    borderColor: COLORS.white,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  switchOn: {
    backgroundColor: COLORS.arcadeCyan,
  },
  switchOff: {
    backgroundColor: COLORS.deepMaroon,
  },
  switchText: {
    fontSize: 10,
  },
  restoreText: {
    color: COLORS.goldBadge,
    fontSize: 16,
  },
  statusText: {
    color: COLORS.arcadeCyan,
    fontSize: 14,
    textAlign: 'center',
  },
  flexBtn: {
    flex: 1,
  },
  secondaryBtnText: {
    fontSize: 13,
  },
  resetBtnText: {
    fontSize: 13,
    color: COLORS.goldBadge,
  },
});
