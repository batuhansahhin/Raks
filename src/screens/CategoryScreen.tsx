import React, { useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { AgeVerificationModal } from '../components/AgeVerificationModal';
import { PixelBox } from '../components/PixelBox';
import { PurchaseModal } from '../components/PurchaseModal';
import { NightCityBridgeBackground } from '../components/svg/NightCityBridgeBackground';
import {
  PixelBackArrowIcon,
  PixelCoffeeIcon,
  PixelHeartIcon,
  PixelLockIcon,
  PixelUsersIcon,
} from '../components/svg/PixelIcons';
import { useGame } from '../context/GameContext';
import { CATEGORIES, getQuestionsForCategory } from '../data/questions';
import { soundService } from '../services/sound';
import { COLORS, getFont } from '../theme/retroTheme';
import { CategoryId, CategoryMeta, IAPProductId } from '../types/game';

interface CategoryScreenProps {
  onBack: () => void;
  onSelectCategory: (
    categoryId: CategoryId,
    status: 'ready' | 'needs_expansion' | 'completed_all'
  ) => void;
}

export const CategoryScreen: React.FC<CategoryScreenProps> = ({
  onBack,
  onSelectCategory,
}) => {
  const { fontsLoaded, entitlements, products, seenByCategory } = useGame();

  const [ageGateVisible, setAgeGateVisible] = useState(false);
  const [pendingProductId, setPendingProductId] =
    useState<IAPProductId | null>(null);
  const [pendingCategoryAfterPurchase, setPendingCategoryAfterPurchase] =
    useState<CategoryId | null>(null);

  const proceedToCategory = (cat: CategoryMeta) => {
    const isLocked = cat.isPremiumDeck && !entitlements.unlockedAdultDeck;
    if (isLocked && cat.productId) {
      void soundService.play('locked');
      setPendingCategoryAfterPurchase(cat.id);
      setPendingProductId(cat.productId);
      return;
    }

    void soundService.play('click');
    const includeExpansion = entitlements.unlockedExpansions[cat.id];
    const pool = getQuestionsForCategory(cat.id, includeExpansion);
    const seen = seenByCategory[cat.id] ?? [];
    const remaining = pool.filter((q) => !seen.includes(q.id));

    if (remaining.length > 0) {
      onSelectCategory(cat.id, 'ready');
    } else if (cat.id === 'yetiskin_18' || includeExpansion) {
      onSelectCategory(cat.id, 'completed_all');
    } else {
      onSelectCategory(cat.id, 'needs_expansion');
    }
  };

  const handleCardPress = (cat: CategoryMeta) => {
    if (cat.id === 'yetiskin_18') {
      void soundService.play('click');
      setAgeGateVisible(true);
      return;
    }
    proceedToCategory(cat);
  };

  const handleAgeConfirm = () => {
    setAgeGateVisible(false);
    const adultCat = CATEGORIES.find((c) => c.id === 'yetiskin_18');
    if (adultCat) {
      proceedToCategory(adultCat);
    }
  };

  const handlePurchaseSuccess = () => {
    const catToOpen = pendingCategoryAfterPurchase;
    setPendingProductId(null);
    setPendingCategoryAfterPurchase(null);
    if (catToOpen) {
      onSelectCategory(catToOpen, 'ready');
    }
  };

  const renderCategoryIcon = (catId: CategoryId) => {
    switch (catId) {
      case 'arkadas_meclisi':
        return <PixelUsersIcon size={24} color={COLORS.arcadeCyan} />;
      case 'ilk_bulusma':
        return <PixelCoffeeIcon size={24} color={COLORS.campfireOrange} />;
      case 'ciftler_gecesi':
        return <PixelHeartIcon size={24} color={COLORS.arcadePink} />;
      case 'yetiskin_18':
        return <PixelLockIcon size={24} color={COLORS.goldBadge} />;
    }
  };

  return (
    <View style={styles.container}>
      <NightCityBridgeBackground />

      <SafeAreaView style={styles.safeArea}>
        {/* Header */}
        <View style={styles.topBar}>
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
              styles.headerTitle,
              { fontFamily: getFont('logo', fontsLoaded) },
            ]}
          >
            KATEGORİ SEÇ
          </Text>

          <View style={styles.deckCountBadge}>
            <Text
              style={[
                styles.deckCountText,
                { fontFamily: getFont('logo', fontsLoaded) },
              ]}
            >
              {entitlements.isVipAllAccess ? 'VIP AÇIK' : '4 DESTE'}
            </Text>
          </View>
        </View>

        {/* Clean Horizontal 4-Card Row (Zero Empty Vertical Gaps) */}
        <View style={styles.cardsCenter}>
          <View style={styles.cardsRow}>
            {CATEGORIES.map((cat) => {
              const isLocked =
                cat.isPremiumDeck && !entitlements.unlockedAdultDeck;
              const hasExpansion = entitlements.unlockedExpansions[cat.id];
              const pool = getQuestionsForCategory(cat.id, hasExpansion);
              const priceLabel = cat.productId
                ? products[cat.productId].priceString
                : cat.defaultPriceLabel;

              return (
                <Pressable
                  key={cat.id}
                  onPress={() => handleCardPress(cat)}
                  style={({ pressed }) => [
                    styles.cardSlot,
                    pressed && styles.cardPressed,
                  ]}
                >
                  <PixelBox
                    backgroundColor={
                      isLocked ? COLORS.crimsonLocked : COLORS.retroViolet
                    }
                    borderColor={isLocked ? COLORS.goldBadge : COLORS.white}
                    shadowColor={COLORS.arcadeShadow}
                    borderWidth={4}
                    style={styles.cardBox}
                    contentStyle={styles.cardContent}
                  >
                    <View style={styles.cardBody}>
                      <View style={styles.cardTopRow}>
                        {renderCategoryIcon(cat.id)}
                        {isLocked ? (
                          <View style={styles.priceBadge}>
                            <Text
                              style={[
                                styles.priceText,
                                { fontFamily: getFont('logo', fontsLoaded) },
                              ]}
                            >
                              {priceLabel}
                            </Text>
                          </View>
                        ) : (
                          <View style={styles.freeBadge}>
                            <Text
                              style={[
                                styles.freeBadgeText,
                                { fontFamily: getFont('logo', fontsLoaded) },
                              ]}
                            >
                              {hasExpansion ? 'EK' : 'ÜCRETSİZ'}
                            </Text>
                          </View>
                        )}
                      </View>

                      <Text
                        style={[
                          styles.cardTitle,
                          {
                            color: isLocked ? COLORS.goldBadge : COLORS.white,
                            fontFamily: getFont('bodyBold', fontsLoaded),
                          },
                        ]}
                        numberOfLines={2}
                      >
                        {cat.title}
                      </Text>

                      <Text
                        style={[
                          styles.cardSubtitle,
                          {
                            color: isLocked ? COLORS.white : COLORS.mutedText,
                            fontFamily: getFont('body', fontsLoaded),
                          },
                        ]}
                        numberOfLines={3}
                      >
                        {cat.subtitle}
                      </Text>
                    </View>

                    <View
                      style={[
                        styles.cardFooter,
                        {
                          borderTopColor: isLocked
                            ? 'rgba(255, 215, 0, 0.45)'
                            : 'rgba(255, 255, 255, 0.35)',
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.footerLeft,
                          {
                            color: isLocked ? COLORS.goldBadge : COLORS.white,
                            fontFamily: getFont('bodyBold', fontsLoaded),
                          },
                        ]}
                      >
                        {isLocked ? 'KİLİTLİ' : `${pool.length} Kart`}
                      </Text>
                      <Text
                        style={[
                          styles.footerRight,
                          {
                            color: isLocked ? COLORS.white : COLORS.arcadeCyan,
                            fontFamily: getFont('bodyBold', fontsLoaded),
                          },
                        ]}
                      >
                        {isLocked ? 'KİLİDİ AÇ →' : 'OYNA →'}
                      </Text>
                    </View>
                  </PixelBox>
                </Pressable>
              );
            })}
          </View>
        </View>
      </SafeAreaView>

      <AgeVerificationModal
        visible={ageGateVisible}
        onConfirm={handleAgeConfirm}
        onCancel={() => setAgeGateVisible(false)}
      />

      <PurchaseModal
        visible={pendingProductId !== null}
        productId={pendingProductId}
        onClose={() => {
          setPendingProductId(null);
          setPendingCategoryAfterPurchase(null);
        }}
        onSuccess={handlePurchaseSuccess}
      />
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
    paddingHorizontal: 24,
    paddingVertical: 14,
  },
  topBar: {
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
  headerTitle: {
    fontSize: 22,
    color: COLORS.white,
    letterSpacing: 1.5,
    textShadowColor: COLORS.arcadePink,
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 0,
  },
  deckCountBadge: {
    backgroundColor: COLORS.midnightViolet,
    borderWidth: 2,
    borderColor: COLORS.arcadeCyan,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  deckCountText: {
    color: COLORS.arcadeCyan,
    fontSize: 10,
  },
  cardsCenter: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardsRow: {
    width: '100%',
    maxWidth: 860,
    flexDirection: 'row',
    gap: 12,
    alignItems: 'stretch',
  },
  cardSlot: {
    flex: 1,
  },
  cardPressed: {
    transform: [{ translateY: 2 }, { translateX: 2 }],
  },
  cardBox: {
    width: '100%',
  },
  cardContent: {
    padding: 12,
    justifyContent: 'space-between',
    height: 204,
  },
  cardBody: {
    gap: 8,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  freeBadge: {
    backgroundColor: COLORS.midnightViolet,
    borderWidth: 2,
    borderColor: COLORS.arcadeCyan,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  freeBadgeText: {
    color: COLORS.arcadeCyan,
    fontSize: 8,
  },
  priceBadge: {
    backgroundColor: COLORS.goldBadge,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  priceText: {
    color: COLORS.onGoldBadge,
    fontSize: 9,
  },
  cardTitle: {
    fontSize: 16,
    lineHeight: 20,
  },
  cardSubtitle: {
    fontSize: 12,
    lineHeight: 16,
  },
  cardFooter: {
    borderTopWidth: 2,
    paddingTop: 8,
    marginTop: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  footerLeft: {
    fontSize: 12,
  },
  footerRight: {
    fontSize: 12,
  },
});
