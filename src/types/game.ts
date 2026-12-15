export type CategoryId =
  | 'arkadas_meclisi'
  | 'ilk_bulusma'
  | 'ciftler_gecesi'
  | 'yetiskin_18';

export type QuestionTier = 'free' | 'expansion';

export interface Question {
  id: string;
  categoryId: CategoryId;
  tier: QuestionTier;
  text: string;
}

export type IAPProductId =
  | 'raks_expansion_arkadas'
  | 'raks_expansion_ilk_bulusma'
  | 'raks_expansion_ciftler'
  | 'raks_pack_yetiskin_18'
  | 'raks_vip_all_access';

export interface CategoryMeta {
  id: CategoryId;
  title: string;
  uppercaseTitle: string;
  subtitle: string;
  isPremiumDeck: boolean;
  accentColor: string;
  borderColor: string;
  badgeText: string;
  productId?: IAPProductId;
  expansionProductId: IAPProductId;
  defaultPriceLabel: string;
}

export interface IAPProductInfo {
  id: IAPProductId;
  title: string;
  description: string;
  priceString: string;
}

export interface PurchaseEntitlements {
  isVipAllAccess: boolean;
  unlockedAdultDeck: boolean;
  unlockedExpansions: Record<CategoryId, boolean>;
}

export type ScreenName =
  | 'Home'
  | 'Category'
  | 'Countdown'
  | 'Game'
  | 'ExpansionPaywall'
  | 'ThankYou'
  | 'Settings'
  | 'Rules'
  | 'About'
  | 'Privacy';
