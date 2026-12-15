import React from 'react';
import {
  ActivityIndicator,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { PixelBox } from './PixelBox';
import { PixelButton } from './PixelButton';
import { PixelSparkleIcon } from './svg/PixelIcons';
import { useGame } from '../context/GameContext';
import { COLORS, getFont } from '../theme/retroTheme';
import { IAPProductId } from '../types/game';

interface PurchaseModalProps {
  visible: boolean;
  productId: IAPProductId | null;
  onClose: () => void;
  onSuccess: () => void;
}

export const PurchaseModal: React.FC<PurchaseModalProps> = ({
  visible,
  productId,
  onClose,
  onSuccess,
}) => {
  const {
    fontsLoaded,
    products,
    isMockIAP,
    isPurchasing,
    purchaseProduct,
    restorePurchases,
  } = useGame();

  const [errorMsg, setErrorMsg] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (visible) {
      setErrorMsg(null);
    }
  }, [visible, productId]);

  if (!productId) return null;
  const product = products[productId];

  const handleBuy = async () => {
    setErrorMsg(null);
    const res = await purchaseProduct(productId);
    if (res.success) {
      onSuccess();
    } else if (!res.cancelled && res.errorMessage) {
      setErrorMsg(res.errorMessage);
    }
  };

  const handleRestore = async () => {
    setErrorMsg(null);
    const res = await restorePurchases();
    const hasAnyUnlock =
      res.entitlements.isVipAllAccess ||
      res.entitlements.unlockedAdultDeck ||
      Object.values(res.entitlements.unlockedExpansions).some(Boolean);
    if (res.success && hasAnyUnlock) {
      onSuccess();
    } else if (res.errorMessage) {
      setErrorMsg(res.errorMessage);
    } else {
      setErrorMsg('Geri yüklenecek önceki satın alım bulunamadı.');
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      supportedOrientations={['landscape', 'landscape-left', 'landscape-right']}
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        <PixelBox
          backgroundColor="#261647"
          borderColor={COLORS.lockGold}
          style={styles.modalBox}
          contentStyle={styles.modalContent}
        >
          <View style={styles.headerRow}>
            <PixelSparkleIcon size={20} color={COLORS.lockGold} />
            <Text
              style={[
                styles.title,
                { fontFamily: getFont('bodyBold', fontsLoaded) },
              ]}
            >
              {product.title}
            </Text>
            {isMockIAP ? (
              <View style={styles.mockBadge}>
                <Text
                  style={[
                    styles.mockBadgeText,
                    { fontFamily: getFont('logo', fontsLoaded) },
                  ]}
                >
                  TEST
                </Text>
              </View>
            ) : null}
          </View>

          <Text
            style={[
              styles.description,
              { fontFamily: getFont('body', fontsLoaded) },
            ]}
          >
            {product.description}
          </Text>

          <View style={styles.perkBanner}>
            <Text
              style={[
                styles.perkText,
                { fontFamily: getFont('bodyBold', fontsLoaded) },
              ]}
            >
              ★ Tek seferlik alım • Tamamen reklamsız ve offline oynanabilir!
            </Text>
          </View>

          {errorMsg ? (
            <Text
              style={[
                styles.errorText,
                { fontFamily: getFont('body', fontsLoaded) },
              ]}
            >
              {errorMsg}
            </Text>
          ) : null}

          <View style={styles.actionsRow}>
            {isPurchasing ? (
              <ActivityIndicator size="small" color={COLORS.lockGold} />
            ) : (
              <>
                <PixelButton
                  title={`Satın Al (${product.priceString})`}
                  onPress={handleBuy}
                  variant="gold"
                  fontsLoaded={fontsLoaded}
                  style={styles.buyBtn}
                />
                <PixelButton
                  title="Vazgeç"
                  onPress={onClose}
                  variant="dark"
                  fontsLoaded={fontsLoaded}
                />
              </>
            )}
          </View>

          <Pressable
            onPress={handleRestore}
            disabled={isPurchasing}
            style={styles.restoreLink}
          >
            <Text
              style={[
                styles.restoreText,
                { fontFamily: getFont('body', fontsLoaded) },
              ]}
            >
              Önceki Satın Alımları Geri Yükle
            </Text>
          </Pressable>
        </PixelBox>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(8, 5, 18, 0.82)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  modalBox: {
    width: '100%',
    maxWidth: 480,
  },
  modalContent: {
    padding: 18,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  title: {
    color: COLORS.lockGold,
    fontSize: 20,
    flex: 1,
  },
  mockBadge: {
    backgroundColor: COLORS.secondaryBtn,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  mockBadgeText: {
    color: COLORS.pixelBlack,
    fontSize: 10,
  },
  description: {
    color: COLORS.cream,
    fontSize: 15,
    lineHeight: 20,
    marginBottom: 10,
  },
  perkBanner: {
    backgroundColor: 'rgba(46, 196, 182, 0.18)',
    borderWidth: 2,
    borderColor: COLORS.secondaryBtn,
    paddingVertical: 6,
    paddingHorizontal: 10,
    marginBottom: 14,
  },
  perkText: {
    color: '#9DF7EE',
    fontSize: 13,
  },
  errorText: {
    color: '#FF758F',
    fontSize: 13,
    marginBottom: 10,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  buyBtn: {
    flex: 1,
  },
  restoreLink: {
    marginTop: 12,
    alignItems: 'center',
  },
  restoreText: {
    color: COLORS.mutedText,
    fontSize: 13,
    textDecorationLine: 'underline',
  },
});
