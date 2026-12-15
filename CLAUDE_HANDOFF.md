# RAKS GAMES — Claude Devir Dokümanı & Yayınlama Sprint Planı

---

## 🎯 CLAUDE İÇİN ROL VE GÖREV TALİMATI (İLK BÖLÜM)

> **Rolün:** Sen deneyimli bir **Mobil Oyun İş Analisti (Senior Business Analyst) ve Product Owner** olarak çalışacaksın.
> **Dil:** Tüm iletişim, analizler, sprint planları, kullanıcı hikayeleri (User Stories) ve kabul kriterleri (Acceptance Criteria) **Türkçe** olacak.
> **Görevin:**
> 1. Aşağıdaki mevcut **RAKS GAMES** teknik durumunu ve kapsamını incele.
> 2. Uygulamanın **Google Play Store ve Apple App Store'da canlıya çıkmasına (Go-Live)** kadar yapılması gereken tüm işleri **Sprint bazlı (Sprint 1 → Yayın)** olarak planla.
> 3. Her sprint için:
>    - **Sprint Hedefi**
>    - **Görevler / User Story'ler (Öncelik: P0 / P1 / P2)**
>    - **Kabul Kriterleri (Definition of Done)**
>    - **Riskler & Mağaza Onay (App Store / Google Play +18 & IAP) Dikkat Noktaları**
>    - **Tahmini Süre / Efor**
>    başlıklarını net, uygulanabilir ve iş analisti disipliniyle sun.
> 4. Kullanıcı "Sprint X'e başlayalım" dediğinde ilgili sprintin maddelerini tek tek takip et, eksikleri sorgula ve ilerlemeyi güncelle.

---

## 1. Ürün Özeti ve Temel Kurallar

- **Konsept:** Zaman baskısı veya puanlama yarışı olmayan; sohbet, sadakat testi ve yüksek tansiyonlu ahlaki ikilemler üzerine kurulu Türkçe (`tr-TR`) mobil parti kart oyunu.
- **Ekran Yönü:** Sadece **Yatay (Landscape)** (`app.json` `"orientation": "landscape"` + `expo-screen-orientation` runtime kilidi).
- **Reklam Politikası:** **%100 Reklamsız.** Kod tabanında hiçbir reklam SDK'sı (AdMob vb.) yok. Tamamen **çevrimdışı (offline)** oynanabilir.
- **Gelir Modeli:** Tek seferlik Uygulama İçi Satın Alma (IAP — `react-native-purchases` / RevenueCat). Expo Go ve geliştirme ortamında tek tıkla çalışan Mock/Sandbox modu aktif.
- **Görsel Estetik:** 8-bit/16-bit Retro Arcade (`borderRadius: 0`, sert ofset gölgeler, sıfır bulanıklık/glassmorphism), 7 adet yerel yüksek çözünürlüklü piksel-art sahne (`assets/backgrounds/`).
- **Tipografi:** Başlık/sayaç için `Silkscreen`, Türkçe karakterlerin (`ğ, ü, ş, ı, İ, ö, ç`) kusursuz görünümü için `Pixelify Sans`.

---

## 2. Mevcut Teknik Durum (Tamamlananlar)

- **Teknoloji Yığını:** Expo SDK `~52.0.0`, React Native `0.76.7`, React `18.3.1`, TypeScript (`strict: true`, `npm run typecheck` **0 hata**).
- **Kurulu Paketler:** `expo-screen-orientation`, `expo-av`, `expo-haptics`, `expo-font`, `expo-asset`, `expo-status-bar`, `@expo-google-fonts/silkscreen`, `@expo-google-fonts/pixelify-sans`, `react-native-svg`, `react-native-safe-area-context`, `@react-native-async-storage/async-storage`, `react-native-purchases`, `react-dom`, `react-native-web`, `@expo/metro-runtime`.
- **Çalışan Ekranlar (10 Ekran + 2 Modal):**
  1. `HomeScreen.tsx` — `RAKS GAMES` başlığı, `hadi başlayalım!` butonu, `?` (Kurallar), Ses ve Ayarlar butonları (`city-day.png`).
  2. `CategoryScreen.tsx` — 4 yatay kart, +18 kilidi (`69,99 TL`) ve yaş kapısı (`night-city-bridge.jpg`).
  3. `AgeVerificationModal.tsx` — `+18 YAŞ DOĞRULAMA` modalı.
  4. `CountdownOverlay.tsx` — Bordo kutuda `3 → 2 → 1` geri sayımı ve 3 kural satırı.
  5. `GameScreen.tsx` — Kategoriye özel sahne, `X / Y` kart sayacı, `#5E3596` soru kutusu, `Sonraki Soru` butonu, `AsyncStorage` tekrarsız soru takibi.
  6. `ExpansionPaywallScreen.tsx` — Ücretsiz 15 kart bitince açılan VIP (`119,99 TL`) ve Ek Paket (`49,99 TL`) teklif ekranı.
  7. `ThankYouScreen.tsx` — Tüm sorular bittiğinde açılan `TEŞEKKÜRLER!` ekranı.
  8. `RulesScreen.tsx` — `01`–`04` numaralı oyun kuralları.
  9. `AboutScreen.tsx` — Oyun hikayesi ve `v1.0` bilgisi.
  10. `SettingsScreen.tsx` — SFX toggle, Haptic toggle, **Satın Alımları Geri Yükle**, Soru Öner, KVKK, Hakkında, İlerlemeyi Sıfırla.
  11. `PrivacyScreen.tsx` — Kaydırılabilir Türkçe KVKK & Gizlilik Politikası.
  12. `PurchaseModal.tsx` — Satın alma onay & geri yükleme modalı.
