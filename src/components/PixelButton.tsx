import React, { useState } from 'react';
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { hapticService } from '../services/haptics';
import { soundService, RetroSoundName } from '../services/sound';
import { COLORS, getFont } from '../theme/retroTheme';

export type PixelButtonVariant =
  | 'primary'
  | 'secondary'
  | 'gold'
  | 'dark'
  | 'lavender';

interface PixelButtonProps {
  title: string;
  onPress: () => void;
  variant?: PixelButtonVariant;
  fontsLoaded?: boolean;
  disabled?: boolean;
  soundName?: RetroSoundName;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  leftIcon?: React.ReactNode;
}

const VARIANT_PALETTE: Record<
  PixelButtonVariant,
  { bg: string; shadow: string; highlight: string; text: string }
> = {
  primary: {
    bg: COLORS.primaryBtn,
    shadow: COLORS.primaryBtnShadow,
    highlight: COLORS.primaryBtnHighlight,
    text: COLORS.white,
  },
  secondary: {
    bg: COLORS.secondaryBtn,
    shadow: COLORS.secondaryBtnShadow,
    highlight: COLORS.secondaryBtnHighlight,
    text: COLORS.pixelBlack,
  },
  gold: {
    bg: COLORS.goldBtn,
    shadow: COLORS.goldBtnShadow,
    highlight: COLORS.goldBtnHighlight,
    text: COLORS.pixelBlack,
  },
  dark: {
    bg: COLORS.darkBtn,
    shadow: COLORS.darkBtnShadow,
    highlight: COLORS.darkBtnHighlight,
    text: COLORS.white,
  },
  lavender: {
    bg: '#9C7AE6',
    shadow: '#6E50B8',
    highlight: '#C2A8FF',
    text: COLORS.white,
  },
};

export const PixelButton: React.FC<PixelButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  fontsLoaded = true,
  disabled = false,
  soundName = 'click',
  style,
  textStyle,
  leftIcon,
}) => {
  const [pressed, setPressed] = useState(false);
  const palette = VARIANT_PALETTE[variant];

  const handlePress = () => {
    if (disabled) return;
    void soundService.play(soundName);
    void hapticService.light();
    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      disabled={disabled}
      style={[styles.outerContainer, style, disabled && styles.disabled]}
    >
      {/* Hard pixel shadow */}
      <View
        style={[
          styles.shadowLayer,
          { backgroundColor: COLORS.pixelBlack },
        ]}
      />
      {/* Button face */}
      <View
        style={[
          styles.face,
          {
            backgroundColor: palette.bg,
            borderColor: COLORS.white,
            transform: [{ translateY: pressed ? 3 : 0 }, { translateX: pressed ? 3 : 0 }],
          },
        ]}
      >
        <View
          style={[styles.topHighlight, { backgroundColor: palette.highlight }]}
          pointerEvents="none"
        />
        <View
          style={[styles.bottomShade, { backgroundColor: palette.shadow }]}
          pointerEvents="none"
        />
        <View style={styles.labelRow}>
          {leftIcon ? <View style={styles.iconSlot}>{leftIcon}</View> : null}
          <Text
            style={[
              styles.text,
              {
                color: palette.text,
                fontFamily: getFont('bodyBold', fontsLoaded),
              },
              textStyle,
            ]}
            numberOfLines={1}
          >
            {title}
          </Text>
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  outerContainer: {
    position: 'relative',
  },
  disabled: {
    opacity: 0.55,
  },
  shadowLayer: {
    position: 'absolute',
    top: 4,
    left: 4,
    right: -4,
    bottom: -4,
  },
  face: {
    borderWidth: 3,
    paddingVertical: 11,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  topHighlight: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
  },
  bottomShade: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 4,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconSlot: {
    marginRight: 8,
  },
  text: {
    fontSize: 18,
    letterSpacing: 0.5,
  },
});
