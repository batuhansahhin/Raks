import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { hapticService } from '../services/haptics';
import { iapService, PurchaseResult } from '../services/iap';
import { soundService } from '../services/sound';
import {
  DEFAULT_ENTITLEMENTS,
  getSeenQuestionIds,
  markQuestionAsSeen,
  resetAllSeenQuestions,
  resetSeenQuestions,
} from '../services/storage';
import {
  CategoryId,
  IAPProductId,
  IAPProductInfo,
  PurchaseEntitlements,
} from '../types/game';

interface GameContextValue {
  fontsLoaded: boolean;
  isReady: boolean;
  isMuted: boolean;
  toggleMute: () => Promise<void>;
  hapticEnabled: boolean;
  toggleHaptic: () => Promise<void>;
  entitlements: PurchaseEntitlements;
  products: Record<IAPProductId, IAPProductInfo>;
  isMockIAP: boolean;
  isPurchasing: boolean;
  purchaseProduct: (productId: IAPProductId) => Promise<PurchaseResult>;
  restorePurchases: () => Promise<PurchaseResult>;
  seenByCategory: Record<CategoryId, string[]>;
  markQuestionSeen: (categoryId: CategoryId, questionId: string) => Promise<void>;
  resetDeckProgress: (categoryId: CategoryId) => Promise<void>;
  resetAllProgress: () => Promise<void>;
}

const INITIAL_SEEN: Record<CategoryId, string[]> = {
  arkadas_meclisi: [],
  ilk_bulusma: [],
  ciftler_gecesi: [],
  yetiskin_18: [],
};

const GameContext = createContext<GameContextValue | null>(null);

interface GameProviderProps {
  fontsLoaded: boolean;
  children: React.ReactNode;
}

export const GameProvider: React.FC<GameProviderProps> = ({
  fontsLoaded,
  children,
}) => {
  const [isReady, setIsReady] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hapticEnabled, setHapticEnabled] = useState(true);
  const [entitlements, setEntitlements] =
    useState<PurchaseEntitlements>(DEFAULT_ENTITLEMENTS);
  const [products, setProducts] = useState<Record<IAPProductId, IAPProductInfo>>(
    iapService.getAllProducts()
  );
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [seenByCategory, setSeenByCategory] =
    useState<Record<CategoryId, string[]>>(INITIAL_SEEN);

  useEffect(() => {
    let mounted = true;
    const bootstrap = async () => {
      const [muted, haptic, loadedEntitlements, am, ib, cg, yt] =
        await Promise.all([
          soundService.init(),
          hapticService.init(),
          iapService.init(),
          getSeenQuestionIds('arkadas_meclisi'),
          getSeenQuestionIds('ilk_bulusma'),
          getSeenQuestionIds('ciftler_gecesi'),
          getSeenQuestionIds('yetiskin_18'),
        ]);

      if (!mounted) return;
      setIsMuted(muted);
      setHapticEnabled(haptic);
      setEntitlements(loadedEntitlements);
      setProducts({ ...iapService.getAllProducts() });
      setSeenByCategory({
        arkadas_meclisi: am,
        ilk_bulusma: ib,
        ciftler_gecesi: cg,
        yetiskin_18: yt,
      });
      setIsReady(true);
    };

    void bootstrap();
    return () => {
      mounted = false;
    };
  }, []);

  const toggleMute = useCallback(async () => {
    const nextMuted = await soundService.toggleMute();
    setIsMuted(nextMuted);
    void hapticService.light();
  }, []);

  const toggleHaptic = useCallback(async () => {
    const next = await hapticService.toggle();
    setHapticEnabled(next);
    void soundService.play('click');
  }, []);

  const purchaseProduct = useCallback(
    async (productId: IAPProductId): Promise<PurchaseResult> => {
      setIsPurchasing(true);
      try {
        const result = await iapService.purchaseProduct(productId);
        setEntitlements(result.entitlements);
        if (result.success) {
          void soundService.play('unlock');
          void hapticService.success();
        }
        return result;
      } finally {
        setIsPurchasing(false);
      }
    },
    []
  );

  const restorePurchases = useCallback(async (): Promise<PurchaseResult> => {
    setIsPurchasing(true);
    try {
      const result = await iapService.restorePurchases();
      setEntitlements(result.entitlements);
      if (result.success) {
        void soundService.play('unlock');
        void hapticService.success();
      }
      return result;
    } finally {
      setIsPurchasing(false);
    }
  }, []);

  const markQuestionSeen = useCallback(
    async (categoryId: CategoryId, questionId: string) => {
      const updated = await markQuestionAsSeen(categoryId, questionId);
      setSeenByCategory((prev) => ({
        ...prev,
        [categoryId]: updated,
      }));
    },
    []
  );

  const resetDeckProgress = useCallback(async (categoryId: CategoryId) => {
    await resetSeenQuestions(categoryId);
    setSeenByCategory((prev) => ({
      ...prev,
      [categoryId]: [],
    }));
  }, []);

  const resetAllProgress = useCallback(async () => {
    await resetAllSeenQuestions();
    setSeenByCategory(INITIAL_SEEN);
    void soundService.play('click');
    void hapticService.medium();
  }, []);

  return (
    <GameContext.Provider
      value={{
        fontsLoaded,
        isReady,
        isMuted,
        toggleMute,
        hapticEnabled,
        toggleHaptic,
        entitlements,
        products,
        isMockIAP: iapService.isUsingMockMode(),
        isPurchasing,
        purchaseProduct,
        restorePurchases,
        seenByCategory,
        markQuestionSeen,
        resetDeckProgress,
        resetAllProgress,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export function useGame(): GameContextValue {
  const ctx = useContext(GameContext);
  if (!ctx) {
    throw new Error('useGame must be used inside GameProvider');
  }
  return ctx;
}
