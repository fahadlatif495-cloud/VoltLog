import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LineChart } from 'react-native-chart-kit';
import Svg, { Circle, Path } from 'react-native-svg';
import SectionHeader from '../components/SectionHeader';
import { colors, spacing, radius, typography, layout } from '../theme';
import { battery, habitReport, healthTrend } from '../data/dummy';
import type { HabitStatus } from '../types';

const GAUGE_SIZE = 200;
const STROKE = 16;
const RADIUS = (GAUGE_SIZE - STROKE) / 2;
const CX = GAUGE_SIZE / 2;
const CY = GAUGE_SIZE / 2;

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const angleRad = ((angleDeg - 180) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(angleRad),
    y: cy + r * Math.sin(angleRad),
  };
}

function describeArc(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
}

const STATUS_COLOR: Record<HabitStatus, string> = {
  green: colors.primary,
  warning: colors.warning,
  danger: colors.danger,
};

export default function HealthScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(width, 480);
  const chartWidth = contentWidth - spacing.screen * 2 - spacing.card * 2;
  const health = battery.health;
  const arcEnd = (health / 100) * 180;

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
          <View style={styles.titleRow}>
            <Text style={styles.title}>Battery Health</Text>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Estimated</Text>
            </View>
          </View>

          <View style={styles.heroCard}>
            <View style={styles.gaugeWrap}>
              <Svg width={GAUGE_SIZE} height={GAUGE_SIZE / 2 + 20}>
                <Path
                  d={describeArc(CX, CY, RADIUS, 0, 180)}
                  stroke={colors.elevated}
                  strokeWidth={STROKE}
                  fill="none"
                  strokeLinecap="round"
                />
                <Path
                  d={describeArc(CX, CY, RADIUS, 0, arcEnd)}
                  stroke={colors.primary}
                  strokeWidth={STROKE}
                  fill="none"
                  strokeLinecap="round"
                />
                <Circle
                  cx={polarToCartesian(CX, CY, RADIUS, arcEnd).x}
                  cy={polarToCartesian(CX, CY, RADIUS, arcEnd).y}
                  r={5}
                  fill={colors.primary}
                />
              </Svg>
              <View style={styles.gaugeCenter}>
                <Text style={styles.gaugeValue}>{`${health}%`}</Text>
                <Text style={styles.gaugeCaption}>Good condition</Text>
              </View>
            </View>
          </View>

          <View style={styles.section}>
            <SectionHeader title="Habit Report" />
            <View style={styles.habitCard}>
              {habitReport.map((item, index) => (
                <View
                  key={item.id}
                  style={[
                    styles.habitRow,
                    index < habitReport.length - 1 && styles.habitRowBorder,
                  ]}
                >
                  <View
                    style={[
                      styles.dot,
                      {
                        backgroundColor:
                          STATUS_COLOR[item.status] || colors.primary,
                      },
                    ]}
                  />
                  <View style={styles.habitText}>
                    <Text style={styles.habitLabel}>{item.label}</Text>
                    <Text style={styles.habitDetail}>{item.detail}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <SectionHeader title="6-Month Trend" />
            <View style={styles.chartCard}>
              <LineChart
                data={{
                  labels: healthTrend.labels,
                  datasets: [{ data: healthTrend.data }],
                }}
                width={Math.max(chartWidth, 280)}
                height={180}
                chartConfig={{
                  backgroundColor: colors.card,
                  backgroundGradientFrom: colors.card,
                  backgroundGradientTo: colors.card,
                  decimalPlaces: 0,
                  color: (opacity = 1) => `rgba(${colors.primaryRgb}, ${opacity})`,
                  labelColor: () => colors.textMuted,
                  propsForDots: {
                    r: '3',
                    strokeWidth: '2',
                    stroke: colors.primary,
                  },
                  propsForBackgroundLines: {
                    stroke: colors.border,
                  },
                  fillShadowGradient: colors.primary,
                  fillShadowGradientOpacity: 0.2,
                }}
                bezier
                withInnerLines
                withOuterLines={false}
                style={styles.chart}
              />
            </View>
          </View>

          <View style={styles.infoNote}>
            <Text style={styles.infoText}>
              Health is estimated from your charging habits and may differ from
              actual capacity.
            </Text>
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
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.lg,
    marginBottom: spacing.lg,
  },
  title: {
    ...typography.screenTitle,
  },
  badge: {
    backgroundColor: colors.elevated,
    borderRadius: radius.chip,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  badgeText: {
    ...typography.caption,
    color: colors.textSecondary,
    fontFamily: 'Inter_600SemiBold',
  },
  heroCard: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.hero,
    paddingVertical: spacing.xxl,
    paddingHorizontal: spacing.card,
    alignItems: 'center',
  },
  gaugeWrap: {
    width: GAUGE_SIZE,
    alignItems: 'center',
  },
  gaugeCenter: {
    marginTop: -spacing.xl,
    alignItems: 'center',
  },
  gaugeValue: {
    ...typography.heroNumber,
    fontSize: 44,
    lineHeight: 48,
  },
  gaugeCaption: {
    ...typography.body,
    color: colors.primary,
    fontFamily: 'Inter_600SemiBold',
  },
  section: {
    marginTop: spacing.section,
  },
  habitCard: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    paddingHorizontal: spacing.card,
  },
  habitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.lg,
  },
  habitRowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: radius.chip,
  },
  habitText: {
    flex: 1,
  },
  habitLabel: {
    ...typography.cardTitle,
  },
  habitDetail: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: 2,
  },
  chartCard: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    paddingTop: spacing.card,
    paddingBottom: spacing.sm,
    overflow: 'hidden',
  },
  chart: {
    marginLeft: -spacing.sm,
    borderRadius: radius.card,
  },
  infoNote: {
    marginTop: spacing.section,
    backgroundColor: colors.elevated,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: spacing.card,
  },
  infoText: {
    ...typography.caption,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});
