import { Platform } from 'react-native';
import {
  CategoryId,
  IAPProductId,
  IAPProductInfo,
  PurchaseEntitlements,
} from '../types/game';
import { getPurchasesSdk } from './nativeSdks';
import {
  DEFAULT_ENTITLEMENTS,
  loadEntitlements,
  saveEntitlements,
} from './storage';

/**
 * RevenueCat & Store Configuration (100% Ad-Free IAP Model)
 * Replace placeholder SDK keys with real RevenueCat keys before store submission.
 */
export const REVENUECAT_CONFIG = {
  iosApiKey: 'appl_REPLACE_WITH_YOUR_REVENUECAT_IOS_KEY',
  androidApiKey: 'goog_REPLACE_WITH_YOUR_REVENUECAT_ANDROID_KEY',
  entitlements: {
    vipAllAccess: 'vip_all_access',
    adultDeck: 'pack_yetiskin_18',
    expansionArkadas: 'expansion_arkadas',
    expansionIlkBulusma: 'expansion_ilk_bulusma',
    expansionCiftler: 'expansion_ciftler',
  },
};

export const MOCK_PRODUCTS: Record<IAPProductId, IAPProductInfo> = {
  raks_expansion_arkadas: {
    id: 'raks_expansion_arkadas',
    title: 'Arkadaş Meclisi Ek Paketi',
    description:
      'Arkadaş Meclisi destesine +15 yeni sert ikilem sorusu ekler.',
    priceString: '49,99 TL',
  },
  raks_expansion_ilk_bulusma: {
    id: 'raks_expansion_ilk_bulusma',
    title: 'İlk Buluşma Ek Paketi',
    description: 'İlk Buluşma destesine +15 yeni derin sohbet sorusu ekler.',
    priceString: '49,99 TL',
  },
  raks_expansion_ciftler: {
    id: 'raks_expansion_ciftler',
    title: 'Çiftler Gecesi Ek Paketi',
    description: 'Çiftler Gecesi destesine +15 yeni ilişki ikilemi ekler.',
    priceString: '49,99 TL',
  },
  raks_pack_yetiskin_18: {
    id: 'raks_pack_yetiskin_18',
    title: 'Yetişkin Soruları (+18)',
    description:
      'Cesur ve filtresiz 30 soruluk +18 destesinin kilidini kalıcı olarak açar.',
    priceString: '69,99 TL',
  },
  raks_vip_all_access: {
    id: 'raks_vip_all_access',
    title: 'VIP Paket — Tüm Kilitleri Aç',
    description:
      'Tüm kategorilerin ek paketlerini ve Yetişkin (+18) destesini tek seferde açar.',
    priceString: '119,99 TL',
  },
};

export interface PurchaseResult {
  success: boolean;
  cancelled?: boolean;
  errorMessage?: string;
  entitlements: PurchaseEntitlements;
}

function hasRealApiKey(): boolean {
  const key =
    Platform.OS === 'ios'
      ? REVENUECAT_CONFIG.iosApiKey
      : REVENUECAT_CONFIG.androidApiKey;
  return Boolean(key && !key.includes('REPLACE_WITH_YOUR'));
}

function applyProductToEntitlements(
  current: PurchaseEntitlements,
  productId: IAPProductId
): PurchaseEntitlements {
  const next: PurchaseEntitlements = {
    isVipAllAccess: current.isVipAllAccess,
    unlockedAdultDeck: current.unlockedAdultDeck,
    unlockedExpansions: { ...current.unlockedExpansions },
  };

  switch (productId) {
    case 'raks_vip_all_access':
      next.isVipAllAccess = true;
      next.unlockedAdultDeck = true;
      next.unlockedExpansions = {
        arkadas_meclisi: true,
        ilk_bulusma: true,
        ciftler_gecesi: true,
        yetiskin_18: true,
      };
      break;
    case 'raks_pack_yetiskin_18':
      next.unlockedAdultDeck = true;
      next.unlockedExpansions.yetiskin_18 = true;
      break;
    case 'raks_expansion_arkadas':
      next.unlockedExpansions.arkadas_meclisi = true;
      break;
    case 'raks_expansion_ilk_bulusma':
      next.unlockedExpansions.ilk_bulusma = true;
      break;
    case 'raks_expansion_ciftler':
      next.unlockedExpansions.ciftler_gecesi = true;
      break;
  }

  return next;
}

