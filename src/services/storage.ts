import AsyncStorage from '@react-native-async-storage/async-storage';
import { CategoryId, PurchaseEntitlements } from '../types/game';

const STORAGE_KEYS = {
  SEEN_QUESTIONS_PREFIX: '@raks_games:seen_questions:',
  ENTITLEMENTS: '@raks_games:entitlements_v2',
  MUTED: '@raks_games:sound_muted',
  HAPTIC_ENABLED: '@raks_games:haptic_enabled',
};

const ALL_CATEGORIES: CategoryId[] = [
  'arkadas_meclisi',
  'ilk_bulusma',
  'ciftler_gecesi',
  'yetiskin_18',
];

export const DEFAULT_ENTITLEMENTS: PurchaseEntitlements = {
  isVipAllAccess: false,
  unlockedAdultDeck: false,
  unlockedExpansions: {
    arkadas_meclisi: false,
    ilk_bulusma: false,
    ciftler_gecesi: false,
    yetiskin_18: false,
  },
};

export async function getSeenQuestionIds(
  categoryId: CategoryId
): Promise<string[]> {
  try {
    const raw = await AsyncStorage.getItem(
      `${STORAGE_KEYS.SEEN_QUESTIONS_PREFIX}${categoryId}`
    );
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function markQuestionAsSeen(
  categoryId: CategoryId,
  questionId: string
): Promise<string[]> {
  try {
    const existing = await getSeenQuestionIds(categoryId);
    if (existing.includes(questionId)) {
      return existing;
    }
    const updated = [...existing, questionId];
    await AsyncStorage.setItem(
      `${STORAGE_KEYS.SEEN_QUESTIONS_PREFIX}${categoryId}`,
      JSON.stringify(updated)
    );
    return updated;
  } catch {
    return [questionId];
  }
}

export async function resetSeenQuestions(
  categoryId: CategoryId
): Promise<void> {
  try {
    await AsyncStorage.removeItem(
      `${STORAGE_KEYS.SEEN_QUESTIONS_PREFIX}${categoryId}`
    );
  } catch {
    // Ignore
  }
}

export async function resetAllSeenQuestions(): Promise<void> {
  await Promise.all(ALL_CATEGORIES.map((id) => resetSeenQuestions(id)));
}

export async function loadEntitlements(): Promise<PurchaseEntitlements> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.ENTITLEMENTS);
    if (!raw) return DEFAULT_ENTITLEMENTS;
    const parsed = JSON.parse(raw) as Partial<PurchaseEntitlements>;
    return {
      isVipAllAccess: Boolean(parsed.isVipAllAccess),
      unlockedAdultDeck: Boolean(parsed.unlockedAdultDeck),
      unlockedExpansions: {
        ...DEFAULT_ENTITLEMENTS.unlockedExpansions,
        ...(parsed.unlockedExpansions ?? {}),
      },
    };
  } catch {
    return DEFAULT_ENTITLEMENTS;
  }
}

export async function saveEntitlements(
  entitlements: PurchaseEntitlements
): Promise<void> {
  try {
    await AsyncStorage.setItem(
      STORAGE_KEYS.ENTITLEMENTS,
      JSON.stringify(entitlements)
    );
  } catch {
    // Ignore
  }
}

export async function loadSoundMuted(): Promise<boolean> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.MUTED);
    return raw === 'true';
  } catch {
    return false;
  }
}

export async function saveSoundMuted(muted: boolean): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.MUTED, muted ? 'true' : 'false');
  } catch {
    // Ignore
  }
}

export async function loadHapticEnabled(): Promise<boolean> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.HAPTIC_ENABLED);
    return raw === null ? true : raw === 'true';
  } catch {
    return true;
  }
}

export async function saveHapticEnabled(enabled: boolean): Promise<void> {
  try {
    await AsyncStorage.setItem(
      STORAGE_KEYS.HAPTIC_ENABLED,
      enabled ? 'true' : 'false'
    );
  } catch {
    // Ignore
  }
}
