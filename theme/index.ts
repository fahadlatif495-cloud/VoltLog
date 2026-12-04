import type { TextStyle } from 'react-native';

export const colors = {
  background: '#0B1220',
  card: '#121B2F',
  elevated: '#1A2540',
  border: '#243352',
  primary: '#22C55E',
  primaryTint: 'rgba(34,197,94,0.12)',
  charging: '#38BDF8',
  chargingTint: 'rgba(56,189,248,0.12)',
  warning: '#F59E0B',
  danger: '#EF4444',
  textPrimary: '#F1F5F9',
  textSecondary: '#94A3B8',
  textMuted: '#64748B',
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
  cardGap: 12,
  section: 28,
} as const;

export const radius = {
  card: 20,
  hero: 28,
  button: 14,
  chip: 999,
  icon: 12,
} as const;

export const typography: Record<string, TextStyle> = {
  heroNumber: {
    fontFamily: 'Inter_700Bold',
    fontSize: 56,
    lineHeight: 56 * 1.4,
    color: colors.textPrimary,
  },
  largeStat: {
    fontFamily: 'Inter_700Bold',
    fontSize: 28,
    lineHeight: 28 * 1.4,
    color: colors.textPrimary,
  },
  screenTitle: {
    fontFamily: 'Inter_700Bold',
    fontSize: 24,
    lineHeight: 24 * 1.4,
    color: colors.textPrimary,
  },
  sectionHeading: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 18,
    lineHeight: 18 * 1.4,
    color: colors.textPrimary,
  },
  cardTitle: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    lineHeight: 16 * 1.4,
    color: colors.textPrimary,
  },
  body: {
    fontFamily: 'Inter_400Regular',
    fontSize: 14,
    lineHeight: 14 * 1.4,
    color: colors.textPrimary,
  },
  caption: {
    fontFamily: 'Inter_400Regular',
    fontSize: 12,
    lineHeight: 12 * 1.4,
    color: colors.textMuted,
  },
  button: {
    fontFamily: 'Inter_600SemiBold',
    fontSize: 16,
    lineHeight: 16 * 1.4,
    color: colors.textPrimary,
  },
};

export const layout = {
  tabBarHeight: 68,
  batteryRingSize: 220,
  sessionIconSize: 44,
} as const;
