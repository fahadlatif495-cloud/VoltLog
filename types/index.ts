import type { ComponentProps } from 'react';
import type { Ionicons } from '@expo/vector-icons';

export type IoniconName = ComponentProps<typeof Ionicons>['name'];

export type SessionBadge = 'Fast' | 'Slow' | 'Overnight';

export type ChargingSession = {
  id: string;
  dateLabel: string;
  group: 'Today' | 'Yesterday' | 'Earlier';
  from: number;
  to: number;
  duration: string;
  badge: SessionBadge;
};

export type HistoryRange = '24h' | '7 days' | '30 days';

export type ChartSeries = {
  labels: string[];
  data: number[];
};

export type HabitStatus = 'green' | 'warning' | 'danger';

export type HabitReportItem = {
  id: string;
  label: string;
  detail: string;
  status: HabitStatus;
};

export type TipChip = 'Easy win' | 'Important';

export type TipIconColor = 'primary' | 'warning' | 'charging' | 'danger';

export type Tip = {
  id: string;
  title: string;
  explanation: string;
  chip: TipChip;
  icon: IoniconName;
  iconColor: TipIconColor;
};

export type WeeklyBar = {
  day: string;
  value: number;
  isToday?: boolean;
};

export type RootStackParamList = {
  MainTabs: undefined;
  Settings: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  History: undefined;
  Health: undefined;
  Tips: undefined;
};