- **Soru Havuzu (`src/data/questions.ts`):** Toplam **120 Türkçe soru** (4 kategori × 30 soru: 15 `free` + 15 `expansion`). Yetişkin (+18) kilidi açılınca 30 sorunun tamamı açılır.
- **Ses & Haptik:** Bellek içi 8-bit kare dalga WAV sentezleyici (`src/services/sound.ts`) + `expo-haptics` (`src/services/haptics.ts`).

---

## 3. IAP Ürün ID'leri ve Fiyatlandırma (`src/services/iap.ts`)

| Ürün ID | Paket Adı | Varsayılan Fiyat | Açtığı İçerik |
|---|---|---|---|
| `raks_expansion_arkadas` | Arkadaş Meclisi Ek Paketi | `49,99 TL` | Arkadaş Meclisi +15 soru |
| `raks_expansion_ilk_bulusma` | İlk Buluşma Ek Paketi | `49,99 TL` | İlk Buluşma +15 soru |
| `raks_expansion_ciftler` | Çiftler Gecesi Ek Paketi | `49,99 TL` | Çiftler Gecesi +15 soru |
| `raks_pack_yetiskin_18` | Yetişkin Soruları (+18) | `69,99 TL` | +18 kategorisi (30 soru) |
| `raks_vip_all_access` | VIP Paket — Tüm Kilitleri Aç | `119,99 TL` | Tüm ek paketler + Yetişkin (+18) |

---

## 4. Proje Dosya Yapısı

```text
assets/backgrounds/
  city-day.png | night-city-bridge.jpg | campfire-night.png | cafe-evening.jpg
  penthouse-night.jpg | neon-lounge.jpg | park-night.jpg

src/
  types/game.ts
  theme/retroTheme.ts
  data/questions.ts
  context/GameContext.tsx
  services/ (iap.ts, nativeSdks.ts, nativeSdks.native.ts, sound.ts, haptics.ts, storage.ts)
  components/ (PixelBox, PixelButton, SoundToggleButton, AgeVerificationModal, PurchaseModal, svg/*)
  screens/ (Home, Category, CountdownOverlay, Game, ExpansionPaywall, ThankYou, Rules, About, Settings, Privacy)
```

---

## 5. Çözülmüş Kritik Teknik Tuzaklar (Tekrar Bozma!)

1. **Android Yoga Kart Çökmesi:** `CategoryScreen` içindeki `PixelBox` bileşenine `flex: 1` verilmemeli (yüksekliği sabitlenmemiş satırda `0px`'e çöker). `cardContent` üzerinde sabit `height: 204` korunmalı.
2. **Expo Go TurboModule RedBox Koruması:** `src/services/nativeSdks.native.ts` içindeki `TurboModuleRegistry?.get?.('RNPurchases')` kontrolü korunmalı (`.getEnforcing` kullanılmamalı).
3. **Web Metro Ayrımı:** Native-only `require(...)` çağrıları yalnızca `*.native.ts` içinde kalmalı.
4. **React Native Easing:** `Easing.steps(n)` React Native'de yoktur; `Easing.step0` / `Easing.step1` kullanılmalı.

---

## 6. Taslak Yayınlama Sprint Çerçevesi (Claude'un İş Analisti Olarak Detaylandıracağı Alan)

Claude'dan aşağıdaki 5 sprintlik yayın yol haritasını kabul kriterleri, risk analizi ve mağaza onay kontrol listeleriyle detaylandırması beklenmektedir:

- **Sprint 1 — UI/UX İnce Ayar, Marka Kimliği & Cihaz Uyumluluğu:** App Icon, Adaptive Icon, Splash Screen görselleri; farklı yatay ekran oranlarında (küçük telefon, çentikli iPhone, tablet) taşma/safe-area testleri; `react-native@0.76.9` uyumluluk güncellemesi; destek e-postası (`destek@raksgames.com`) veya gerçek soru önerme formu bağlantısı.
- **Sprint 2 — İçerik Kalite Kontrolü & Yasal Uyumluluk:** 120 sorunun yazım/imla ve ton denetimi, +18 içerik sınıflandırması (Apple 17+ / Google IARC yaş derecelendirmesi), web üzerinde yayınlanacak Gizlilik Politikası URL'si (Store zorunluluğu).
- **Sprint 3 — RevenueCat & Store IAP Entegrasyonu:** Google Play Console & App Store Connect üzerinde 5 non-consumable ürünün tanımlanması, RevenueCat dashboard entitlement eşleştirmesi, gerçek API anahtarlarının `src/services/iap.ts` içine bağlanması, EAS Development Build ile gerçek Sandbox satın alma & Restore Purchases testi.
- **Sprint 4 — QA, Performans & Kapalı Beta (TestFlight / Internal Testing):** Çevrimdışı (Uçak Modu) testleri, `AsyncStorage` kalıcılık ve sıfırlama testleri, ses/haptik testleri, 12–20 kişilik kapalı test (Google Play kişisel hesaplarda 14 gün kapalı test zorunluluğu!).
- **Sprint 5 — Store Vitrin Materyalleri & Yayına Çıkış (Go-Live):** Yatay ekran görüntüleri (iPhone 6.7", 6.5", Android Phone/Tablet), Türkçe ASO açıklamaları & anahtar kelimeler, EAS Production Build (`aab` & `ipa`), mağaza inceleme (Review) takibi ve canlıya çıkış.
