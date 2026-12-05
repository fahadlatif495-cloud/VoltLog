import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, typography, layout, spacing, radius } from '../theme';

const STROKE = 14;
const SIZE = layout.batteryRingSize;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

type BatteryRingProps = {
  percent: number | null;
  status: string;
  subtitle: string;
  pluggedIn?: boolean;
};

export default function BatteryRing({
  percent,
  status,
  subtitle,
  pluggedIn = false,
}: BatteryRingProps) {
  const known = percent !== null;
  const progress = known ? Math.min(Math.max(percent, 0), 100) / 100 : 0;
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress);
  const statusColor = pluggedIn ? colors.charging : colors.textSecondary;

  return (
    <View style={styles.wrapper}>
      <Svg width={SIZE} height={SIZE} style={styles.svg}>
        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke={colors.elevated}
          strokeWidth={STROKE}
          fill="none"
        />
        <Circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          stroke={colors.primary}
          strokeWidth={STROKE}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
          strokeDashoffset={strokeDashoffset}
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
        />
      </Svg>
      <View style={styles.center}>
        <Text style={styles.percent}>{known ? `${percent}%` : '—'}</Text>
        <View
          style={[
            styles.statusRow,
            !pluggedIn && styles.statusRowIdle,
          ]}
        >
          <Ionicons
            name={pluggedIn ? 'flash' : 'battery-half'}
            size={16}
            color={statusColor}
          />
          <Text style={[styles.status, { color: statusColor }]}>{status}</Text>
        </View>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: SIZE,
    height: SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  svg: {
    position: 'absolute',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
  },
  percent: {
    ...typography.heroNumber,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginTop: spacing.sm,
    backgroundColor: colors.chargingTint,
    borderRadius: radius.chip,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  statusRowIdle: {
    backgroundColor: colors.elevated,
  },
  status: {
    ...typography.caption,
    color: colors.charging,
    fontFamily: fonts.semibold,
  },
  subtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
});
