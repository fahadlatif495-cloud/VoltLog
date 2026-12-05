import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Image,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import type { CompositeNavigationProp } from '@react-navigation/native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import BatteryRing from '../components/BatteryRing';
import StatCard from '../components/StatCard';
import SessionRow from '../components/SessionRow';
import SectionHeader from '../components/SectionHeader';
import { colors, spacing, radius, typography, layout } from '../theme';
import { useDeviceBattery } from '../hooks/useDeviceBattery';
import {
  battery,
  weeklyBars,
  smartTip,
  chargingSessions,
} from '../data/dummy';
import type { MainTabParamList, RootStackParamList } from '../types';

const BAR_MAX = 100;

type HomeNavigation = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Home'>,
  NativeStackNavigationProp<RootStackParamList>
>;

type HomeScreenProps = {
  navigation: HomeNavigation;
};

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const insets = useSafeAreaInsets();
  const deviceBattery = useDeviceBattery();
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(width, 480);
  const recentSessions = chargingSessions.slice(0, 3);
  const maxBar = Math.max(...weeklyBars.map((b) => b.value), 1);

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
          <View style={styles.header}>
            <View style={styles.brandRow}>
              <Image
                source={require('../assets/icon.png')}
                style={styles.logo}
                accessibilityLabel="VoltLog logo"
              />
              <Text style={styles.brand}>VoltLog</Text>
            </View>
            <Pressable
              style={styles.settingsBtn}
              onPress={() => navigation.navigate('Settings')}
              hitSlop={8}
            >
              <Ionicons
                name="settings-outline"
                size={22}
                color={colors.textSecondary}
              />
            </Pressable>
          </View>

          <View style={styles.heroCard}>
            <BatteryRing
              percent={deviceBattery.percent}
              status={deviceBattery.status}
              subtitle={deviceBattery.subtitle}
              pluggedIn={deviceBattery.pluggedIn}
            />
          </View>

          <View style={styles.statsRow}>
            <StatCard
              value={`${battery.health}%`}
              label="Health"
              caption="Estimated"
            />
            <StatCard value={`${battery.cycles}`} label="Cycles" />
            <StatCard
              value={`${battery.todayCharges}`}
              label="Today"
              caption="charges"
            />
          </View>

          <View style={styles.section}>
            <SectionHeader title="This Week" />
            <View style={styles.chartCard}>
              <View style={styles.barsRow}>
                {weeklyBars.map((bar, index) => {
                  const height = Math.max(8, (bar.value / maxBar) * BAR_MAX);
                  return (
                    <View key={`${bar.day}-${index}`} style={styles.barCol}>
                      <View style={styles.barTrack}>
                        <View
                          style={[
                            styles.barFill,
                            bar.isToday && styles.barFillToday,
                            { height },
                          ]}
                        />
                      </View>
                      <Text
                        style={[
                          styles.barLabel,
                          bar.isToday && styles.barLabelToday,
                        ]}
                      >
                        {bar.day}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>
          </View>

          <View style={styles.tipCard}>
            <View style={styles.tipHeader}>
              <Ionicons name="bulb" size={18} color={colors.primary} />
              <Text style={styles.tipTitle}>{smartTip.title}</Text>
            </View>
            <Text style={styles.tipMessage}>{smartTip.message}</Text>
          </View>

          <View style={styles.section}>
            <SectionHeader
              title="Recent Charging"
              actionLabel="See all"
              onAction={() => navigation.navigate('History')}
            />
            <View style={styles.sessionList}>
              {recentSessions.map((session) => (
                <SessionRow key={session.id} session={session} />
              ))}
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  logo: {
    width: 36,
    height: 36,
    borderRadius: 10,
  },
  brand: {
    ...typography.screenTitle,
  },
  settingsBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.button,
    backgroundColor: colors.elevated,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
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
  statsRow: {
    flexDirection: 'row',
    gap: spacing.cardGap,
    marginTop: spacing.cardGap,
  },
  section: {
    marginTop: spacing.section,
  },
  chartCard: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: spacing.card,
  },
  barsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 128,
    gap: spacing.sm,
  },
  barCol: {
    flex: 1,
    alignItems: 'center',
    height: '100%',
    justifyContent: 'flex-end',
  },
  barTrack: {
    width: 10,
    flex: 1,
    justifyContent: 'flex-end',
    borderRadius: radius.chip,
    backgroundColor: colors.elevated,
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    borderRadius: radius.chip,
    backgroundColor: colors.primary,
    opacity: 0.35,
  },
  barFillToday: {
    opacity: 1,
  },
  barLabel: {
    ...typography.caption,
    marginTop: spacing.sm,
  },
  barLabelToday: {
    color: colors.primary,
    fontFamily: 'Inter_600SemiBold',
  },
  tipCard: {
    marginTop: spacing.section,
    backgroundColor: colors.primaryTint,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    padding: spacing.card,
  },
  tipHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  tipTitle: {
    ...typography.cardTitle,
    color: colors.primary,
  },
  tipMessage: {
    ...typography.body,
    color: colors.textSecondary,
  },
  sessionList: {
    gap: spacing.cardGap,
  },
});
