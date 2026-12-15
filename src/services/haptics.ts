import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';
import { loadHapticEnabled, saveHapticEnabled } from './storage';

class HapticService {
  private enabled = true;
  private initialized = false;

  async init(): Promise<boolean> {
    if (this.initialized) return this.enabled;
    this.enabled = await loadHapticEnabled();
    this.initialized = true;
    return this.enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  async setEnabled(enabled: boolean): Promise<void> {
    this.enabled = enabled;
    await saveHapticEnabled(enabled);
  }

  async toggle(): Promise<boolean> {
    const next = !this.enabled;
    await this.setEnabled(next);
    if (next) {
      await this.light();
    }
    return next;
  }

  async light(): Promise<void> {
    if (!this.enabled || Platform.OS === 'web') return;
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {
      // Non-fatal on devices without haptics
    }
  }

  async medium(): Promise<void> {
    if (!this.enabled || Platform.OS === 'web') return;
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } catch {
      // Non-fatal
    }
  }

  async success(): Promise<void> {
    if (!this.enabled || Platform.OS === 'web') return;
    try {
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } catch {
      // Non-fatal
    }
  }
}

export const hapticService = new HapticService();
