import { Platform } from 'react-native';

/**
 * RAKS GAMES — Retro 8-Bit Arcade Design System Tokens
 */
export const COLORS = {
  // Core brand & surfaces
  primary: '#5E3596',
  retroViolet: '#5E3596',
  primaryHover: '#7249AB',
  primaryDeep: '#411379',

  surface: '#140B29',
  midnightViolet: '#140B29',
  skyIndigo: '#2B2D7F',
  brickCoral: '#E86A73',
  plumShade: '#7B4B94',
  neonPurple: '#6A2C91',

  // High-contrast accents
  arcadePink: '#FF0055',
  arcadePinkDeep: '#BE003D',
  arcadeShadow: '#1A0B2E',
  arcadeCyan: '#2CE8F5',
  campfireOrange: '#F7941D',
  campfireYellow: '#FFF200',

  // Premium / Locked / Alert
  goldBadge: '#FFD700',
  onGoldBadge: '#140B29',
  deepMaroon: '#2D0A1E',
  crimsonLocked: '#91002D',

  // Legacy aliases kept for compatibility
  nightBg: '#140B29',
  nightDeep: '#0E071F',
  daySkyTop: '#2B2D7F',
  purpleCard: '#5E3596',
  purpleCardDark: '#411379',
  purpleCardLight: '#8E66C7',
  burgundyBox: '#2D0A1E',
  burgundyDark: '#1A0511',
  burgundyLight: '#6B1C40',

  primaryBtn: '#BE003D',
  primaryBtnShadow: '#7A0027',
  primaryBtnHighlight: '#FF4D88',

  secondaryBtn: '#2CE8F5',
  secondaryBtnShadow: '#1298A6',
  secondaryBtnHighlight: '#8BF5FC',

  goldBtn: '#FFD700',
  goldBtnShadow: '#B39700',
  goldBtnHighlight: '#FFF080',

  darkBtn: '#140B29',
  darkBtnShadow: '#090414',
  darkBtnHighlight: '#35225C',

  white: '#FFFFFF',
  cream: '#FFFFFF',
  mutedText: '#CDC0E8',
  pixelBlack: '#1A0B2E',
  pixelBorder: '#FFFFFF',
  lockGold: '#FFD700',
  overlayDark: 'rgba(20, 11, 41, 0.72)',
};

const FALLBACK_MONO = Platform.select({
  ios: 'Courier New',
  android: 'monospace',
  default: 'monospace',
});

export const FONTS = {
  logo: 'Silkscreen_700Bold',
  logoRegular: 'Silkscreen_400Regular',
  body: 'PixelifySans_500Medium',
  bodyBold: 'PixelifySans_700Bold',
  bodyRegular: 'PixelifySans_400Regular',
  fallback: FALLBACK_MONO,
};

export function getFont(
  family: keyof typeof FONTS,
  fontsLoaded: boolean
): string {
  if (!fontsLoaded) {
    return FONTS.fallback;
  }
  return FONTS[family];
}

export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};
