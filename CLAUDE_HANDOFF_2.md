# RAKS GAMES — Devir Dosyası #2 (Yeni Oturum / Yeni Proje İçin)

> **Amaç:** Bu dosya, `CLAUDE_HANDOFF.md` (ilk devir) sonrasında yapılan her şeyi, bilinen ortam tuzaklarını ve **yapılacak işleri sprint sprint** anlatır. Yeni bir Claude oturumu bu dosyayı + `SPRINT_PLAN.md` + `QUESTION_AUDIT.md` okuyarak kaldığı yerden devam edebilir.
> **Dil:** Kullanıcı Türkçe konuşuyor; yanıtlar Türkçe. Ürün dili de `tr-TR`.
> **Tarih:** 2026-12-15

---

## 1. Ürün (kısa)
Türkçe, **yatay (landscape)**, 8/16-bit retro parti kart oyunu. Expo SDK 52 + React Native + TypeScript (strict). **%100 reklamsız**, çevrimdışı, tek seferlik IAP (RevenueCat). 10 ekran, 120 soru (4 kategori × 30), 5 IAP ürünü. Ayrıntı: `CLAUDE_HANDOFF.md`.

## 2. Bu oturumda yapılanlar (özet)
| Alan | Sonuç |
|---|---|
| İkon / splash | `assets/icon.png`, `adaptive-icon.png`, `splash.png`, `splash-icon.png` (programatik, **geçici**) üretildi. `expo-splash-screen` eklendi, `app.json` plugin'e bağlandı. **Android emülatörde doğrulandı** (simge + splash). Nihai marka ikonu yok. |
| EAS | `eas.json` (development / preview / production) + `expo-dev-client` eklendi. `eas login`, `eas init`, ilk bulut build'i **yapılmadı** (kullanıcı hesabı gerekir). |
| Yerel Android build | `npx expo run:android` ile **dev build çalıştı**, uygulama emülatörde açılıyor. `android/` klasörü artık projede (prebuild çıktısı). |
| Font hatası | Dev build'de pixel fontlar yüklenmiyordu: `expo-file-system` eksikti → kuruldu, düzeldi. |
| Tasarım karşılaştırması | 12 HTML mockup ile uygulama karşılaştırıldı. Kozmetik farklar giderildi (soru sayacı kategori rengi, +18 başlık/sayaç kutusu, "KVKK & Gizlilik Politikası", "KİLİDİ AÇ →"). |
| Güvenlik/gelir | `src/services/iap.ts`: **mock IAP yalnızca `__DEV__`'de** ücretsiz açma yapar; üretimde satın alma/geri yükleme hata döner (S2-06). |
| İçerik denetimi | 120 soru denetlendi → `QUESTION_AUDIT.md`. Düzeltmeler uygulandı: `am_12`, `am_14`, `am_20`, `cg_01`, `cg_12`, `cg_20`, `ib_14` + `GameScreen`'de +18 için "EK PAKET" etiketi gizlendi. |
| Sprint planı | `SPRINT_PLAN.md` — Sprint 1–5 (Go-Live), user story'ler, DoD, mağaza riskleri, efor. |
| React Native | `0.76.7 → 0.76.9` yükseltildi (`npx expo install --fix`), typecheck temiz. **Yeniden native build başlatıldı; sonucu doğrulanmadı** (bkz. §5). |

