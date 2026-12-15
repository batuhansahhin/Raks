import React from 'react';
import Svg, { Rect } from 'react-native-svg';

interface IconProps {
  size?: number;
  color?: string;
}

export const PixelLockIcon: React.FC<IconProps> = ({
  size = 20,
  color = '#FFD700',
}) => (
  <Svg width={size} height={size} viewBox="0 0 16 16">
    <Rect x="5" y="1" width="6" height="2" fill={color} />
    <Rect x="4" y="3" width="2" height="4" fill={color} />
    <Rect x="10" y="3" width="2" height="4" fill={color} />
    <Rect x="2" y="7" width="12" height="8" fill={color} />
    <Rect x="7" y="10" width="2" height="3" fill="#2D0A1E" />
  </Svg>
);

export const PixelBackArrowIcon: React.FC<IconProps> = ({
  size = 20,
  color = '#FFFFFF',
}) => (
  <Svg width={size} height={size} viewBox="0 0 16 16">
    <Rect x="6" y="2" width="2" height="2" fill={color} />
    <Rect x="4" y="4" width="2" height="2" fill={color} />
    <Rect x="2" y="6" width="12" height="4" fill={color} />
    <Rect x="4" y="10" width="2" height="2" fill={color} />
    <Rect x="6" y="12" width="2" height="2" fill={color} />
  </Svg>
);

export const PixelSoundOnIcon: React.FC<IconProps> = ({
  size = 20,
  color = '#FFFFFF',
}) => (
  <Svg width={size} height={size} viewBox="0 0 16 16">
    <Rect x="2" y="6" width="3" height="4" fill={color} />
    <Rect x="5" y="4" width="2" height="8" fill={color} />
    <Rect x="7" y="2" width="2" height="12" fill={color} />
    <Rect x="11" y="5" width="2" height="6" fill={color} />
    <Rect x="13" y="3" width="2" height="10" fill={color} />
  </Svg>
);

export const PixelSoundOffIcon: React.FC<IconProps> = ({
  size = 20,
  color = '#FF0055',
}) => (
  <Svg width={size} height={size} viewBox="0 0 16 16">
    <Rect x="2" y="6" width="3" height="4" fill="#FFFFFF" />
    <Rect x="5" y="4" width="2" height="8" fill="#FFFFFF" />
    <Rect x="7" y="2" width="2" height="12" fill="#FFFFFF" />
    <Rect x="11" y="5" width="2" height="2" fill={color} />
    <Rect x="13" y="7" width="2" height="2" fill={color} />
    <Rect x="11" y="9" width="2" height="2" fill={color} />
    <Rect x="13" y="5" width="2" height="2" fill={color} />
    <Rect x="11" y="7" width="2" height="2" fill={color} />
    <Rect x="13" y="9" width="2" height="2" fill={color} />
  </Svg>
);

export const PixelGearIcon: React.FC<IconProps> = ({
  size = 20,
  color = '#FFFFFF',
}) => (
  <Svg width={size} height={size} viewBox="0 0 16 16">
    <Rect x="6" y="1" width="4" height="2" fill={color} />
    <Rect x="6" y="13" width="4" height="2" fill={color} />
    <Rect x="1" y="6" width="2" height="4" fill={color} />
    <Rect x="13" y="6" width="2" height="4" fill={color} />
    <Rect x="3" y="3" width="2" height="2" fill={color} />
    <Rect x="11" y="3" width="2" height="2" fill={color} />
    <Rect x="3" y="11" width="2" height="2" fill={color} />
    <Rect x="11" y="11" width="2" height="2" fill={color} />
    <Rect x="4" y="4" width="8" height="8" fill={color} />
    <Rect x="6" y="6" width="4" height="4" fill="#5E3596" />
  </Svg>
);

export const PixelUsersIcon: React.FC<IconProps> = ({
  size = 24,
  color = '#2CE8F5',
}) => (
  <Svg width={size} height={size} viewBox="0 0 16 16">
    <Rect x="3" y="2" width="4" height="4" fill={color} />
    <Rect x="9" y="3" width="4" height="3" fill={color} />
    <Rect x="1" y="8" width="8" height="6" fill={color} />
    <Rect x="9" y="8" width="6" height="6" fill={color} />
  </Svg>
);

export const PixelCoffeeIcon: React.FC<IconProps> = ({
  size = 24,
  color = '#F7941D',
}) => (
  <Svg width={size} height={size} viewBox="0 0 16 16">
    <Rect x="7" y="1" width="2" height="3" fill={color} />
    <Rect x="2" y="6" width="9" height="7" fill={color} />
    <Rect x="11" y="7" width="3" height="4" fill={color} />
    <Rect x="4" y="14" width="6" height="1" fill={color} />
  </Svg>
);

export const PixelHeartIcon: React.FC<IconProps> = ({
  size = 24,
  color = '#FF0055',
}) => (
  <Svg width={size} height={size} viewBox="0 0 16 16">
    <Rect x="2" y="3" width="4" height="2" fill={color} />
    <Rect x="10" y="3" width="4" height="2" fill={color} />
    <Rect x="1" y="5" width="14" height="4" fill={color} />
    <Rect x="3" y="9" width="10" height="2" fill={color} />
    <Rect x="5" y="11" width="6" height="2" fill={color} />
    <Rect x="7" y="13" width="2" height="1" fill={color} />
  </Svg>
);

export const PixelSparkleIcon: React.FC<IconProps> = ({
  size = 18,
  color = '#FFD700',
}) => (
  <Svg width={size} height={size} viewBox="0 0 16 16">
    <Rect x="7" y="1" width="2" height="14" fill={color} />
    <Rect x="1" y="7" width="14" height="2" fill={color} />
    <Rect x="5" y="5" width="6" height="6" fill="#FFFFFF" />
  </Svg>
);

export const PixelRestoreIcon: React.FC<IconProps> = ({
  size = 20,
  color = '#FFD700',
}) => (
  <Svg width={size} height={size} viewBox="0 0 16 16">
    <Rect x="6" y="2" width="4" height="2" fill={color} />
    <Rect x="4" y="4" width="2" height="2" fill={color} />
    <Rect x="10" y="4" width="2" height="2" fill={color} />
    <Rect x="2" y="6" width="12" height="6" fill={color} />
    <Rect x="6" y="12" width="4" height="2" fill={color} />
  </Svg>
);
