import React, { useMemo, useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { PixelBox } from '../components/PixelBox';
import { PixelButton } from '../components/PixelButton';
import { PurchaseModal } from '../components/PurchaseModal';
import { SoundToggleButton } from '../components/SoundToggleButton';
import { CategorySceneBackground } from '../components/svg/CategorySceneBackground';
import { PixelSparkleIcon } from '../components/svg/PixelIcons';
import { useGame } from '../context/GameContext';
import { getCategoryMeta } from '../data/questions';
import { iapService } from '../services/iap';
import { COLORS, getFont } from '../theme/retroTheme';
import { CategoryId, IAPProductId } from '../types/game';

interface ExpansionPaywallScreenProps {
  categoryId: CategoryId;
  onBackToCategories: () => void;
  onContinueWithExpansion: () => void;
}

export const ExpansionPaywallScreen: React.FC<ExpansionPaywallScreenProps> = ({
  categoryId,
  onBackToCategories,
  onContinueWithExpansion,
}) => {
  const { fontsLoaded, isMuted, toggleMute, products } = useGame();
  const [selectedProductId, setSelectedProductId] =
    useState<IAPProductId | null>(null);

  const category = useMemo(() => getCategoryMeta(categoryId), [categoryId]);
  const expansionProductId = iapService.getExpansionProductId(categoryId);
  const expansionProduct = products[expansionProductId];
  const vipProduct = products.raks_vip_all_access;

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
            borderColor={COLORS.white}
            shadowColor={COLORS.arcadeShadow}
            borderWidth={4}
            style={styles.box}
            contentStyle={styles.boxContent}
          >
            <Text
              style={[
                styles.heading,
                { fontFamily: getFont('logo', fontsLoaded) },
              ]}
            >
              BU DESTEDEKİ SORULAR BİTTİ!
            </Text>

            <Text
              style={[
                styles.message,
                { fontFamily: getFont('body', fontsLoaded) },
              ]}
            >
              Sohbeti devam ettirmek için Ek Soru Paketi aç veya tüm kilitleri
              tek seferde kaldır.
            </Text>

            {/* Option 2 (VIP Highlighted) */}
            <PixelButton
              title={`VIP Paket: Tüm Kilitleri Aç (+18 Dahil) — ${vipProduct.priceString}`}
              onPress={() => setSelectedProductId('raks_vip_all_access')}
              variant="gold"
              fontsLoaded={fontsLoaded}
              leftIcon={
                <PixelSparkleIcon size={16} color={COLORS.onGoldBadge} />
              }
              style={styles.fullWidthBtn}
              textStyle={styles.vipBtnText}
            />

            {/* Option 1 + Option 3 */}
            <View style={styles.bottomRow}>
              <PixelButton
                title={`Ek Paketi Aç — ${expansionProduct.priceString}`}
                onPress={() => setSelectedProductId(expansionProductId)}
                variant="primary"
                fontsLoaded={fontsLoaded}
                style={styles.expBtn}
                textStyle={styles.expBtnText}
              />

              <PixelButton
                title="Kategorilere Dön"
                onPress={onBackToCategories}
                variant="dark"
                fontsLoaded={fontsLoaded}
                style={styles.backBtn}
                textStyle={styles.backBtnText}
              />
            </View>
          </PixelBox>
        </View>
      </SafeAreaView>

      <PurchaseModal
        visible={selectedProductId !== null}
        productId={selectedProductId}
        onClose={() => setSelectedProductId(null)}
        onSuccess={() => {
          setSelectedProductId(null);
          onContinueWithExpansion();
        }}
      />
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
    backgroundColor: 'rgba(20, 11, 41, 0.62)',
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
    borderColor: COLORS.white,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  categoryBadgeText: {
    color: COLORS.white,
    fontSize: 11,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: {
    width: '100%',
    maxWidth: 660,
  },
  boxContent: {
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 22,
    gap: 12,
  },
  heading: {
    color: COLORS.white,
    fontSize: 20,
    textAlign: 'center',
    textShadowColor: COLORS.arcadePink,
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
  },
  message: {
    color: COLORS.mutedText,
    fontSize: 16,
    lineHeight: 22,
    textAlign: 'center',
  },
  fullWidthBtn: {
    width: '100%',
  },
  vipBtnText: {
    fontSize: 16,
  },
  bottomRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
  },
  expBtn: {
    flex: 1.25,
  },
  expBtnText: {
    fontSize: 15,
  },
  backBtn: {
    flex: 0.85,
  },
  backBtnText: {
    fontSize: 15,
  },
});
