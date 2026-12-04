import type {
  ChargingSession,
  ChartSeries,
  HabitReportItem,
  HistoryRange,
  Tip,
  WeeklyBar,
} from '../types';

export const battery = {
  level: 78,
  status: 'Charging',
  fullInMinutes: 38,
  health: 87,
  cycles: 214,
  todayCharges: 2,
} as const;

export const weeklyHabits = {
  chargedTo100: 5,
  droppedBelow20: 2,
  overnightCharging: 4,
} as const;

export const weeklyBars: WeeklyBar[] = [
  { day: 'M', value: 62 },
  { day: 'T', value: 78 },
  { day: 'W', value: 55 },
  { day: 'T', value: 90 },
  { day: 'F', value: 70 },
  { day: 'S', value: 48 },
  { day: 'S', value: 78, isToday: true },
];

export const smartTip = {
  title: 'Smart Tip',
  message: 'Unplug at 80% to slow wear. You hit 100% five times this week.',
} as const;

export const chargingSessions: ChargingSession[] = [
  {
    id: '1',
    dateLabel: 'Today 8:10 AM',
    group: 'Today',
    from: 34,
    to: 100,
    duration: '1h 12m',
    badge: 'Fast',
  },
  {
    id: '2',
    dateLabel: 'Today 1:22 AM',
    group: 'Today',
    from: 18,
    to: 92,
    duration: '3h 40m',
    badge: 'Overnight',
  },
  {
    id: '3',
    dateLabel: 'Yesterday 6:45 PM',
    group: 'Yesterday',
    from: 42,
    to: 80,
    duration: '48m',
    badge: 'Slow',
  },
  {
    id: '4',
    dateLabel: 'Yesterday 11:05 AM',
    group: 'Yesterday',
    from: 25,
    to: 100,
    duration: '1h 35m',
    badge: 'Fast',
  },
  {
    id: '5',
    dateLabel: 'Wed 9:18 PM',
    group: 'Earlier',
    from: 15,
    to: 88,
    duration: '2h 10m',
    badge: 'Overnight',
  },
  {
    id: '6',
    dateLabel: 'Tue 3:40 PM',
    group: 'Earlier',
    from: 50,
    to: 100,
    duration: '55m',
    badge: 'Slow',
  },
];

export const historyRanges: HistoryRange[] = ['24h', '7 days', '30 days'];

export const historyChart: Record<HistoryRange, ChartSeries> = {
  '24h': {
    labels: ['12a', '4a', '8a', '12p', '4p', '8p', 'Now'],
    data: [62, 48, 34, 55, 72, 68, 78],
  },
  '7 days': {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    data: [70, 65, 80, 58, 74, 60, 78],
  },
  '30 days': {
    labels: ['W1', 'W2', 'W3', 'W4'],
    data: [82, 76, 71, 68],
  },
};

export const historyStats: Record<
  HistoryRange,
  { avg: number; lowest: number; highest: number }
> = {
  '24h': { avg: 62, lowest: 34, highest: 78 },
  '7 days': { avg: 69, lowest: 48, highest: 90 },
  '30 days': { avg: 74, lowest: 42, highest: 100 },
};

export const habitReport: HabitReportItem[] = [
  {
    id: '1',
    label: 'Charged to 100%',
    detail: '5 times this week',
    status: 'danger',
  },
  {
    id: '2',
    label: 'Dropped below 20%',
    detail: '2 times this week',
    status: 'warning',
  },
  {
    id: '3',
    label: 'Overnight charging',
    detail: '4 times this week',
    status: 'warning',
  },
];

export const healthTrend: ChartSeries = {
  labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  data: [94, 92, 91, 89, 88, 87],
};

export const tips: Tip[] = [
  {
    id: '1',
    title: 'Unplug at 80%',
    explanation: 'Stopping early slows capacity wear over time.',
    chip: 'Easy win',
    icon: 'battery-half',
    iconColor: 'primary',
  },
  {
    id: '2',
    title: 'Avoid draining below 20%',
    explanation: 'Deep discharges stress lithium cells more.',
    chip: 'Important',
    icon: 'alert-circle',
    iconColor: 'warning',
  },
  {
    id: '3',
    title: 'Overnight charging detected',
    explanation: 'You overnight charged 4 times this week.',
    chip: 'Important',
    icon: 'moon',
    iconColor: 'charging',
  },
  {
    id: '4',
    title: 'Enable low power mode',
    explanation: 'Turn it on below 30% to stretch remaining charge.',
    chip: 'Easy win',
    icon: 'leaf',
    iconColor: 'primary',
  },
];

export const chargeLimit = {
  enabled: true,
  value: 80,
  min: 70,
  max: 100,
} as const;

export const settingsAlerts = [
  { id: 'chargeLimit', label: 'Charge limit', enabled: true, value: '80%' },
  { id: 'lowBattery', label: 'Low battery', enabled: true, value: '20%' },
  { id: 'overheat', label: 'Overheat warning', enabled: false, value: null },
] as const;

export const settingsData = [
  { id: 'export', label: 'Export history', danger: false },
  { id: 'clear', label: 'Clear all data', danger: true },
] as const;

export const settingsApp = [
  { id: 'theme', label: 'Theme', value: 'Dark' },
  { id: 'rate', label: 'Rate App', value: null },
  { id: 'privacy', label: 'Privacy Policy', value: null },
  { id: 'version', label: 'Version', value: '1.0.0' },
] as const;
