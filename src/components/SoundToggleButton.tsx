import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { PixelSoundOffIcon, PixelSoundOnIcon } from './svg/PixelIcons';
import { COLORS } from '../theme/retroTheme';

interface SoundToggleButtonProps {
  muted: boolean;
  onToggle: () => void;
}

export const SoundToggleButton: React.FC<SoundToggleButtonProps> = ({
  muted,
  onToggle,
}) => {
  return (
    <Pressable
      onPress={onToggle}
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
      ]}
      accessibilityLabel={muted ? 'Sesi aç' : 'Sesi kapat'}
    >
      <View style={styles.inner}>
        {muted ? <PixelSoundOffIcon size={20} /> : <PixelSoundOnIcon size={20} />}
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.darkBtn,
    borderWidth: 3,
    borderColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: COLORS.pixelBlack,
    shadowOffset: { width: 3, height: 3 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  pressed: {
    transform: [{ translateY: 2 }, { translateX: 2 }],
  },
  inner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
