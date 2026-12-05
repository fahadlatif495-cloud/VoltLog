import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { colors, fonts, spacing, radius, typography } from '../theme';

type SegmentedControlProps<T extends string> = {
  options: readonly T[];
  selected: T;
  onChange: (value: T) => void;
};

export default function SegmentedControl<T extends string>({
  options,
  selected,
  onChange,
}: SegmentedControlProps<T>) {
  return (
    <View style={styles.container}>
      {options.map((option) => {
        const isActive = option === selected;
        return (
          <Pressable
            key={option}
            style={[styles.segment, isActive && styles.segmentActive]}
            onPress={() => onChange(option)}
          >
            <Text style={[styles.label, isActive && styles.labelActive]}>
              {option}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.elevated,
    borderRadius: radius.button,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 4,
    gap: 4,
  },
  segment: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.sm,
    borderRadius: radius.button - 2,
  },
  segmentActive: {
    backgroundColor: colors.primary,
  },
  label: {
    ...typography.body,
    color: colors.textMuted,
    fontFamily: fonts.semibold,
  },
  labelActive: {
    color: colors.onPrimary,
  },
});
