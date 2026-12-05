import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
  Pressable,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import TipCard from '../components/TipCard';
import { colors, spacing, radius, typography, layout } from '../theme';
import { tips, chargeLimit } from '../data/dummy';

const SLIDER_STEPS = [70, 75, 80, 85, 90, 95, 100] as const;

export default function TipsScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(width, 480);
  const [enabled, setEnabled] = useState<boolean>(chargeLimit.enabled);
  const [limit, setLimit] = useState<number>(chargeLimit.value);

  const onToggle = (value: boolean) => {
    setEnabled(value);
    console.log('Charge limit alert:', value);
  };

  const onSelectLimit = (value: number) => {
    setLimit(value);
    console.log('Charge limit set to:', value);
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + layout.tabBarHeight + spacing.xxl },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.inner, { width: contentWidth }]}>
          <Text style={styles.title}>Tips</Text>
          <Text style={styles.subtitle}>
            Small habits that keep your battery healthier longer.
          </Text>

          <View style={styles.tipList}>
            {tips.map((tip) => (
              <TipCard key={tip.id} tip={tip} />
            ))}
          </View>

          <View style={styles.alertCard}>
            <View style={styles.alertHeader}>
              <View style={styles.alertTextBlock}>
                <Text style={styles.alertTitle}>Charge limit alert</Text>
                <Text style={styles.alertSubtitle}>
                  Get reminded when charging reaches your target.
                </Text>
              </View>
              <Switch
                value={enabled}
                onValueChange={onToggle}
                trackColor={{
                  false: colors.elevated,
                  true: colors.primary,
                }}
                thumbColor={colors.textPrimary}
                ios_backgroundColor={colors.elevated}
              />
            </View>

            <View style={styles.sliderSection}>
              <View style={styles.sliderHeader}>
                <Text style={styles.sliderLabel}>Target</Text>
                <Text style={styles.sliderValue}>{`${limit}%`}</Text>
              </View>
              <View style={styles.track}>
                <View
                  style={[
                    styles.trackFill,
                    {
                      width: `${
                        ((limit - chargeLimit.min) /
                          (chargeLimit.max - chargeLimit.min)) *
                        100
                      }%`,
                    },
                  ]}
                />
              </View>
              <View style={styles.stepsRow}>
                {SLIDER_STEPS.map((step) => {
                  const isActive = step === limit;
                  return (
                    <Pressable
                      key={step}
                      style={[styles.step, isActive && styles.stepActive]}
                      onPress={() => onSelectLimit(step)}
                      disabled={!enabled}
                    >
                      <Text
                        style={[
                          styles.stepText,
                          isActive && styles.stepTextActive,
                          !enabled && styles.stepDisabled,
                        ]}
                      >
                        {step}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    alignItems: 'center',
    paddingHorizontal: spacing.screen,
  },
  inner: {
    maxWidth: '100%',
  },
  title: {
    ...typography.screenTitle,
    marginTop: spacing.lg,
  },
  subtitle: {
    ...typography.body,
    color: colors.textSecondary,
    marginTop: spacing.xs,
    marginBottom: spacing.section,
  },
  tipList: {
    gap: spacing.cardGap,
  },
  alertCard: {
    marginTop: spacing.section,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: spacing.card,
  },
  alertHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  alertTextBlock: {
    flex: 1,
  },
  alertTitle: {
    ...typography.cardTitle,
  },
  alertSubtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  sliderSection: {
    marginTop: spacing.lg,
    paddingTop: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  sliderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sliderLabel: {
    ...typography.body,
    color: colors.textSecondary,
  },
  sliderValue: {
    ...typography.cardTitle,
    color: colors.primary,
  },
  track: {
    height: 8,
    borderRadius: radius.chip,
    backgroundColor: colors.elevated,
    overflow: 'hidden',
  },
  trackFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: radius.chip,
  },
  stepsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: spacing.md,
  },
  step: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.xs,
    borderRadius: radius.chip,
  },
  stepActive: {
    backgroundColor: colors.primaryTint,
  },
  stepText: {
    ...typography.caption,
    color: colors.textMuted,
  },
  stepTextActive: {
    color: colors.primary,
    fontFamily: 'Inter_600SemiBold',
  },
  stepDisabled: {
    opacity: 0.4,
  },
});