class IAPService {
  private isConfigured = false;
  private isMockMode = true;
  private cachedEntitlements: PurchaseEntitlements = DEFAULT_ENTITLEMENTS;
  private catalog: Record<IAPProductId, IAPProductInfo> = { ...MOCK_PRODUCTS };

  async init(): Promise<PurchaseEntitlements> {
    this.cachedEntitlements = await loadEntitlements();

    const Purchases = getPurchasesSdk();
    if (!Purchases || !hasRealApiKey()) {
      this.isMockMode = true;
      this.isConfigured = true;
      return this.cachedEntitlements;
    }

    try {
      const apiKey =
        Platform.OS === 'ios'
          ? REVENUECAT_CONFIG.iosApiKey
          : REVENUECAT_CONFIG.androidApiKey;

      Purchases.configure({ apiKey });
      this.isMockMode = false;
      this.isConfigured = true;

      try {
        const productIds = Object.keys(MOCK_PRODUCTS) as IAPProductId[];
        const storeProducts = await Purchases.getProducts(productIds);
        for (const sp of storeProducts) {
          const id = sp.identifier as IAPProductId;
          if (this.catalog[id]) {
            this.catalog[id] = {
              ...this.catalog[id],
              title: sp.title || this.catalog[id].title,
              description: sp.description || this.catalog[id].description,
              priceString: sp.priceString || this.catalog[id].priceString,
            };
          }
        }
      } catch {
        // Offline fallback: keep local Turkish prices
      }

      try {
        const info = await Purchases.getCustomerInfo();
        this.cachedEntitlements = this.mergeCustomerInfo(
          this.cachedEntitlements,
          info
        );
        await saveEntitlements(this.cachedEntitlements);
      } catch {
        // Offline fallback: keep cached AsyncStorage entitlements
      }
    } catch {
      this.isMockMode = true;
      this.isConfigured = true;
    }

    return this.cachedEntitlements;
  }

  private mergeCustomerInfo(
    local: PurchaseEntitlements,
    customerInfo: {
      entitlements?: { active?: Record<string, unknown> };
      allPurchasedProductIdentifiers?: string[];
    }
  ): PurchaseEntitlements {
    const active = customerInfo.entitlements?.active ?? {};
    const purchased = customerInfo.allPurchasedProductIdentifiers ?? [];

    let merged: PurchaseEntitlements = {
      isVipAllAccess:
        local.isVipAllAccess ||
        Boolean(active[REVENUECAT_CONFIG.entitlements.vipAllAccess]),
      unlockedAdultDeck:
        local.unlockedAdultDeck ||
        Boolean(active[REVENUECAT_CONFIG.entitlements.adultDeck]),
      unlockedExpansions: {
        arkadas_meclisi:
          local.unlockedExpansions.arkadas_meclisi ||
          Boolean(active[REVENUECAT_CONFIG.entitlements.expansionArkadas]),
        ilk_bulusma:
          local.unlockedExpansions.ilk_bulusma ||
          Boolean(active[REVENUECAT_CONFIG.entitlements.expansionIlkBulusma]),
        ciftler_gecesi:
          local.unlockedExpansions.ciftler_gecesi ||
          Boolean(active[REVENUECAT_CONFIG.entitlements.expansionCiftler]),
        yetiskin_18:
          local.unlockedExpansions.yetiskin_18 ||
          Boolean(active[REVENUECAT_CONFIG.entitlements.adultDeck]),
      },
    };

    if (merged.isVipAllAccess) {
      merged = applyProductToEntitlements(merged, 'raks_vip_all_access');
    }

    for (const pid of purchased) {
      if (pid in MOCK_PRODUCTS) {
        merged = applyProductToEntitlements(merged, pid as IAPProductId);
      }
    }

    return merged;
  }

