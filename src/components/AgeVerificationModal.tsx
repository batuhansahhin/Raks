import React from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';
import { PixelBox } from './PixelBox';
import { PixelButton } from './PixelButton';
import { PixelLockIcon } from './svg/PixelIcons';
import { useGame } from '../context/GameContext';
import { COLORS, getFont } from '../theme/retroTheme';

interface AgeVerificationModalProps {
  visible: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export const AgeVerificationModal: React.FC<AgeVerificationModalProps> = ({
  visible,
  onConfirm,
  onCancel,
}) => {
  const { fontsLoaded } = useGame();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      supportedOrientations={['landscape', 'landscape-left', 'landscape-right']}
      onRequestClose={onCancel}
    >
      <View style={styles.backdrop}>
        <PixelBox
          backgroundColor={COLORS.deepMaroon}
          borderColor={COLORS.goldBadge}
          shadowColor={COLORS.arcadeShadow}
          borderWidth={4}
          style={styles.modalBox}
          contentStyle={styles.content}
        >
          <View style={styles.badge}>
            <PixelLockIcon size={20} color={COLORS.goldBadge} />
            <Text
              style={[
                styles.title,
                { fontFamily: getFont('logo', fontsLoaded) },
              ]}
            >
              +18 YAŞ DOĞRULAMA
            </Text>
          </View>

          <Text
            style={[
              styles.body,
              { fontFamily: getFont('body', fontsLoaded) },
            ]}
          >
            Bu kategori +18 içerik barındırır. Devam etmek için 18 yaşından
            büyük olduğunuzu onaylayın.
          </Text>

          <View style={styles.actions}>
            <PixelButton
              title="18 Yaşından Büyüğüm"
              onPress={onConfirm}
              variant="primary"
              fontsLoaded={fontsLoaded}
              style={styles.confirmBtn}
            />
            <PixelButton
              title="Vazgeç"
              onPress={onCancel}
              variant="dark"
              fontsLoaded={fontsLoaded}
            />
          </View>
        </PixelBox>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(20, 11, 41, 0.84)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  modalBox: {
    width: '100%',
    maxWidth: 500,
  },
  content: {
    alignItems: 'center',
    padding: 20,
    gap: 16,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: COLORS.crimsonLocked,
    borderWidth: 2,
    borderColor: COLORS.goldBadge,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  title: {
    color: COLORS.goldBadge,
    fontSize: 15,
    letterSpacing: 1,
  },
  body: {
    color: COLORS.white,
    fontSize: 18,
    lineHeight: 25,
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    width: '100%',
  },
  confirmBtn: {
    flex: 1,
  },
});
