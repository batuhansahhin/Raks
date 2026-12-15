import React from 'react';
import { StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { COLORS } from '../theme/retroTheme';

interface PixelBoxProps {
  children: React.ReactNode;
  backgroundColor?: string;
  borderColor?: string;
  innerHighlightColor?: string;
  shadowColor?: string;
  borderWidth?: number;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
}

/**
 * 8-bit/16-bit retro pixel-framed container with hard pixel shadow,
 * outer pixel outline, and inner top/left bevel highlight.
 */
export const PixelBox: React.FC<PixelBoxProps> = ({
  children,
  backgroundColor = COLORS.purpleCard,
  borderColor = COLORS.white,
  innerHighlightColor = 'rgba(255, 255, 255, 0.16)',
  shadowColor = COLORS.pixelBlack,
  borderWidth = 4,
  style,
  contentStyle,
}) => {
  return (
    <View style={[styles.wrapper, style]}>
      {/* Hard pixel offset drop shadow */}
      <View
        style={[
          styles.hardShadow,
          { backgroundColor: shadowColor },
        ]}
        pointerEvents="none"
      />
      {/* Main pixel frame */}
      <View
        style={[
          styles.frame,
          {
            backgroundColor,
            borderColor,
            borderWidth,
          },
        ]}
      >
        {/* Inner top pixel bevel */}
        <View
          style={[styles.topBevel, { backgroundColor: innerHighlightColor }]}
          pointerEvents="none"
        />
        <View style={[styles.content, contentStyle]}>{children}</View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    position: 'relative',
  },
  hardShadow: {
    position: 'absolute',
    top: 6,
    left: 6,
    right: -6,
    bottom: -6,
  },
  frame: {
    position: 'relative',
    overflow: 'hidden',
  },
  topBevel: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
  },
  content: {
    padding: 16,
  },
});
