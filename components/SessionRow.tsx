import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, spacing, radius, typography, layout } from '../theme';
import type { ChargingSession, SessionBadge } from '../types';

const BADGE_COLORS: Record<SessionBadge, string> = {
  Fast: colors.primary,
  Slow: colors.warning,
  Overnight: colors.charging,
};

type SessionRowProps = {
  session: ChargingSession;
};

export default function SessionRow({ session }: SessionRowProps) {
  const badgeColor = BADGE_COLORS[session.badge] || colors.textMuted;

  return (
    <View style={styles.card}>
      <View style={styles.iconBox}>
        <Ionicons name="flash" size={22} color={colors.charging} />
      </View>
      <View style={styles.middle}>
        <Text style={styles.date} numberOfLines={1}>
          {session.dateLabel}
        </Text>
        <Text style={styles.range} numberOfLines={1}>
          {`${session.from}% to ${session.to}%`}
        </Text>
      </View>
      <View style={styles.right}>
        <Text style={styles.duration}>{session.duration}</Text>
        <View style={[styles.badge, { backgroundColor: `${badgeColor}22` }]}>
          <Text style={[styles.badgeText, { color: badgeColor }]}>
            {session.badge}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: spacing.card,
    gap: spacing.md,
  },
  iconBox: {
    width: layout.sessionIconSize,
    height: layout.sessionIconSize,
    borderRadius: radius.icon,
    backgroundColor: colors.chargingTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  middle: {
    flex: 1,
    minWidth: 0,
  },
  date: {
    ...typography.cardTitle,
  },
  range: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  right: {
    alignItems: 'flex-end',
    gap: spacing.xs,
  },
  duration: {
    ...typography.body,
    color: colors.textSecondary,
  },
  badge: {
    borderRadius: radius.chip,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  badgeText: {
    ...typography.caption,
    fontFamily: fonts.semibold,
  },
});
