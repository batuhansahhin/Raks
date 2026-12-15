import { NativeModules, TurboModuleRegistry } from 'react-native';
import type Purchases from 'react-native-purchases';

export function getPurchasesSdk(): typeof Purchases | null {
  try {
    const hasNativePurchases =
      Boolean(TurboModuleRegistry?.get?.('RNPurchases')) ||
      Boolean(NativeModules?.RNPurchases);

    if (!hasNativePurchases) {
      return null;
    }

    // eslint-disable-next-line @typescript-eslint/no-var-requires
    const mod = require('react-native-purchases') as {
      default?: typeof Purchases;
    };
    return mod?.default ?? null;
  } catch {
    return null;
  }
}