## 3. Açık kararlar (kullanıcıdan bekleyen)
| # | Karar |
|---|---|
| K1 | Mockup'larda **AdMob/reklam, ₺39,99 tek ek paket, "+50 yeni soru"** var; uygulama reklamsız, 49,99 TL, +15 soru. **Öneri:** uygulamanın mevcut hali doğru; mockup'lar eski. Gizlilik metni ve Data Safety buna bağlı. |
| K2 | +18 deste fiyatı: mockup ₺49,99 / uygulama 69,99 TL. |
| K3 | Display fontu: mockup `Press Start 2P` / uygulama `Silkscreen`. (Yeni font paketi + metin genişlikleri etkilenir.) |
| K4 | Geliştirici hesabı: kişisel mi kurumsal mı? (Google Play 14 gün kapalı test kuralı kişisel hesaplar için geçerli; güncel şartı Play Console'dan doğrula.) |
| K5 | `cg_11`, `cg_17`, `cg_28`, `cg_30` "ben/benden" diliyle yazılı, diğerleri "sen/partnerin" — hangisi? Ayrıca birbirine benzeyen soru çiftleri (QUESTION_AUDIT §5) birleştirilsin mi? |

## 4. Kullanıcıdan gereken (benim yapamadıklarım)
- Expo hesabı (`eas login`/`eas init`), Google Play + Apple Developer hesapları, RevenueCat genel SDK anahtarları (`src/services/iap.ts` içinde `REPLACE_WITH_YOUR…` hâlâ placeholder).
- Gerçek destek e-postası: `destek@raksgames.com` (`SettingsScreen.tsx`) yer tutucu.
- Hesap girişi, şifre, ödeme, doğrulama kodları **her zaman kullanıcıya aittir**.

## 5. Mevcut teknik durum / doğrulanması gerekenler
1. **React Native 0.76.9 native build'i:** Son komut (`build_android.ps1`, Terminal sekmesi "Android build 7") çalışırken oturum kesildi. Önce `android/app/build/outputs/apk/debug/app-debug.apk` zaman damgasına ve emülatörde `com.raksgames.party` uygulamasının açılıp açılmadığına bak. Gerekirse build'i yeniden başlat (§6).
2. `npm run typecheck` → 0 hata (son kontrol RN 0.76.9 sonrası).
3. **iOS hiç denenmedi** (Windows'ta yerel iOS build yok; yalnızca EAS bulut build).
4. Splash iOS'ta tek kare logo kullanıyor (plugin tek görsel); iOS'ta görsel doğrulama yok.
5. Projede **git yok**. `android/`, `node_modules/` sürüm kontrolüne alınırsa dışarıda tutulmalı. (EAS/prebuild `android/`'i `app.json`'dan yeniden üretir.)

## 6. Ortam tuzakları (Windows) — **tekrar yaşanmasın**
| Sorun | Neden / Çözüm |
|---|---|
| `java` bulunamıyor | PATH'te JDK yok. Android Studio'nun JBR'si **Java 25** → Gradle 8.10.2 ile uyumsuz (`Unsupported class file major version 69`). **JDK 17 (Temurin) kuruldu:** `C:\Program Files\Eclipse Adoptium\jdk-17.0.21.10002-hotspot` (`winget install EclipseAdoptium.Temurin.17.JDK`). |
| `Unable to establish loopback connection` (Gradle) | Claude'un **kendi kabuk ortamından** (sandbox) çalıştırınca oluşur. Çözüm: komutu kullanıcının **Terminal paneli** sekmesinde çalıştır (`run_in_terminal`). |
| `Could not move temporary workspace` | Proje **OneDrive** içinde; senkronizasyon `android/.gradle`'ı kilitliyor. Çözüm: `android/gradle.properties` içinde `org.gradle.projectcachedir=C:/Users/batuhan.sahin/.gradle/raks-project-cache`. (**`prebuild --clean` bunu silebilir**; sonra yeniden ekle.) Mümkünse projeyi OneDrive dışına taşı. |
| Port 8081 dolu | Kullanıcının başka Metro'su var. Build `--port 8082` kullanıyor. Başka işlemleri durdurma. |
| Expo Go güncelleme sorusu (non-interactive hata) | `--android` ile Expo Go otomatik güncelleme ister. Kullanma; dev build kullan. |
| Git Bash `/sdcard/...` yolunu bozar | `adb` komutlarını PowerShell'den çalıştır. |
| PowerShell `>` ile PNG bozulur | `adb exec-out screencap > dosya` kullanma; cihazda `screencap` + `adb pull`. |
| Çok uzun bekleme komutları kullanıcıyı rahatsız etti | Uzun `Start-Sleep` yerine kısa kontroller yap, durumu raporla, kullanıcıya haber ver. |
| Terminal komutu kısıtları | `run_in_terminal` tek satır, değişken okuyamaz → ortam ayarlarını bir `.ps1` dosyasına yaz, onu çağır. |

### Yerel build betiği (`build_android.ps1`, scratchpad'de; kaybolabilir — buradan yeniden oluştur)
```powershell
Set-Location "C:\Users\batuhan.sahin\OneDrive - Logo\Desktop\raks"
$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-17.0.21.10002-hotspot"
$env:ANDROID_HOME = "C:\Users\batuhan.sahin\AppData\Local\Android\Sdk"
$env:Path = "$env:JAVA_HOME\bin;$env:ANDROID_HOME\platform-tools;$env:Path"
.\android\gradlew.bat --stop
npx expo run:android --port 8082
```
İlk build ~25 dk, önbellekli sonrakiler ~5–10 dk sürer.

### Çözülmüş eski tuzaklar (hâlâ geçerli, ilk devirden)
`PixelBox`'a `flex:1` verme (kart `height:204`); `react-native-purchases`'ı `TurboModuleRegistry.get` kontrolü olmadan `require` etme; native `require`'lar yalnızca `*.native.ts`'te; `Easing.steps` yok.

## 7. Sprint planı (özet — ayrıntı: `SPRINT_PLAN.md`)
Her sprint 2 hafta; toplam ≈ 94 SP / ≈ 52 adam-gün; ≈ 10 hafta (inceleme beklemeleri dahil).

| Sprint | Hedef | Ana işler | Durum |
|---|---|---|---|
| **1** | Temel + kararlar | `eas init` ve dev build (S1-01), hesaplar (S1-02), K1–K4 (S1-03), gerçek destek e-postası (S1-04), RN 0.76.9 (S1-05 — kodu yapıldı, build doğrulanacak), nihai ikon (S1-06), app.json sürüm alanları (S1-07) | S1-05/06 kısmen |
| **2** | Gerçek IAP + kapalı test başlangıcı | 5 ürün Play/App Store'da, RevenueCat anahtarları, entitlement/geri yükleme testleri, hata mesajları, AAB + Play kapalı test (≥12 test kullanıcısı, 14 gün) | S2-06 (kod) bitti |
| **3** | Kalite + içerik + uyumluluk | 120 soru denetimi (yapıldı, K5 bekliyor), +18 yaş derecelendirmesi, KVKK URL'si, cihaz matrisi QA, erişilebilirlik, font kararı | S3-01 kısmen |
| **4** | Mağaza hazırlığı + iOS | TR mağaza metni, **yatay** ekran görüntüleri, Data Safety/IARC/Privacy Label, iOS TestFlight, Play üretim erişimi başvurusu | — |
| **5** | Go-Live | Kademeli Play yayını, App Store incelemesi, gerçek ödeme doğrulaması, ilk 72 saat izleme, hotfix süreci | — |

**Kritik yol:** Kapalı test Sprint 2 sonunda başlamalı (kişisel Play hesabı ise 14 kesintisiz gün gerekir).

## 8. Yeni projede ilk yapılacaklar (öneri sırası)
1. `CLAUDE_HANDOFF.md`, bu dosya, `SPRINT_PLAN.md`, `QUESTION_AUDIT.md` oku. `npm run typecheck` çalıştır.
2. §5.1: RN 0.76.9 build'ini doğrula (gerekirse §6 betiğiyle yeniden başlat), emülatörde aç.
3. Kullanıcıdan K1–K5 kararlarını ve §4 listesini iste.
4. Kararlar sonrası: mockup/uygulama uyumunu kapat (font, fiyat), sonra Sprint 2'ye (gerçek IAP) geç.
5. Projeyi OneDrive dışına taşıma ve `git init` (+ `.gitignore`: `node_modules/`, `android/`, `ios/`) önerisini kullanıcıya sun.

## 9. Önemli dosyalar
`App.tsx` · `app.json` · `eas.json` · `android/gradle.properties` · `src/services/iap.ts` · `src/data/questions.ts` · `src/screens/GameScreen.tsx` · `SPRINT_PLAN.md` · `QUESTION_AUDIT.md` · `assets/` (icon, adaptive-icon, splash, splash-icon, backgrounds/)
