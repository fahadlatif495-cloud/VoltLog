import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, layout } from '../theme';
import type { IoniconName, MainTabParamList } from '../types';

const TAB_ICONS: Record<keyof MainTabParamList, IoniconName> = {
  Home: 'battery-charging',
  History: 'stats-chart',
  Health: 'heart-circle',
  Tips: 'bulb',
};

const PILL_INSET = 8;

type TabButtonProps = {
  label: string;
  icon: IoniconName;
  focused: boolean;
  onPress: () => void;
  onLongPress: () => void;
};

function TabButton({
  label,
  icon,
  focused,
  onPress,
  onLongPress,
}: TabButtonProps) {
  const scale = useRef(new Animated.Value(focused ? 1 : 0.94)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: focused ? 1 : 0.94,
      useNativeDriver: true,
      friction: 6,
      tension: 140,
    }).start();
  }, [focused, scale]);

  const tint = focused ? colors.primary : colors.textMuted;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: focused }}
      onPress={onPress}
      onLongPress={onLongPress}
      style={styles.tab}
    >
      <Animated.View style={{ transform: [{ scale }] }}>
        <Ionicons name={icon} size={22} color={tint} />
      </Animated.View>
      <Text style={[styles.label, { color: tint }]}>{label}</Text>
    </Pressable>
  );
}

export default function AnimatedTabBar({
  state,
  navigation,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const bottomPad = Math.max(insets.bottom, 8);
  const [rowWidth, setRowWidth] = useState(0);
  const translateX = useRef(new Animated.Value(0)).current;
  const tabWidth = rowWidth / state.routes.length;

  useEffect(() => {
    if (tabWidth <= 0) {
      return;
    }
    Animated.spring(translateX, {
      toValue: state.index * tabWidth,
      useNativeDriver: true,
      friction: 8,
      tension: 90,
    }).start();
  }, [state.index, tabWidth, translateX]);

  return (
    <View
      style={[
        styles.bar,
        { height: layout.tabBarHeight + bottomPad, paddingBottom: bottomPad },
      ]}
    >
      <View
        style={styles.row}
        onLayout={(event) => setRowWidth(event.nativeEvent.layout.width)}
      >
        {tabWidth > 0 ? (
          <Animated.View
            pointerEvents="none"
            style={[
              styles.pill,
              {
                width: tabWidth - PILL_INSET * 2,
                transform: [{ translateX }],
              },
            ]}
          />
        ) : null}
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const icon =
            TAB_ICONS[route.name as keyof MainTabParamList] ?? 'ellipse';

          return (
            <TabButton
              key={route.key}
              label={route.name}
              icon={icon}
              focused={focused}
              onPress={() => {
                const event = navigation.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });
                if (!focused && !event.defaultPrevented) {
                  navigation.navigate(route.name, route.params);
                }
              }}
              onLongPress={() => {
                navigation.emit({
                  type: 'tabLongPress',
                  target: route.key,
                });
              }}
            />
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: colors.elevated,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  row: {
    flex: 1,
    flexDirection: 'row',
  },
  pill: {
    position: 'absolute',
    left: PILL_INSET,
    top: 6,
    bottom: 6,
    borderRadius: 16,
    backgroundColor: colors.primaryTint,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  label: {
    fontFamily: fonts.semibold,
    fontSize: 11,
  },
});
