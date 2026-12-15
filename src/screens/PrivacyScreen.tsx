import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { PixelBox } from '../components/PixelBox';
import { PixelButton } from '../components/PixelButton';
import { ParkNightBackground } from '../components/svg/ParkNightBackground';
import { useGame } from '../context/GameContext';
import { COLORS, getFont } from '../theme/retroTheme';

interface PrivacyScreenProps {
  onClose: () => void;
}

export const PrivacyScreen: React.FC<PrivacyScreenProps> = ({ onClose }) => {
  const { fontsLoaded } = useGame();

  return (
    <View style={styles.container}>
      <ParkNightBackground />

      <SafeAreaView style={styles.safeArea}>
        <PixelBox
          backgroundColor={COLORS.retroViolet}
          borderColor={COLORS.white}
          shadowColor={COLORS.arcadeShadow}
          borderWidth={4}
          style={styles.modalBox}
          contentStyle={styles.content}
        >
          <View style={styles.headerRow}>
            <Text
              style={[
                styles.title,
                { fontFamily: getFont('logo', fontsLoaded) },
              ]}
            >
              KVKK &amp; GİZLİLİK POLİTİKASI
            </Text>
            <Text
              style={[
                styles.version,
                { fontFamily: getFont('logo', fontsLoaded) },
              ]}
            >
              TR-TR • v1.0
            </Text>
          </View>

          <ScrollView
            style={styles.scrollBox}
            contentContainerStyle={styles.scrollContent}
          >
            <View style={styles.section}>
              <Text
                style={[
                  styles.sectionTitle,
                  { fontFamily: getFont('bodyBold', fontsLoaded) },
                ]}
              >
                1. %100 Reklamsız ve Takipsiz Deneyim
              </Text>
              <Text
                style={[
                  styles.sectionBody,
                  { fontFamily: getFont('body', fontsLoaded) },
                ]}
              >
                RAKS GAMES içerisinde hiçbir üçüncü parti reklam ağı (AdMob vb.)
                veya kullanıcı takip aracı bulunmaz. Uygulama tamamen reklamsız
                ve çevrimdışı (offline) oynanabilir.
              </Text>
            </View>

            <View style={styles.section}>
              <Text
                style={[
                  styles.sectionTitle,
                  { fontFamily: getFont('bodyBold', fontsLoaded) },
                ]}
              >
                2. Cihaz İçi Veri Saklama (AsyncStorage)
              </Text>
              <Text
                style={[
                  styles.sectionBody,
                  { fontFamily: getFont('body', fontsLoaded) },
                ]}
              >
                Üyelik veya kişisel kimlik verisi toplanmaz. Ses/titreşim
                tercihlerin, görülen soruların listesi ve açtığın paketler
                yalnızca kendi cihazında saklanır ve hiçbir sunucuya aktarılmaz.
              </Text>
            </View>

            <View style={styles.section}>
              <Text
                style={[
                  styles.sectionTitle,
                  { fontFamily: getFont('bodyBold', fontsLoaded) },
                ]}
              >
                3. Mağaza Ödeme Güvenliği ve +18 Sorumluluk Reddi
              </Text>
              <Text
                style={[
                  styles.sectionBody,
                  { fontFamily: getFont('body', fontsLoaded) },
                ]}
              >
                Ek soru paketleri ve VIP paket ödemeleri tamamen Apple App Store
                ve Google Play Store altyapısı üzerinden güvenle işlenir; kart
                bilgilerine tarafımızca erişilmez. Yetişkin (+18) destesi
                yalnızca 18 yaş ve üzeri oyuncular içindir.
              </Text>
            </View>

            <View style={styles.section}>
              <Text
                style={[
                  styles.sectionTitle,
                  { fontFamily: getFont('bodyBold', fontsLoaded) },
                ]}
              >
                4. Satın Alma Doğrulaması (RevenueCat)
              </Text>
              <Text
                style={[
                  styles.sectionBody,
                  { fontFamily: getFont('body', fontsLoaded) },
                ]}
              >
                Satın alımlarını doğrulamak ve cihaz değiştirdiğinde geri yükleyebilmen için RevenueCat hizmeti kullanılır. Bu hizmet yalnızca rastgele oluşturulan anonim bir kullanıcı kimliği, satın alınan ürün bilgisi ve mağaza işlem kaydını işler; ad, e-posta veya konum gibi kişisel veri işlemez.
              </Text>
            </View>

            <View style={styles.section}>
              <Text
                style={[
                  styles.sectionTitle,
                  { fontFamily: getFont('bodyBold', fontsLoaded) },
                ]}
              >
                5. İletişim
              </Text>
              <Text
                style={[
                  styles.sectionBody,
                  { fontFamily: getFont('body', fontsLoaded) },
                ]}
              >
                Soru önerisi, geri bildirim ve veri talepleri için Ayarlar ekranındaki Soru Öner formunu kullanabilirsin. Form üzerinden paylaştığın bilgiler yalnızca talebini yanıtlamak için kullanılır.
              </Text>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <PixelButton
              title="Kapat / Onayla"
              onPress={onClose}
              variant="primary"
              fontsLoaded={fontsLoaded}
            />
          </View>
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
  safeArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
    paddingVertical: 14,
  },
  modalBox: {
    width: '100%',
    maxWidth: 680,
    maxHeight: '94%',
  },
  content: {
    padding: 18,
    gap: 12,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 3,
    borderBottomColor: COLORS.white,
    paddingBottom: 8,
  },
  title: {
    color: COLORS.white,
    fontSize: 15,
    textShadowColor: COLORS.arcadePink,
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 0,
  },
  version: {
    color: COLORS.arcadeCyan,
    fontSize: 11,
  },
  scrollBox: {
    backgroundColor: COLORS.midnightViolet,
    borderWidth: 3,
    borderColor: COLORS.white,
    maxHeight: 175,
  },
  scrollContent: {
    padding: 12,
    gap: 10,
  },
  section: {
    gap: 2,
  },
  sectionTitle: {
    color: COLORS.goldBadge,
    fontSize: 15,
  },
  sectionBody: {
    color: COLORS.mutedText,
    fontSize: 13,
    lineHeight: 18,
  },
  footer: {
    alignItems: 'flex-end',
  },
});
