# RAKS GAMES — Sprint Planı (Sprint 1 → Sprint 5 / Go-Live)

> **Rol:** Kıdemli Mobil Oyun İş Analisti · **Dil:** Türkçe · **Sürüm:** v1.0 mağaza yayını
> **Takip:** Her User Story'nin yanındaki `[ ]` kutusunu tamamlandığında `[x]` yapın. Durum sütunları: `Bekliyor / Devam / Bitti / Engelli`.

---

## 0. Başlangıç Durumu (Baseline)

| Başlık | Mevcut durum |
|---|---|
| Ürün | Türkçe (`tr-TR`), yatay (landscape), 8/16-bit retro parti kart oyunu. Zamanlayıcı, puan, rekabet **yok**. |
| Teknoloji | Expo SDK 52, React Native 0.76.7, TypeScript strict. `npm run typecheck` → 0 hata. |
| Ekranlar (10) | Home, Category, Countdown, Game, ExpansionPaywall, ThankYou, Rules, About, Settings, Privacy |
| İçerik | **120 soru** = 4 kategori × 30 (Arkadaş Meclisi, İlk Buluşma, Çiftler Gecesi: 15 ücretsiz + 15 ek; Yetişkin +18: 30 soru, satın alınca açılır) |
| IAP (5 ürün, tek seferlik) | `raks_expansion_arkadas` 49,99 · `raks_expansion_ilk_bulusma` 49,99 · `raks_expansion_ciftler` 49,99 · `raks_pack_yetiskin_18` 69,99 · `raks_vip_all_access` 119,99 (TL, yedek fiyat) |
| IAP durumu | RevenueCat entegre ama **Mock/Sandbox modunda** (placeholder anahtar veya Expo Go'da yerel modül yok). |
| Reklam | %100 reklamsız, çevrimdışı oynanabilir. |
| Marka varlıkları | `icon.png`, `adaptive-icon.png`, `splash.png` **geçici (placeholder)** üretildi ve `app.json`'a bağlandı; cihazda görsel doğrulama yapılmadı. |
| EAS | `eas.json` (development / preview / production) ve `expo-dev-client` eklendi. `eas login`, `eas init` ve ilk build **yapılmadı**. |
| Tasarım uyumu | Tasarım mockupları ile uygulama karşılaştırıldı; kozmetik farklar giderildi. Aşağıdaki **Açık Kararlar** bekliyor. |

### Çözülmüş Teknik Tuzaklar (Tekrar Eklenmeyecek — Regresyon Testi Kapsamı)
1. **Android Yoga yükseklik çökmesi:** `flexDirection: 'row'` içinde yüksekliği olmayan kapsayıcıda `PixelBox`'a `flex: 1` verilmez; `CategoryScreen` kart içeriği `height: 204` sabit.
2. **Expo Go TurboModule RedBox:** `react-native-purchases` önce `TurboModuleRegistry?.get?.('RNPurchases')` ile kontrol edilmeden `require` edilmez (`nativeSdks.native.ts`).
3. **Web Metro paketleme:** Yalnızca-native `require` çağrıları `*.native.ts` içinde kalır, `nativeSdks.ts` boş yedek döner.
4. **`Easing.steps` yok:** `Easing.step0` / `Easing.step1` kullanılır.

### Açık Kararlar (Sprint 1'de kapatılmalı — kapanmadan ilerleyen işler risk altında)
| # | Karar | Neden önemli |
|---|---|---|
| K1 | Mockup'larda **AdMob / reklam, ₺39,99 tek ek paket, "+50 yeni soru"** var; uygulamada reklamsız, 49,99 TL ve 15 ek soru var. Hangisi doğru? | Gizlilik politikası, Data Safety formu ve fiyatlar buna bağlı. **Öneri:** Uygulamanın mevcut hali (reklamsız) esas alınır, mockup'lar güncellenir. |
| K2 | +18 deste fiyatı: mockup ₺49,99 / uygulama 69,99 TL. | Mağaza ürün fiyatı ile arayüz tutarlı olmalı. |
| K3 | Display fontu: mockup `Press Start 2P` / uygulama `Silkscreen`. | Marka tutarlılığı; yeni font paketi ve metin genişlikleri etkilenir. |
| K4 | Geliştirici hesabı türü: kişisel mi, kurumsal mı? | Google Play 14 günlük kapalı test kuralı **kişisel** hesaplar için geçerli (bkz. Sprint 2 riskleri). |

---

## Genel Takvim ve Kritik Yol

Her sprint **2 hafta**, tek geliştirici + iş analisti/test desteği varsayılmıştır. Efor birimi: **SP = Story Point**, yanında yaklaşık **adam-gün (g)**.

```
Sprint 1 ── Sprint 2 ── Sprint 3 ──────── Sprint 4 ── Sprint 5
 Temel      Gerçek IAP   Kalite+İçerik    Mağaza      Go-Live
 +Kararlar  +Kapalı test (kapalı test     hazırlığı   +Yayın
            BAŞLATMA     14 gün sürer)    +iOS TF
```

**Kritik yol:** Google Play (kişisel hesap ise) üretim erişimi için kapalı testin **kesintisiz 14 gün** sürmesi gerekir ve test sırasında gerçek IAP'li bir AAB yüklü olmalıdır. Bu yüzden kapalı test **Sprint 2 sonunda başlamalı**; Sprint 3 boyunca çalışır. Test başlamadan Sprint 4–5 planı kayar.

---

# SPRINT 1 — Temel Altyapı, Hesaplar ve Kararlar

**Süre:** Hafta 1–2 · **Toplam efor:** ~16 SP (~9 g)

## Sprint Hedefi
Gerçek cihazda çalışan bir **development build** elde etmek, mağaza/ödeme hesaplarını açmak ve açık ürün kararlarını (K1–K4) kapatarak sonraki sprintlerdeki yeniden işi sıfırlamak.

## User Story'ler

| ID | Öncelik | User Story | Efor | Durum |
|---|---|---|---|---|
| S1-01 | **P0** | Bir geliştirici olarak `eas login`/`eas init` ile projeyi Expo hesabına bağlayıp development build alabilmeliyim, böylece Expo Go dışında gerçek native modüllerle test yapabilirim. | 3 SP (1,5 g) | [ ] |
| S1-02 | **P0** | Bir ürün sahibi olarak Google Play Console ve Apple Developer hesaplarını açmak istiyorum; hesap türü kararı (K4) verilmiş olsun. | 2 SP (1 g + bekleme) | [ ] |
| S1-03 | **P0** | Bir ürün sahibi olarak K1–K3 kararlarını yazılı kapatmak istiyorum; böylece fiyat, gizlilik ve tasarım tutarlı olsun. | 2 SP (1 g) | [ ] |
| S1-04 | **P0** | Bir kullanıcı olarak "Soru Öner" ile gerçek bir adrese ulaşabilmeliyim (`destek@raksgames.com` yer tutucudur). | 1 SP (0,5 g) | [ ] |
| S1-05 | **P1** | Bir geliştirici olarak `react-native`'i 0.76.9'a (`npx expo install --fix`) yükseltmek istiyorum; Expo uyarısı kalksın. | 2 SP (1 g) | [ ] |
| S1-06 | **P1** | Bir tasarımcı olarak geçici ikon/splash'ı cihazda doğrulamak ve nihai marka ikonunu hazırlamak istiyorum (adaptive-icon güvenli alan, 1024 px, alfa kanalı kontrolü). | 3 SP (1,5 g) | [~] Geçici ikon ve splash Android emülatöründe doğrulandı (`expo-splash-screen` eklendi, prebuild çalıştı). Nihai marka ikonu ve gerçek cihaz testi bekliyor. |
| S1-07 | **P1** | Bir geliştirici olarak `app.json`'u tamamlamak istiyorum (`version`, `android.versionCode` yönetimi, `ios.buildNumber`, `privacy`, izin listesi sadeliği). | 2 SP (1 g) | [ ] |
| S1-08 | **P2** | Bir geliştirici olarak Mock IAP modunun **üretim derlemesinde kapalı** olmasını garanti eden bir bayrak/derleme kontrolü tasarlamak istiyorum (Sprint 2'ye hazırlık). | 1 SP (0,5 g) | [x] S2-06 ile karşılandı: mock yalnızca `__DEV__`'de çalışır. |

## Kabul Kriterleri (DoD)
- [ ] `eas build --profile development --platform android` başarıyla tamamlanır; APK emülatör **ve** en az 1 fiziksel cihazda açılır.
- [ ] Uygulama ikonu ve splash cihazda doğru görünür; adaptive icon farklı launcher maskelerinde kırpılmaz.
- [ ] K1–K4 kararları bu belgenin "Açık Kararlar" tablosuna işlenir ve sahibi tarafından onaylanır.
- [ ] Gerçek destek e-postası/formu `SettingsScreen.tsx`'te yer alır ve tıklandığında posta uygulaması açılır.
- [ ] `npm run typecheck` 0 hata; 4 çözülmüş tuzak için regresyon kontrol listesi (Bölüm 0) çalıştırılır.
- [ ] Hesaplar açıldı; bekleme gerektiren doğrulamalar (D-U-N-S, kimlik) **başlatıldı**.

## Mağaza Onay Riskleri
| Risk | Olasılık | Etki | Önlem |
|---|---|---|---|
| Kişisel Play hesabı → 14 gün kapalı test zorunluluğu takvimi kaydırır | Yüksek | Yüksek | Karar K4'ü Sprint 1'de ver; kurumsal hesap mümkünse bu kuraldan muaf olabilir (güncel politikayı Play Console'dan doğrula). |
| Hesap/kimlik doğrulama beklemesi (Apple, Google, D-U-N-S) | Orta | Yüksek | Doğrulamaları **ilk gün** başlat. |
| Windows geliştirme ortamında iOS yerel build alınamaz | Kesin | Orta | iOS yalnızca EAS bulut build ile; Apple hesabı olmadan iOS testi yapılamaz. |
| Mockup–uygulama çelişkisi (reklam/fiyat) sonradan gizlilik metnini bozar | Orta | Orta | K1'i erken kapat. |

---

# SPRINT 2 — Gerçek IAP Entegrasyonu ve Kapalı Test Başlangıcı

**Süre:** Hafta 3–4 · **Toplam efor:** ~24 SP (~13 g) — en yüklü sprint

## Sprint Hedefi
5 IAP ürününü mağazalarda tanımlayıp RevenueCat ile gerçek **sandbox satın alma → yetki açma → geri yükleme** akışını doğrulamak; imzalı bir **AAB** üretip Google Play **kapalı testini başlatmak**.

## User Story'ler

| ID | Öncelik | User Story | Efor | Durum |
|---|---|---|---|---|
| S2-01 | **P0** | Bir ürün sahibi olarak 5 tek seferlik (non-consumable) ürünü Google Play Console'da birebir ürün kimlikleriyle oluşturmak istiyorum. | 3 SP (1,5 g) | [ ] |
| S2-02 | **P0** | Aynı 5 ürünü App Store Connect'te oluşturmak istiyorum (Türkiye fiyat kademesi). | 3 SP (1,5 g) | [ ] |
| S2-03 | **P0** | Bir geliştirici olarak RevenueCat'te projeyi, entitlement ve offering eşlemelerini kurup gerçek genel SDK anahtarlarını `iap.ts`'e koymak istiyorum. **Not:** anahtarları sizin sağlamanız gerekir; ben giremem. | 5 SP (2,5 g) | [ ] |
| S2-04 | **P0** | Bir kullanıcı olarak satın alma başarılı olunca ilgili ek paket/+18/VIP **anında** açılmalı; uygulamayı kapatıp açınca da açık kalmalı. | 5 SP (2,5 g) | [ ] |
| S2-05 | **P0** | Bir kullanıcı olarak "Satın Alımları Geri Yükle" ile cihaz değişince haklarımı geri alabilmeliyim. | 2 SP (1 g) | [ ] |
| S2-06 | **P0** | Bir iş sahibi olarak **üretim derlemesinde Mock modu hiçbir koşulda ücretsiz açma yapmasın** istiyorum (yerel modül yoksa veya anahtar eksikse satın alma reddedilir, hata gösterilir). | 3 SP (1,5 g) | [~] Kod bitti (`iap.ts`: `!__DEV__` iken mock satın alma/geri yükleme reddedilir), typecheck geçti. Üretim AAB'sinde cihaz testi bekliyor. |
| S2-07 | **P1** | Bir kullanıcı olarak ödeme iptali, ağ hatası, bekleyen (pending) ödeme ve çift tıklamada anlaşılır Türkçe mesaj görmeliyim. | 3 SP (1,5 g) | [ ] |
| S2-08 | **P0** | Bir ürün sahibi olarak imzalı AAB'yi Play Console **Dahili test** → **Kapalı test** kanalına yükleyip test kullanıcılarını eklemek istiyorum. | 3 SP (1,5 g) | [ ] |
| S2-09 | **P1** | Bir analist olarak ≥12 (güncel eşiği Play Console'dan doğrula) test kullanıcısı bulup davet listesi ve günlük katılım takibi tutmak istiyorum. | 2 SP (1 g + organizasyon) | [ ] |

## Kabul Kriterleri (DoD)
- [ ] Android'de sandbox/lisans test hesabıyla 5 ürünün **her biri** satın alınır; doğru entitlement açılır (`unlockedExpansions.*`, `unlockedAdultDeck`, `isVipAllAccess`).
- [ ] VIP satın alımı 3 ek paketi + Yetişkin +18'i birlikte açar.
- [ ] Geri yükleme: uygulama verisi silinip yeniden kurulunca haklar geri gelir.
- [ ] Mock **yalnızca** geliştirme/Expo Go'da aktif; üretim AAB'sinde `REPLACE_WITH_YOUR` kontrolü derlemeyi durdurur veya satın almayı reddeder.
- [ ] Fiyatlar arayüzde mağazadan gelen yerelleştirilmiş fiyatla görünür; yedek fiyat sadece mağaza erişilemezse kullanılır.
- [ ] Satın alma sırasında ağ kesilince uygulama çökmez, hak yanlışlıkla açılmaz.
- [ ] Kapalı test kanalı **yayında**; test kullanıcıları katıldı; **gün 1 kaydı** tutuldu.

## Mağaza Onay Riskleri
| Risk | Olasılık | Etki | Önlem |
|---|---|---|---|
| **Google Play 14 gün kapalı test kuralı:** kişisel hesapta kapalı testte kesintisiz 14 gün ve asgari sayıda katılımcı şartı; sağlanmazsa **Üretim erişimi başvurusu yapılamaz** | Yüksek | **Kritik** | Test kullanıcılarını erkenden ayarla; katılımcı çıkışlarını izle; sayı eşiğin altına düşerse sayaç sıfırlanabilir → yedek katılımcı havuzu tut. Güncel şartları Play Console'dan doğrula. |
| Ürün kimlikleri mağaza ile kodda birebir uyuşmazsa ürünler yüklenmez | Orta | Yüksek | 5 kimliği tek yerden (`iap.ts`) doğrula; sandbox'ta her ürünü çağır. |
| **Mock'un üretimde sızması** → bedava +18/VIP, gelir kaybı ve mağaza politika ihlali | Orta | Yüksek | S2-06 ile derleme kontrolü + test. |
| Apple IAP incelemesi: **Restore Purchases** düğmesi zorunlu; her ürünün inceleme ekran görüntüsü ve açıklaması gerekir | Orta | Yüksek | Ayarlar'daki geri yükleme akışı mevcut; App Store Connect'te 5 ürün için ekran görüntüsü hazırla. |
| Google Play faturalandırma kütüphanesi sürüm şartı | Düşük | Orta | `react-native-purchases` güncel sürümünü doğrula. |

---

# SPRINT 3 — Kalite, İçerik ve Uyumluluk (Kapalı Test Çalışıyor)

**Süre:** Hafta 5–6 · **Toplam efor:** ~22 SP (~12 g)

## Sprint Hedefi
Kapalı test **kesintisiz sürerken** uygulamayı yayına hazır kaliteye getirmek: 120 sorunun içerik/politika denetimi, +18 yaş kapısı ve KVKK metinlerinin mağaza gereksinimlerine uyarlanması, cihaz matrisi QA'sı ve ilk test geri bildirimlerinin işlenmesi.

> ⚠️ **Dikkat:** Kapalı test sırasında yeni sürüm yüklemek mümkündür ama 14 günlük sayacı bozmamak için test kanalı **kesilmemeli**; yalnızca yeni build ile güncelleme yapın.

## User Story'ler

| ID | Öncelik | User Story | Efor | Durum |
|---|---|---|---|---|
| S3-01 | **P0** | Bir analist olarak 120 sorunun tamamını içerik politikasına göre denetlemek istiyorum: nefret söylemi, şiddet, açık cinsel içerik, küçükleri ilgilendiren ifade yok; yazım/dil bilgisi (`ğ ü ş ı İ ö ç`). | 5 SP (3 g) | [~] Denetim yapıldı: bkz. `QUESTION_AUDIT.md`. Düzeltmeler uygulanmadı, onay bekliyor. |
| S3-02 | **P0** | Bir ürün sahibi olarak **Yetişkin (+18) deste** sorularının "cesur ama açık cinsel olmayan" çizgide kaldığını doğrulamak istiyorum (mağaza yaş derecelendirmesi bununla belirlenir). | 3 SP (1,5 g) | [ ] |
| S3-03 | **P0** | Bir kullanıcı olarak +18 kapısında yaş beyanı onayını yalnızca ilk girişte değil, uygulama yeniden açıldığında da tutarlı görmeliyim (kalıcılık kararı verilir ve uygulanır). | 2 SP (1 g) | [ ] |
| S3-04 | **P0** | Bir hukuk/uyum sorumlusu olarak KVKK & Gizlilik Politikası'nın **gerçek ve doğru** olmasını (reklamsız, yalnızca cihaz içi veri, RevenueCat/mağaza ödeme verisi bilgisi) ve **herkese açık bir URL'de** yayınlanmasını istiyorum. | 3 SP (1,5 g) | [ ] |
| S3-05 | **P0** | Bir QA olarak 10 ekranın tamamını cihaz matrisinde (küçük/büyük telefon, tablet, Android 10–15) yatay modda test etmek istiyorum: taşma, kesilme, notch, geri tuşu. | 5 SP (3 g) | [ ] |
| S3-06 | **P1** | Bir QA olarak çevrimdışı, uygulama arka plana atma, ekran döndürme kilidi ve ses/titreşim ayarlarının kalıcılığını doğrulamak istiyorum. | 2 SP (1 g) | [ ] |
| S3-07 | **P1** | Bir kullanıcı olarak "Hakkında", "Nasıl Oynanır", "Teşekkürler" (tüm sorular bitti) ekranlarında tutarlı ve hatasız akış görmeliyim; soru tekrarı olmamalı, **İlerlemeyi Sıfırla** çalışmalı. | 2 SP (1 g) | [ ] |
| S3-08 | **P2** | Bir tasarımcı olarak font kararına (K3) göre `Press Start 2P` geçişini yapmak veya mevcut `Silkscreen`'i resmî karar olarak sabitlemek istiyorum. | 3 SP (1,5 g) | [ ] |
| S3-09 | **P2** | Erişilebilirlik: dokunma hedefleri ≥48 dp, kontrast (özellikle `mutedText` üstünde), ekran okuyucu etiketleri. | 2 SP (1 g) | [ ] |

## Kabul Kriterleri (DoD)
- [ ] 120 sorunun denetim tablosu (ID, kategori, durum: Onay/Düzelt/Çıkar) tamamlandı; "Çıkar" olanlar yerine yenisi eklendi (kategori başına 15 ücretsiz + 15 ek dengesi korunur; +18 = 30).
- [ ] +18 içerik, hedeflenen yaş derecelendirmesiyle uyumlu; açık cinsel içerik yok.
- [ ] Gizlilik politikası URL'si canlı, uygulama içi metinle çelişmiyor.
- [ ] Test matrisinde **P0/P1 hata = 0**; açık hatalar kayıt altında.
- [ ] 4 çözülmüş teknik tuzak için regresyon testi geçti (özellikle `CategoryScreen` kart yüksekliği).
- [ ] Kapalı test gün 14'e kadar **kesintisiz** devam ediyor; test kullanıcılarından en az bir geri bildirim turu işlendi.

## Mağaza Onay Riskleri
| Risk | Olasılık | Etki | Önlem |
|---|---|---|---|
| **+18 içerik:** Google Play "Cinsel İçerik" politikası ve Apple 1.1 (rahatsız edici içerik) incelemesi; yanlış yaş derecelendirmesi → ret/askı | Orta | Yüksek | Sorular açık cinsel olmasın; IARC/Apple yaş anketini doğru doldur; +18 destesinin mağazada yetişkin derecelendirmesiyle uyumlu olduğunu belgele. |
| Yaş kapısı yalnızca **kendi beyanı**; bazı incelemeciler daha güçlü doğrulama bekleyebilir | Düşük–Orta | Orta | Beyanın kullanıcı onayı olarak kaydedildiğini ve +18 içeriğin ödeme arkasında olduğunu notlarda belirt. |
| Gizlilik politikası ile Data Safety / Privacy Label arasında çelişki | Orta | Yüksek | Tek kaynaktan (K1 kararı) üret. |
| Kapalı test katılımcısı düşerse sayaç riski | Orta | Kritik | Günlük katılım takibi (S2-09). |

---

# SPRINT 4 — Mağaza Hazırlığı ve iOS (TestFlight)

**Süre:** Hafta 7–8 · **Toplam efor:** ~20 SP (~11 g)

## Sprint Hedefi
Her iki mağaza için **listeleme, formlar ve derlemeleri** tamamlamak; Google Play kapalı test 14 günü tamamlanınca **Üretim erişimi başvurusunu** yapmak; iOS için TestFlight build'i dağıtmak.

## User Story'ler

| ID | Öncelik | User Story | Efor | Durum |
|---|---|---|---|---|
| S4-01 | **P0** | Bir pazarlamacı olarak Türkçe mağaza metni (kısa/uzun açıklama, anahtar kelimeler) yazmak istiyorum; "reklamsız, çevrimdışı, tek seferlik satın alma" öne çıkar. | 3 SP (1,5 g) | [ ] |
| S4-02 | **P0** | Bir tasarımcı olarak **yatay** ekran görüntüleri (Play: telefon + 7"/10" tablet isteğe bağlı; App Store: gerekli cihaz boyutları), 512×512 ikon ve 1024×500 öne çıkan grafik hazırlamak istiyorum. | 5 SP (3 g) | [ ] |
| S4-03 | **P0** | Bir ürün sahibi olarak Play **Veri Güvenliği** formu, **IARC içerik derecelendirmesi**, hedef kitle ve **reklam içermiyor** beyanını doldurmak istiyorum. | 3 SP (1,5 g) | [ ] |
| S4-04 | **P0** | Bir ürün sahibi olarak App Store **Gizlilik Etiketleri**, yaş derecelendirme anketi ve inceleme notlarını (+18 ve IAP açıklaması) doldurmak istiyorum. | 3 SP (1,5 g) | [ ] |
| S4-05 | **P0** | Bir geliştirici olarak iOS production/TestFlight build'ini `eas build --platform ios` ile alıp TestFlight'a göndermek istiyorum. | 3 SP (1,5 g) | [ ] |
| S4-06 | **P0** | Bir ürün sahibi olarak kapalı test gün 14'ü tamamlanınca Play Console'da **Üretim erişimi başvurusu** yapmak ve test geri bildirim özetini eklemek istiyorum. | 2 SP (1 g) | [ ] |
| S4-07 | **P1** | Bir kullanıcı olarak kapalı/TestFlight geri bildirimlerinden çıkan P1 hatalarının düzeltilmiş olmasını istiyorum. | 3 SP (1,5 g) | [ ] |
| S4-08 | **P2** | Bir ürün sahibi olarak yükleme sonrası takip için çökme raporlama (ör. Play Vitals / Sentry-benzeri, **reklam/izleme eklemeden** ve gizlilik politikasıyla uyumlu) kararını vermek istiyorum. | 1 SP (0,5 g) | [ ] |

## Kabul Kriterleri (DoD)
- [ ] Play listeleme eksiksiz (başlık, açıklamalar, grafikler, ekran görüntüleri, gizlilik URL'si, iletişim e-postası).
- [ ] Data Safety, içerik derecelendirmesi, hedef kitle formları **onaylı/gönderilmiş**; "reklam yok" doğru işaretli.
- [ ] iOS build TestFlight'ta; en az 3 harici test kullanıcısı akışı (oyun, +18, satın alma, geri yükleme) uçtan uca denedi.
- [ ] Kapalı test **14 gün tamamlandı**; üretim erişimi başvurusu gönderildi (Google inceleme süresi beklenir).
- [ ] Üretim AAB/IPA'da Mock modu yok, gerçek RevenueCat anahtarları var, sürüm kodları doğru.

## Mağaza Onay Riskleri
| Risk | Olasılık | Etki | Önlem |
|---|---|---|---|
| Google **üretim erişimi başvurusunun reddi** (yetersiz test etkileşimi/geri bildirim) | Orta | Kritik | Gerçek geri bildirimi ve yapılan iyileştirmeleri başvuruda anlat; reddedilirse eksikleri giderip yeniden başvur (ek bekleme). |
| Apple 2.1 (uygulama tamlığı) / 3.1.1 (IAP) / 5.1.1 (gizlilik) ret | Orta | Yüksek | İnceleme notuna test akışı ve +18 açıklaması ekle; Restore ve fiyat gösterimi doğru. |
| Yaş derecelendirmesinin yanlış seçilmesi (+18 içerik) | Orta | Yüksek | S3-02 denetimine bağla; iki mağazada tutarlı yaş seç. |
| Ekran görüntüleri/metin gerçek uygulamayı yansıtmıyor (yanıltıcı içerik) | Düşük | Orta | Görüntüleri gerçek build'den al. |

---

# SPRINT 5 — Go-Live (Yayın)

**Süre:** Hafta 9–10 · **Toplam efor:** ~12 SP (~7 g)

## Sprint Hedefi
Her iki mağazada **v1.0'ı kademeli olarak yayınlamak**, ilk günlerde çökme, satın alma ve yorum takibini yapmak ve hızlı düzeltme (hotfix) yolunu hazır tutmak.

## User Story'ler

| ID | Öncelik | User Story | Efor | Durum |
|---|---|---|---|---|
| S5-01 | **P0** | Bir ürün sahibi olarak Google Play'de Üretim sürümünü **kademeli** (ör. %20 → %50 → %100) yayınlamak istiyorum. | 2 SP (1 g) | [ ] |
| S5-02 | **P0** | Bir ürün sahibi olarak App Store'a incelemeye göndermek ve onay sonrası manuel/otomatik yayınlamak istiyorum. | 2 SP (1 g) | [ ] |
| S5-03 | **P0** | Bir analist olarak yayın gününde **gerçek para** ile her IAP'in tek bir kez uçtan uca çalıştığını (kendi hesabımla, iade edilebilir) doğrulamak istiyorum. | 2 SP (1 g) | [ ] |
| S5-04 | **P0** | Bir geliştirici olarak ilk 72 saat çökme oranı, ANR, satın alma hata oranı ve yorumları izleyip eşik aşılırsa yayını durdurmak istiyorum. | 3 SP (1,5 g) | [ ] |
| S5-05 | **P1** | Bir geliştirici olarak hızlı düzeltme (hotfix) için `eas build` + mağaza yükleme sürecini ve sürüm artırma kuralını hazır tutmak istiyorum. | 2 SP (1 g) | [ ] |
| S5-06 | **P1** | Bir ürün sahibi olarak destek e-postası gelen kutusu ve yorum yanıt şablonları (Türkçe) hazırlamak istiyorum. | 1 SP (0,5 g) | [ ] |

## Kabul Kriterleri (DoD)
- [ ] Play'de v1.0 **Üretim**'de yayında; App Store'da **Satışta**.
- [ ] Yayın günü gerçek satın alma + geri yükleme doğrulandı (her iki platform).
- [ ] İlk 72 saatte çökme-free oranı hedefin üzerinde; P0 hata **0**.
- [ ] Destek kanalı çalışıyor; ilk yorumlar yanıtlandı.
- [ ] Hotfix süreci ve sürüm numaraları dokümante edildi; Sprint 6 (v1.1) backlog'u açıldı.

## Mağaza Onay Riskleri
| Risk | Olasılık | Etki | Önlem |
|---|---|---|---|
| Yayın sonrası politika ihlali bildirimi (+18 içerik şikâyeti) | Düşük–Orta | Yüksek | İçerik denetim kaydını sakla; hızlı yanıt planı. |
| IAP'te üretim-sandbox farkı (fiyat/ülke/vergi) | Düşük | Orta | S5-03 gerçek ödeme testi. |
| İncelemede Apple'dan ek bilgi talebi → gecikme | Orta | Orta | 48 saat içinde yanıt verecek kişi belirle. |

---

## Özet Efor Tablosu

| Sprint | Odak | Efor (SP) | Efor (adam-gün) | Kritik bağımlılık |
|---|---|---|---|---|
| 1 | Temel, hesaplar, kararlar | ~16 | ~9 | Hesap doğrulamaları, K1–K4 |
| 2 | Gerçek IAP + kapalı test başlangıcı | ~24 | ~13 | RevenueCat anahtarları, mağaza ürünleri |
| 3 | Kalite, içerik, uyumluluk | ~22 | ~12 | Kapalı test kesintisiz sürmeli |
| 4 | Mağaza hazırlığı, iOS | ~20 | ~11 | Kapalı test 14 gün tamam |
| 5 | Go-Live | ~12 | ~7 | Google üretim erişimi onayı |
| **Toplam** | | **~94 SP** | **~52 g** | Takvim: ~10 hafta (bekleme süreleri dahil) |

## Önemli Notlar ve Varsayımlar
- Efor değerleri **tahmindir**; tek geliştirici ve zamanın tamamının projeye ayrıldığı varsayılmıştır. Mağaza inceleme süreleri (Google üretim erişimi, Apple inceleme) takvime **bekleme** olarak eklenir ve kontrol dışıdır.
- Google Play kapalı test kuralının **güncel** şartları (katılımcı sayısı, süre, hesap türü muafiyeti) zamanla değişebilir; Sprint 1'de Play Console'daki resmî açıklamayla doğrulanmalıdır. Bu belgedeki sayılar bilgilendirme amaçlıdır.
- RevenueCat anahtarları, mağaza hesap girişleri ve ödeme/hesap açma adımları **sizin tarafınızdan** yapılmalıdır.
- Hukuki konular (KVKK metninin yeterliliği, yaş derecelendirmesi) için bir uzmandan onay alınması önerilir; bu belge hukuki danışmanlık değildir.
