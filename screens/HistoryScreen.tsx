import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LineChart } from 'react-native-chart-kit';
import SegmentedControl from '../components/SegmentedControl';
import SessionRow from '../components/SessionRow';
import SectionHeader from '../components/SectionHeader';
import { colors, spacing, radius, typography, layout } from '../theme';
import {
  historyRanges,
  historyChart,
  historyStats,
  chargingSessions,
} from '../data/dummy';
import type { HistoryRange } from '../types';

export default function HistoryScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [range, setRange] = useState<HistoryRange>('7 days');
  const contentWidth = Math.min(width, 480);
  const chartWidth = contentWidth - spacing.screen * 2 - spacing.card * 2;
  const chart = historyChart[range];
  const stats = historyStats[range];

  const groups = (['Today', 'Yesterday'] as const).map((group) => ({
    group,
    sessions: chargingSessions.filter((s) => s.group === group),
  }));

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
          <Text style={styles.title}>History</Text>

          <SegmentedControl
            options={historyRanges}
            selected={range}
            onChange={setRange}
          />

          <View style={styles.chartCard}>
            <Text style={styles.chartLabel}>Battery level</Text>
            <LineChart
              data={{
                labels: chart.labels,
                datasets: [{ data: chart.data }],
              }}
              width={Math.max(chartWidth, 280)}
              height={200}
              chartConfig={{
                backgroundColor: colors.card,
                backgroundGradientFrom: colors.card,
                backgroundGradientTo: colors.card,
                decimalPlaces: 0,
                color: (opacity = 1) => `rgba(${colors.primaryRgb}, ${opacity})`,
                labelColor: () => colors.textMuted,
                propsForDots: {
                  r: '4',
                  strokeWidth: '2',
                  stroke: colors.primary,
                },
                propsForBackgroundLines: {
                  stroke: colors.border,
                },
                fillShadowGradient: colors.primary,
                fillShadowGradientOpacity: 0.25,
              }}
              bezier
              withInnerLines
              withOuterLines={false}
              style={styles.chart}
            />
          </View>

          <View style={styles.chipsRow}>
            <View style={styles.chip}>
              <Text style={styles.chipLabel}>Avg</Text>
              <Text style={styles.chipValue}>{`${stats.avg}%`}</Text>
            </View>
            <View style={styles.chip}>
              <Text style={styles.chipLabel}>Lowest</Text>
              <Text style={[styles.chipValue, styles.chipDanger]}>
                {`${stats.lowest}%`}
              </Text>
            </View>
            <View style={styles.chip}>
              <Text style={styles.chipLabel}>Highest</Text>
              <Text style={[styles.chipValue, styles.chipPrimary]}>
                {`${stats.highest}%`}
              </Text>
            </View>
          </View>

          {groups.map(({ group, sessions }) =>
            sessions.length > 0 ? (
              <View key={group} style={styles.section}>
                <SectionHeader title={group} />
                <View style={styles.sessionList}>
                  {sessions.map((session) => (
                    <SessionRow key={session.id} session={session} />
                  ))}
                </View>
              </View>
            ) : null,
          )}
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
    marginBottom: spacing.lg,
  },
  chartCard: {
    marginTop: spacing.section,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    paddingTop: spacing.card,
    paddingBottom: spacing.sm,
    overflow: 'hidden',
  },
  chartLabel: {
    ...typography.caption,
    color: colors.textSecondary,
    paddingHorizontal: spacing.card,
    marginBottom: spacing.sm,
  },
  chart: {
    marginLeft: -spacing.sm,
    borderRadius: radius.card,
  },
  chipsRow: {
    flexDirection: 'row',
    gap: spacing.cardGap,
    marginTop: spacing.cardGap,
  },
  chip: {
    flex: 1,
    backgroundColor: colors.elevated,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.chip,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
    alignItems: 'center',
  },
  chipLabel: {
    ...typography.caption,
    color: colors.textSecondary,
  },
  chipValue: {
    ...typography.cardTitle,
    marginTop: 2,
  },
  chipDanger: {
    color: colors.danger,
  },
  chipPrimary: {
    color: colors.primary,
  },
  section: {
    marginTop: spacing.section,
  },
  sessionList: {
    gap: spacing.cardGap,
  },
});
