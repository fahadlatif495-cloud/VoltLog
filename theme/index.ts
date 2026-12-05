import type { TextStyle } from 'react-native';

export const colors = {
  background: '#09090B',
  card: '#141418',
  elevated: '#1E1E24',
  border: '#2C2C34',
  primary: '#D6FF4A',
  onPrimary: '#14160A',
  primaryTint: 'rgba(214,255,74,0.14)',
  primaryRgb: '214, 255, 74',
  charging: '#7DD3FC',
  chargingTint: 'rgba(125,211,252,0.14)',
  warning: '#F5C16C',
  warningTint: 'rgba(245,193,108,0.16)',
  danger: '#FF6B6B',
  dangerTint: 'rgba(255,107,107,0.14)',
  textPrimary: '#F5F5F4',
  textSecondary: '#A8A8B3',
  textMuted: '#6E6E7A',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 28,
  screen: 20,
  card: 16,
  cardGap: 10,
  section: 24,
} as const;

export const radius = {
  card: 18,
  hero: 28,
  button: 14,
  chip: 999,
  icon: 14,
} as const;

export const fonts = {
  regular: 'PlusJakartaSans_400Regular',
  semibold: 'PlusJakartaSans_600SemiBold',
  bold: 'PlusJakartaSans_700Bold',
} as const;

export const typography: Record<string, TextStyle> = {
  heroNumber: {
    fontFamily: fonts.bold,
    fontSize: 52,
    lineHeight: 56,
    letterSpacing: -1.5,
    color: colors.textPrimary,
  },
  largeStat: {
    fontFamily: fonts.bold,
    fontSize: 26,
    lineHeight: 30,
    letterSpacing: -0.6,
    color: colors.textPrimary,
  },
  screenTitle: {
    fontFamily: fonts.bold,
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.6,
    color: colors.textPrimary,
  },
  sectionHeading: {
    fontFamily: fonts.semibold,
    fontSize: 17,
    lineHeight: 22,
    color: colors.textPrimary,
  },
  cardTitle: {
    fontFamily: fonts.semibold,
    fontSize: 15,
    lineHeight: 20,
    color: colors.textPrimary,
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 20,
    color: colors.textPrimary,
  },
  caption: {
    fontFamily: fonts.regular,
    fontSize: 12,
    lineHeight: 16,
    color: colors.textMuted,
  },
  button: {
    fontFamily: fonts.semibold,
    fontSize: 15,
    lineHeight: 20,
    color: colors.onPrimary,
  },
};

export const layout = {
  tabBarHeight: 64,
  batteryRingSize: 220,
  sessionIconSize: 44,
} as const;
