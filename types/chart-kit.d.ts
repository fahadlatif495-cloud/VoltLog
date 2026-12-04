declare module 'react-native-chart-kit' {
  import type { ComponentType } from 'react';
  import type { StyleProp, ViewStyle } from 'react-native';

  export type ChartConfig = {
    backgroundColor?: string;
    backgroundGradientFrom?: string;
    backgroundGradientTo?: string;
    decimalPlaces?: number;
    color?: (opacity?: number) => string;
    labelColor?: (opacity?: number) => string;
    propsForDots?: Record<string, string | number>;
    propsForBackgroundLines?: Record<string, string | number>;
    fillShadowGradient?: string;
    fillShadowGradientOpacity?: number;
  };

  export type LineChartData = {
    labels: string[];
    datasets: Array<{ data: number[] }>;
  };

  export type LineChartProps = {
    data: LineChartData;
    width: number;
    height: number;
    chartConfig: ChartConfig;
    bezier?: boolean;
    withInnerLines?: boolean;
    withOuterLines?: boolean;
    style?: StyleProp<ViewStyle>;
  };

  export const LineChart: ComponentType<LineChartProps>;
}
