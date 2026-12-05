import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fonts, spacing, radius, typography } from '../theme';
import type { Tip, TipIconColor } from '../types';

const ICON_MAP: Record<TipIconColor, string> = {
  primary: colors.primary,
  warning: colors.warning,
  charging: colors.charging,
  danger: colors.danger,
};

const TINT_MAP: Record<TipIconColor, string> = {
  primary: colors.primaryTint,
  warning: colors.warningTint,
  charging: colors.chargingTint,
  danger: colors.dangerTint,
};

type TipCardProps = {
  tip: Tip;
};

export default function TipCard({ tip }: TipCardProps) {
  const iconColor = ICON_MAP[tip.iconColor] || colors.primary;
  const tint = TINT_MAP[tip.iconColor] || colors.primaryTint;
  const isImportant = tip.chip === 'Important';

  return (
    <View style={styles.card}>
      <View style={[styles.iconBox, { backgroundColor: tint }]}>
        <Ionicons name={tip.icon} size={22} color={iconColor} />
      </View>
      <View style={styles.content}>
        <View style={styles.topRow}>
          <Text style={styles.title} numberOfLines={1}>
            {tip.title}
          </Text>
          <View
            style={[
              styles.chip,
              isImportant ? styles.chipImportant : styles.chipEasy,
            ]}
          >
            <Text
              style={[
                styles.chipText,
                isImportant ? styles.chipTextImportant : styles.chipTextEasy,
              ]}
            >
              {tip.chip}
            </Text>
          </View>
        </View>
        <Text style={styles.explanation} numberOfLines={2}>
          {tip.explanation}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: spacing.card,
    gap: spacing.md,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: radius.icon,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    minWidth: 0,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  title: {
    ...typography.cardTitle,
    flex: 1,
  },
  explanation: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  chip: {
    borderRadius: radius.chip,
    paddingHorizontal: spacing.sm,
    paddingVertical: 3,
  },
  chipEasy: {
    backgroundColor: colors.primaryTint,
  },
  chipImportant: {
    backgroundColor: colors.warningTint,
  },
  chipText: {
    ...typography.caption,
    fontFamily: fonts.semibold,
  },
  chipTextEasy: {
    color: colors.primary,
  },
  chipTextImportant: {
    color: colors.warning,
  },
});
