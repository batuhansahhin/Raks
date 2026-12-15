import type Purchases from 'react-native-purchases';

/**
 * Web & fallback implementation: never imports native-only IAP modules on Web.
 */
export function getPurchasesSdk(): typeof Purchases | null {
  return null;
}
