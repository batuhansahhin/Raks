import React from 'react';
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { PixelBox } from '../components/PixelBox';
import { NightCityBridgeBackground } from '../components/svg/NightCityBridgeBackground';
import { PixelBackArrowIcon } from '../components/svg/PixelIcons';
import { useGame } from '../context/GameContext';
import { soundService } from '../services/sound';
import { COLORS, getFont } from '../theme/retroTheme';

interface RulesScreenProps {
  onBack: () => void;
}

const RULES = [
  {
    num: '01',
    title: 'Yalan Söylemek Yok',
    titleColor: COLORS.campfireYellow,
    body: 'Kıvırmak veya sorudan kaçmak yok; herkes sırası geldiğinde dürüstçe cevap verir.',
  },
  {
    num: '02',
    title: 'Kimseyi Kırmak Yok',
    titleColor: COLORS.arcadeCyan,
    body: 'Amaç sohbet etmek ve eğlenmek; kimseyi yargılamak veya incitmek oyunun ruhuna aykırıdır.',
  },
  {
    num: '03',
    title: 'Süre Sınırı Yok',
    titleColor: COLORS.campfireYellow,
    body: 'Puan yarışı veya geri sayım yok. Tartışma keyifli gidiyorsa aynı kartta istediğiniz kadar kalın.',
  },
  {
    num: '04',
    title: 'Masada Kalır',
    titleColor: COLORS.arcadeCyan,
    body: 'Gece boyunca paylaşılan tüm itiraflar ve hikayeler sadece bu masada kalır.',
  },
];

export const RulesScreen: React.FC<RulesScreenProps> = ({ onBack }) => {
  const { fontsLoaded } = useGame();

  return (
    <View style={styles.container}>
      <NightCityBridgeBackground />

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
            NASIL OYNANIR &amp; KURALLAR
          </Text>

          <View style={styles.rightSpacer} />
        </View>

        <View style={styles.center}>
          <View style={styles.introBanner}>
            <Text
              style={[
                styles.introText,
                { fontFamily: getFont('bodyBold', fontsLoaded) },
              ]}
            >
              Telefonu masanın ortasına koyun. Sırayla kart çekip sesli okuyun;
              sohbet bitmeden yeni karta geçmeyin!
            </Text>
          </View>

          <View style={styles.grid}>
            {RULES.map((rule) => (
              <View key={rule.num} style={styles.cardSlot}>
                <PixelBox
                  backgroundColor={COLORS.retroViolet}
                  borderColor={COLORS.white}
                  shadowColor={COLORS.arcadeShadow}
                  borderWidth={3}
                  contentStyle={styles.cardContent}
                >
                  <View style={styles.numBadge}>
                    <Text
                      style={[
                        styles.numText,
                        { fontFamily: getFont('logo', fontsLoaded) },
                      ]}
                    >
                      {rule.num}
                    </Text>
                  </View>
                  <View style={styles.ruleBodyWrap}>
                    <Text
                      style={[
                        styles.ruleTitle,
                        {
                          color: rule.titleColor,
                          fontFamily: getFont('bodyBold', fontsLoaded),
                        },
                      ]}
                    >
                      {rule.title}
                    </Text>
                    <Text
                      style={[
                        styles.ruleBody,
                        { fontFamily: getFont('body', fontsLoaded) },
                      ]}
                    >
                      {rule.body}
                    </Text>
                  </View>
                </PixelBox>
              </View>
            ))}
          </View>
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
    fontSize: 18,
    color: COLORS.white,
    letterSpacing: 1,
    textShadowColor: COLORS.arcadePink,
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
    textAlign: 'center',
  },
  rightSpacer: {
    width: 78,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  introBanner: {
    width: '100%',
    maxWidth: 740,
    backgroundColor: 'rgba(20, 11, 41, 0.92)',
    borderWidth: 2,
    borderColor: COLORS.white,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  introText: {
    color: COLORS.white,
    fontSize: 15,
    textAlign: 'center',
  },
  grid: {
    width: '100%',
    maxWidth: 740,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 12,
  },
  cardSlot: {
    width: '48.8%',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 12,
    gap: 10,
  },
  numBadge: {
    backgroundColor: COLORS.arcadePinkDeep,
    borderWidth: 2,
    borderColor: COLORS.white,
    paddingHorizontal: 7,
    paddingVertical: 5,
  },
  numText: {
    color: COLORS.white,
    fontSize: 12,
  },
  ruleBodyWrap: {
    flex: 1,
    gap: 3,
  },
  ruleTitle: {
    fontSize: 16,
  },
  ruleBody: {
    color: COLORS.white,
    fontSize: 13,
    lineHeight: 17,
  },
});
