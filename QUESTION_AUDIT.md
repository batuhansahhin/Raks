# RAKS GAMES — Soru İçerik Denetimi (S3-01 / S3-02)

Kapsam: `src/data/questions.ts` içindeki 120 soru. **Hiçbir soru değiştirilmedi**; bu belge yalnızca bulguları listeler. Denetim bir analist okumasıdır; hukuki veya resmî bir derecelendirme değildir.

> **Uygulanan düzeltmeler:** F1 (`GameScreen.tsx`: "EK PAKET" etiketi +18'de gizlendi), `am_12`, `am_14`, `am_20`, `cg_01`, `cg_12`, `cg_20`, `ib_14`. **Uygulanmayanlar:** anlatıcı dili (`cg_11`, `cg_17`, `cg_28`, `cg_30`) ve benzer soru çiftleri (karar sizde).

## 1. Yapısal doğrulama (otomatik sayım)
| Kontrol | Sonuç |
|---|---|
| Toplam soru | **120** (kategori başına 30) |
| Tier dağılımı | Her kategoride 15 `free` + 15 `expansion` (Yetişkin +18 dahil) |
| Yinelenen ID | Yok |
| Ortalama uzunluk | 119 karakter; en uzunlar: `am_10` (181), `am_16` (159), `am_08` (158), `am_25` (157), `am_28` (156) |

## 2. Uygulamayı etkileyen bulgu (içerik değil, davranış)
| # | Önem | Bulgu |
|---|---|---|
| F1 | **P1** | `GameScreen.tsx` (satır ~239) `tier === 'expansion'` ise "EK PAKET" etiketi gösterir. +18 destesinde `yt_16`–`yt_30` `expansion` olarak işaretli, ama bu deste tek satın almayla 30 soruyu birden açar. Sonuç: kullanıcı satın aldığı destede son 15 soruda "EK PAKET" etiketini görür, ayrı bir paket sandığı için kafa karışıklığı yaşayabilir. Çözüm seçenekleri: +18 için etiketi gizlemek veya `yt_16`–`yt_30`'u `free` yapmak (`getQuestionsForCategory` zaten +18'de tier'a bakmıyor). |

## 3. İçerik politikası ve yaş derecelendirmesi (S3-02)
- **Genel sonuç:** Hiçbir soruda açık cinsel anlatım, şiddet betimlemesi, nefret söylemi, reşit olmayanla cinsel bağlantı veya yasa dışı faaliyete özendirme **görmedim**. Sorular tartışma ve dilemma formatında.
- **+18 destesi (`yt_01`–`yt_30`):** Konular aldatma, fantezi, çekim, açık ilişki ve tutku. Dil imalı ve konuşma odaklı; açık cinsel tarif yok. Mağaza derecelendirme anketlerinde "cinsel temalar (metin, imalı)" olarak dürüstçe beyan edilmesi önerilir. Sonuç yaş sınıfı mağazaya göre değişir, kesin sonucu anket belirler.
- **Biraz daha hassas olanlar (silinmesi gerekmez, derecelendirme anketinde akılda tutulmalı):** `yt_02` (yatak odası uyumu), `yt_10` ("sınırlarını zorlayan fantezi"), `yt_22` ("yatakta"), `yt_25` (özel fotoğraf/mesaj saklama), `yt_03` / `yt_21` (fantezi).
- **Ölüm/çocuk içeren kurmaca dilemmalar (`am_04`, `am_08`):** Klasik "tramvay problemi" biçiminde; politika ihlali sayılmaz. Çocuğun yer aldığı `am_08` en hassas olanı, istenirse yumuşatılabilir.
- **Siyaset/din (`ib_10`):** Politika sorunu yok ama masada gerilim yaratabilir.

## 4. Dil ve yazım düzeltme önerileri
| ID | Önem | Sorun | Öneri |
|---|---|---|---|
| `am_12` | **P1** | "sana borç verdiğin parayla borcunu ödemek yerine" anlam olarak yanlış; borç alan kişi bahsediliyor | "Arkadaşına borç verdin; parayı geri ödemek yerine lüks tatile çıktı ve story attı; herkesin içinde yüzüne vurur musun?" |
| `am_14` | P2 | "içinde" iki kez geçiyor | "…2 milyon TL nakit ve sahibinin kimliği var…" |
| `am_20` | P2 | "yoksa" yanlış bağlaç | "…sahte şahitlik yapmazsa 5 yıl hapis yatacağını söylese kabul eder misin?" |
| `cg_12` | P2 | "Partnerin çok büyük bir miras kaldı" ek eksik | "Partnerine çok büyük bir miras kaldı…" |
| `cg_20` | P2 | "sana anlatmadığı kadar sık" doğal değil | "…meslektaşıyla sana söylemeden sık sık kahve içtiğini…" |
| `cg_01` | **P1** | "kısır" damgalayıcı bulunabilir | "…eşinin çocuk sahibi olamayacağını ve bunu senden sakladığını…" |
| `ib_14` | P2 | "karşı cinsle" cinsiyet varsayımı | "…başkalarıyla yakın arkadaşlık sınırın…" |
| `cg_11`, `cg_17`, `cg_28`, `cg_30` | P2 | "ben/benden/ilişkimiz" diliyle konuşuyor; diğer sorular "sen/partnerin" diline göre yazılmış | Tek bir anlatıcı diline getirilmeli |

## 5. Birbirine çok benzeyen sorular (çeşitlilik)
- `am_17` ≈ `am_27` (arkadaşa acı gerçeği söylemek)
- `ib_05` ≈ `ib_27` (maddi denge/ilişki)
- `ib_23` ≈ `cg_09` (telefon/bildirim gizli bakma)
- `ib_29` ≈ `cg_19` (şeffaflık, şifre/ortak hesap)
- `yt_01` ≈ `yt_11` ≈ `yt_28` (aldatma/zihinsel aldatma)
- `yt_07` ≈ `yt_26` (tutku/bağlılık)

## 6. Ekran taşması riski (S3-05 test listesine)
Kart `fontSize: 22`, `maxWidth: 620`, `minHeight: 152`. En uzun sorular küçük ekranlarda taşabilir; cihaz testinde şunlar özellikle denenmeli: `am_10`, `am_16`, `am_08`, `am_25`, `am_28`, `am_23`.

## 7. Kayıt tablosu (özet)
| Kategori | Sayı | Durum |
|---|---|---|
| Arkadaş Meclisi | 30 | Onay; `am_12` düzelt, `am_14`/`am_20` küçük düzeltme |
| İlk Buluşma | 30 | Onay; `ib_14` küçük düzeltme |
| Çiftler Gecesi | 30 | Onay; `cg_01` düzelt, `cg_12`/`cg_20` küçük düzeltme, anlatıcı dili tutarsız |
| Yetişkin +18 | 30 | Onay (açık içerik yok); F1 davranış sorunu |
| **"Çıkar" önerilen** | **0** | — |
