import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { colors, spacing, radius, typography } from '../theme';

type ButtonVariant = 'primary' | 'ghost' | 'danger';

type PrimaryButtonProps = {
  label: string;
  onPress?: () => void;
  variant?: ButtonVariant;
};

export default function PrimaryButton({
  label,
  onPress,
  variant = 'primary',
}: PrimaryButtonProps) {
  const isGhost = variant === 'ghost';
  const isDanger = variant === 'danger';

  return (
    <Pressable
      style={[
        styles.button,
        isGhost && styles.ghost,
        isDanger && styles.danger,
      ]}
      onPress={onPress}
    >
      <Text
        style={[
          styles.label,
          isGhost && styles.ghostLabel,
          isDanger && styles.dangerLabel,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.primary,
    borderRadius: radius.button,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ghost: {
    backgroundColor: colors.elevated,
    borderWidth: 1,
    borderColor: colors.border,
  },
  danger: {
    backgroundColor: 'rgba(239,68,68,0.12)',
    borderWidth: 1,
    borderColor: colors.danger,
  },
  label: {
    ...typography.button,
    color: colors.background,
  },
  ghostLabel: {
    color: colors.textPrimary,
  },
  dangerLabel: {
    color: colors.danger,
  },
});
