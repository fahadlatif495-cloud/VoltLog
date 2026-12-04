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
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { colors, spacing, radius, typography } from '../theme';
import {
  settingsAlerts,
  settingsData,
  settingsApp,
} from '../data/dummy';
import type { RootStackParamList } from '../types';

type SettingsNavigation = NativeStackNavigationProp<
  RootStackParamList,
  'Settings'
>;

type SettingsScreenProps = {
  navigation: SettingsNavigation;
};

type AlertState = Record<string, boolean>;

export default function SettingsScreen({ navigation }: SettingsScreenProps) {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const contentWidth = Math.min(width, 480);
  const [alerts, setAlerts] = useState<AlertState>(
    Object.fromEntries(settingsAlerts.map((a) => [a.id, a.enabled])),
  );

  const toggleAlert = (id: string, value: boolean) => {
    setAlerts((prev) => ({ ...prev, [id]: value }));
    console.log(`Alert ${id}:`, value);
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + spacing.section },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.inner, { width: contentWidth }]}>
          <View style={styles.header}>
            <Pressable
              style={styles.backBtn}
              onPress={() => navigation.goBack()}
              hitSlop={8}
            >
              <Ionicons
                name="chevron-back"
                size={22}
                color={colors.textPrimary}
              />
            </Pressable>
            <Text style={styles.title}>Settings</Text>
            <View style={styles.headerSpacer} />
          </View>

          <Text style={styles.groupTitle}>Alerts</Text>
          <View style={styles.group}>
            {settingsAlerts.map((item, index) => (
              <View
                key={item.id}
                style={[
                  styles.row,
                  index < settingsAlerts.length - 1 && styles.rowBorder,
                ]}
              >
                <View style={styles.rowText}>
                  <Text style={styles.rowLabel}>{item.label}</Text>
                  {item.value ? (
                    <Text style={styles.rowValue}>{item.value}</Text>
                  ) : null}
                </View>
                <Switch
                  value={alerts[item.id]}
                  onValueChange={(value) => toggleAlert(item.id, value)}
                  trackColor={{
                    false: colors.elevated,
                    true: colors.primary,
                  }}
                  thumbColor={colors.textPrimary}
                  ios_backgroundColor={colors.elevated}
                />
              </View>
            ))}
          </View>

          <Text style={styles.groupTitle}>Data</Text>
          <View style={styles.group}>
            {settingsData.map((item, index) => (
              <Pressable
                key={item.id}
                style={[
                  styles.row,
                  index < settingsData.length - 1 && styles.rowBorder,
                ]}
                onPress={() => console.log(item.label)}
              >
                <Text
                  style={[styles.rowLabel, item.danger && styles.dangerText]}
                >
                  {item.label}
                </Text>
                {!item.danger ? (
                  <Ionicons
                    name="chevron-forward"
                    size={18}
                    color={colors.textMuted}
                  />
                ) : null}
              </Pressable>
            ))}
          </View>

          <Text style={styles.groupTitle}>App</Text>
          <View style={styles.group}>
            {settingsApp.map((item, index) => (
              <Pressable
                key={item.id}
                style={[
                  styles.row,
                  index < settingsApp.length - 1 && styles.rowBorder,
                ]}
                onPress={() => console.log(item.label)}
              >
                <Text style={styles.rowLabel}>{item.label}</Text>
                {item.value ? (
                  <Text style={styles.rowValue}>{item.value}</Text>
                ) : (
                  <Ionicons
                    name="chevron-forward"
                    size={18}
                    color={colors.textMuted}
                  />
                )}
              </Pressable>
            ))}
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
    marginTop: spacing.lg,
    marginBottom: spacing.section,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.button,
    backgroundColor: colors.elevated,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    ...typography.screenTitle,
  },
  headerSpacer: {
    width: 40,
  },
  groupTitle: {
    ...typography.caption,
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: spacing.sm,
    marginLeft: spacing.xs,
  },
  group: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
    marginBottom: spacing.section,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.lg,
    paddingHorizontal: spacing.card,
    gap: spacing.md,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  rowText: {
    flex: 1,
  },
  rowLabel: {
    ...typography.cardTitle,
  },
  rowValue: {
    ...typography.body,
    color: colors.textSecondary,
  },
  dangerText: {
    color: colors.danger,
  },
});
