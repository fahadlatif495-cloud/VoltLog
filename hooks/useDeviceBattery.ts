import { useEffect, useState } from 'react';
import { AppState } from 'react-native';
import * as Battery from 'expo-battery';

const POLL_MS = 5000;

export type DeviceBattery = {
  percent: number | null;
  status: string;
  subtitle: string;
  pluggedIn: boolean;
};

function toPercent(level: number): number | null {
  if (level < 0 || level > 1) {
    return null;
  }
  return Math.round(level * 100);
}

function statusFor(state: Battery.BatteryState): string {
  switch (state) {
    case Battery.BatteryState.CHARGING:
      return 'Charging';
    case Battery.BatteryState.FULL:
      return 'Full';
    case Battery.BatteryState.UNPLUGGED:
      return 'Not charging';
    case Battery.BatteryState.NOT_CHARGING:
      return 'Plugged in';
    default:
      return 'Unknown';
  }
}

function isPluggedIn(state: Battery.BatteryState): boolean {
  return (
    state === Battery.BatteryState.CHARGING ||
    state === Battery.BatteryState.FULL ||
    state === Battery.BatteryState.NOT_CHARGING
  );
}

function subtitleFor(
  state: Battery.BatteryState,
  lowPower: boolean,
  percent: number | null,
): string {
  if (percent === null) {
    return 'Battery unavailable on this device';
  }
  if (lowPower) {
    return 'Low Power Mode';
  }
  if (state === Battery.BatteryState.FULL) {
    return 'Fully charged';
  }
  if (state === Battery.BatteryState.CHARGING) {
    return 'Charger connected';
  }
  if (state === Battery.BatteryState.NOT_CHARGING) {
    return 'Charge paused';
  }
  return 'On battery';
}

/**
 * Phone battery level and charging state.
 * Polls because Android's battery listener skips small percent changes.
 */
export function useDeviceBattery(): DeviceBattery {
  const [percent, setPercent] = useState<number | null>(null);
  const [state, setState] = useState<Battery.BatteryState>(
    Battery.BatteryState.UNKNOWN,
  );
  const [lowPower, setLowPower] = useState(false);

  useEffect(() => {
    let active = true;

    const read = async () => {
      const available = await Battery.isAvailableAsync();
      if (!active) {
        return;
      }
      if (!available) {
        setPercent(null);
        setState(Battery.BatteryState.UNKNOWN);
        return;
      }

      const power = await Battery.getPowerStateAsync();
      if (!active) {
        return;
      }
      setPercent(toPercent(power.batteryLevel));
      setState(power.batteryState);
      setLowPower(power.lowPowerMode);
    };

    read();

    const levelSub = Battery.addBatteryLevelListener(({ batteryLevel }) => {
      const next = toPercent(batteryLevel);
      if (next !== null) {
        setPercent(next);
      }
    });
    const stateSub = Battery.addBatteryStateListener(({ batteryState }) => {
      setState(batteryState);
    });
    const powerSub = Battery.addLowPowerModeListener(({ lowPowerMode }) => {
      setLowPower(lowPowerMode);
    });
    const timer = setInterval(read, POLL_MS);
    const appStateSub = AppState.addEventListener('change', (next) => {
      if (next === 'active') {
        read();
      }
    });

    return () => {
      active = false;
      levelSub.remove();
      stateSub.remove();
      powerSub.remove();
      clearInterval(timer);
      appStateSub.remove();
    };
  }, []);

  return {
    percent,
    status: percent === null ? 'Unavailable' : statusFor(state),
    subtitle: subtitleFor(state, lowPower, percent),
    pluggedIn: isPluggedIn(state),
  };
}