  isUsingMockMode(): boolean {
    return this.isMockMode;
  }

  getAllProducts(): Record<IAPProductId, IAPProductInfo> {
    return this.catalog;
  }

  getExpansionProductId(categoryId: CategoryId): IAPProductId {
    switch (categoryId) {
      case 'arkadas_meclisi':
        return 'raks_expansion_arkadas';
      case 'ilk_bulusma':
        return 'raks_expansion_ilk_bulusma';
      case 'ciftler_gecesi':
        return 'raks_expansion_ciftler';
      case 'yetiskin_18':
        return 'raks_pack_yetiskin_18';
    }
  }

  async purchaseProduct(productId: IAPProductId): Promise<PurchaseResult> {
    if (!this.isConfigured) {
      await this.init();
    }

    if (this.isMockMode) {
      // Üretim derlemesinde mock asla ücretsiz açma yapmaz (S2-06).
      if (!__DEV__) {
        return {
          success: false,
          errorMessage:
            'Satın alma servisi şu an kullanılamıyor. Lütfen daha sonra tekrar dene.',
          entitlements: this.cachedEntitlements,
        };
      }
      await new Promise((resolve) => setTimeout(resolve, 350));
      this.cachedEntitlements = applyProductToEntitlements(
        this.cachedEntitlements,
        productId
      );
      await saveEntitlements(this.cachedEntitlements);
      return {
        success: true,
        entitlements: this.cachedEntitlements,
      };
    }

    const Purchases = getPurchasesSdk();
    if (!Purchases) {
      return {
        success: false,
        errorMessage: 'Satın alma servisi şu an kullanılamıyor.',
        entitlements: this.cachedEntitlements,
      };
    }

    try {
      const storeProducts = await Purchases.getProducts([productId]);
      const target = storeProducts[0];
      if (!target) {
        return {
          success: false,
          errorMessage: 'Ürün mağazada bulunamadı. Lütfen daha sonra tekrar dene.',
          entitlements: this.cachedEntitlements,
        };
      }

      const { customerInfo } = await Purchases.purchaseStoreProduct(target);
      this.cachedEntitlements = this.mergeCustomerInfo(
        applyProductToEntitlements(this.cachedEntitlements, productId),
        customerInfo
      );
      await saveEntitlements(this.cachedEntitlements);

      return {
        success: true,
        entitlements: this.cachedEntitlements,
      };
    } catch (err: unknown) {
      const errorObj = err as { userCancelled?: boolean; message?: string };
      if (errorObj?.userCancelled) {
        return {
          success: false,
          cancelled: true,
          entitlements: this.cachedEntitlements,
        };
      }
      return {
        success: false,
        errorMessage:
          errorObj?.message || 'Satın alma tamamlanamadı. Lütfen tekrar dene.',
        entitlements: this.cachedEntitlements,
      };
    }
  }

  async restorePurchases(): Promise<PurchaseResult> {
    if (!this.isConfigured) {
      await this.init();
    }

    if (this.isMockMode) {
      if (!__DEV__) {
        return {
          success: false,
          errorMessage: 'Geri yükleme şu an kullanılamıyor.',
          entitlements: this.cachedEntitlements,
        };
      }
      this.cachedEntitlements = await loadEntitlements();
      return {
        success: true,
        entitlements: this.cachedEntitlements,
      };
    }

    const Purchases = getPurchasesSdk();
    if (!Purchases) {
      return {
        success: false,
        errorMessage: 'Geri yükleme şu an kullanılamıyor.',
        entitlements: this.cachedEntitlements,
      };
    }

    try {
      const customerInfo = await Purchases.restorePurchases();
      this.cachedEntitlements = this.mergeCustomerInfo(
        this.cachedEntitlements,
        customerInfo
      );
      await saveEntitlements(this.cachedEntitlements);
      return {
        success: true,
        entitlements: this.cachedEntitlements,
      };
    } catch {
      return {
        success: false,
        errorMessage: 'Satın alımlar geri yüklenemedi.',
        entitlements: this.cachedEntitlements,
      };
    }
  }
}

export const iapService = new IAPService();
