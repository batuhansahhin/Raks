import { CategoryId, CategoryMeta, Question } from '../types/game';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'arkadas_meclisi',
    title: 'Arkadaş Meclisi',
    uppercaseTitle: 'ARKADAŞ MECLİSİ',
    subtitle: 'Ahlaki ikilemler, sadakat testleri ve masa başı itiraflar.',
    isPremiumDeck: false,
    accentColor: '#2CE8F5',
    borderColor: '#FFFFFF',
    badgeText: 'ÜCRETSİZ',
    expansionProductId: 'raks_expansion_arkadas',
    defaultPriceLabel: '49,99 TL',
  },
  {
    id: 'ilk_bulusma',
    title: 'İlk Buluşma',
    uppercaseTitle: 'İLK BULUŞMA',
    subtitle: 'Kırmızı bayraklar, sınırlar ve buzları kıran sert sorular.',
    isPremiumDeck: false,
    accentColor: '#F7941D',
    borderColor: '#FFFFFF',
    badgeText: 'ÜCRETSİZ',
    expansionProductId: 'raks_expansion_ilk_bulusma',
    defaultPriceLabel: '49,99 TL',
  },
  {
    id: 'ciftler_gecesi',
    title: 'Çiftler Gecesi',
    uppercaseTitle: 'ÇİFTLER GECESİ',
    subtitle: 'İlişki krizleri, evlilik sınırları ve derin sadakat ikilemleri.',
    isPremiumDeck: false,
    accentColor: '#FF0055',
    borderColor: '#FFFFFF',
    badgeText: 'ÜCRETSİZ',
    expansionProductId: 'raks_expansion_ciftler',
    defaultPriceLabel: '49,99 TL',
  },
  {
    id: 'yetiskin_18',
    title: 'Yetişkin Soruları (+18)',
    uppercaseTitle: 'YETİŞKİN SORULARI (+18)',
    subtitle: 'Cesur, filtresiz ve sınırları zorlayan gece yarısı ikilemleri.',
    isPremiumDeck: true,
    accentColor: '#FF0055',
    borderColor: '#FFD700',
    badgeText: '69,99 TL',
    productId: 'raks_pack_yetiskin_18',
    expansionProductId: 'raks_pack_yetiskin_18',
    defaultPriceLabel: '69,99 TL',
  },
];

/**
 * 120 adet yüksek tansiyonlu ahlaki ikilem, sadakat testi ve tartışma sorusu
 * Her kategori: 15 'free' + 15 'expansion' = 30 soru
 */
export const QUESTIONS: Question[] = [
  // =========================================================================
  // 1. ARKADAŞ MECLİSİ (15 Free + 15 Expansion = 30 Soru)
  // =========================================================================
  {
    id: 'am_01',
    categoryId: 'arkadas_meclisi',
    tier: 'free',
    text: 'Ortak arkadaşlarınla milli piyango aldınız ve büyük ikramiyenin çıktığını ilk sen öğrendin, bilet de sende; paylaşır mısın?',
  },
  {
    id: 'am_02',
    categoryId: 'arkadas_meclisi',
    tier: 'free',
    text: 'En yakın arkadaşın sevgilisini aldatıyor ve sevgilisi de senin çok yakın arkadaşın; söyler misin yoksa susar mısın?',
  },
  {
    id: 'am_03',
    categoryId: 'arkadas_meclisi',
    tier: 'free',
    text: 'Cezaevinde yangın çıktı ve içeride ağır suçlular var; tek tuşla kapıları açıp kurtarabilirsin, kurtarır mısın?',
  },
  {
    id: 'am_04',
    categoryId: 'arkadas_meclisi',
    tier: 'free',
    text: 'Bir düğmeye bastığında dünyada hiç tanımadığın bir insan ölecek ama hesabına vergisiz 50 milyon TL yatacak; basar mısın?',
  },
  {
    id: 'am_05',
    categoryId: 'arkadas_meclisi',
    tier: 'free',
    text: 'En yakın arkadaşının işlediği ciddi bir suça şahit oldun ve suçu masum bir başkasının üzerine yıktılar; polise gider misin?',
  },
  {
    id: 'am_06',
    categoryId: 'arkadas_meclisi',
    tier: 'free',
    text: 'Kardeşinle aynı kişiye aşık olduğunuzu fark ettin ve o kişi de seni seçti; kardeşini kaybetmeyi göze alır mısın?',
  },
  {
    id: 'am_07',
    categoryId: 'arkadas_meclisi',
    tier: 'free',
    text: 'Bu masadaki herkesten birinin telefonunu 10 dakika boyunca sınırsızca karıştırma hakkın olsa kimi seçerdin ve neyi merak ederdin?',
  },
  {
    id: 'am_08',
    categoryId: 'arkadas_meclisi',
    tier: 'free',
    text: 'Batan bir teknede sadece iki can yeleği var: biri senin, diğerini ya 75 yaşındaki annene ya da 6 yaşındaki tanımadığın bir çocuğa verebilirsin; kimi seçersin?',
  },
  {
    id: 'am_09',
    categoryId: 'arkadas_meclisi',
    tier: 'free',
    text: 'Çok sevdiğin bir arkadaşının eski sevgilisiyle yıllar sonra aranızda gerçek bir çekim doğdu; arkadaşlığını bitirmek pahasına görüşür müsün?',
  },
  {
    id: 'am_10',
    categoryId: 'arkadas_meclisi',
    tier: 'free',
    text: 'İş yerinde terfi için sadece iki aday var: sen ve maddi olarak çok zor durumda olan en yakın arkadaşın. Onun küçük bir hatasını yönetime bildirsen terfi kesin senin; bildirir misin?',
  },
  {
    id: 'am_11',
    categoryId: 'arkadas_meclisi',
    tier: 'free',
    text: 'Ölümden sonraki hayatın kesin olarak var olmadığını kanıtlayan bir belge buldun; insanlığa açıklar mısın yoksa sonsuza dek yakar mısın?',
  },
  {
    id: 'am_12',
    categoryId: 'arkadas_meclisi',
    tier: 'free',
    text: 'Bir arkadaşına borç verdin; parayı geri ödemek yerine lüks tatile çıktı ve story attı. Herkesin içinde yüzüne vurur musun?',
  },
  {
    id: 'am_13',
    categoryId: 'arkadas_meclisi',
    tier: 'free',
    text: '10 yıl hapis yatmak ama çıktığında dünyanın en zengin insanı olmak mı, yoksa bugünkü sıradan hayatına devam etmek mi?',
  },
  {
    id: 'am_14',
    categoryId: 'arkadas_meclisi',
    tier: 'free',
    text: 'Sokakta sahipsiz bir çanta içinde 2 milyon TL nakit ve sahibinin kimliği var; polise mi teslim edersin yoksa alıp gider misin?',
  },
  {
    id: 'am_15',
    categoryId: 'arkadas_meclisi',
    tier: 'free',
    text: 'Bu masada zor bir anda ilk satacak kişi ve sonuna kadar arkanda duracak kişi sence kimler?',
  },
  // Arkadaş Meclisi — Expansion (15)
  {
    id: 'am_16',
    categoryId: 'arkadas_meclisi',
    tier: 'expansion',
    text: 'Ölümcül bir hastalığın ilacını buldun ama ilacı sadece 10 kişi için üretebiliyorsun; kendi aileni mi kurtarırsın yoksa dünyayı kurtaracak 10 bilim insanını mı?',
  },
  {
    id: 'am_17',
    categoryId: 'arkadas_meclisi',
    tier: 'expansion',
    text: 'En yakın arkadaşının arkasından bütün grubun konuştuğu büyük bir gerçeği biliyorsun ama söylersen grup dağılacak; söyler misin?',
  },
  {
    id: 'am_18',
    categoryId: 'arkadas_meclisi',
    tier: 'expansion',
    text: 'Gece boş bir yolda kimsenin görmediği bir kazada bir araca çarptın ve büyük hasar verdin; numaranı bırakır mısın yoksa kaçar mısın?',
  },
  {
    id: 'am_19',
    categoryId: 'arkadas_meclisi',
    tier: 'expansion',
    text: 'Doğumda hastanede karıştırıldığını 25 yaşında öğrendin; seni büyüten ailenle mi devam edersin yoksa çok zengin biyolojik ailene mi gidersin?',
  },
  {
    id: 'am_20',
    categoryId: 'arkadas_meclisi',
    tier: 'expansion',
    text: 'Çok güvendiğin bir arkadaşın senden sahte şahitlik yapmazsa 5 yıl hapis yatacağını söylese kabul eder misin?',
  },
  {
    id: 'am_21',
    categoryId: 'arkadas_meclisi',
    tier: 'expansion',
    text: 'Sana 20 yıl daha uzun ve sağlıklı bir ömür verilecek ama bunun karşılığında şu an en sevdiğin 3 anını tamamen unutacaksın; kabul eder misin?',
  },
  {
    id: 'am_22',
    categoryId: 'arkadas_meclisi',
    tier: 'expansion',
    text: 'Bir arkadaşının evinde yanlışlıkla çok pahalı ve manevi değeri yüksek bir eşyayı kırdın, kimse görmedi; itiraf eder misin?',
  },
  {
    id: 'am_23',
    categoryId: 'arkadas_meclisi',
    tier: 'expansion',
    text: 'Hayatının geri kalanında herkesin sana koşulsuz hayranlık duyması ama kimsenin seni gerçekten sevmemesi mi, yoksa sadece 2 kişinin seni delice sevmesi mi?',
  },
  {
    id: 'am_24',
    categoryId: 'arkadas_meclisi',
    tier: 'expansion',
    text: 'Bir şirketin insan sağlığına zararlı ürün sattığını öğrendin ama bunu ifşa edersen kendi ailenin tüm geçim kaynağı yok olacak; susar mısın?',
  },
  {
    id: 'am_25',
    categoryId: 'arkadas_meclisi',
    tier: 'expansion',
    text: 'Zaman makinesiyle geçmişe dönüp sadece tek bir büyük hatanı düzeltebilsen ama bunun sonucunda şu anki en yakın arkadaşınla hiç tanışmamış olsan yapar mıydın?',
  },
  {
    id: 'am_26',
    categoryId: 'arkadas_meclisi',
    tier: 'expansion',
    text: 'Öleceğin tam tarihi ve saati öğrenme şansın olsa bakar mıydın, yoksa bilmemeyi mi seçerdin?',
  },
  {
    id: 'am_27',
    categoryId: 'arkadas_meclisi',
    tier: 'expansion',
    text: 'En yakın arkadaşının evleneceği kişinin onu sadece parası için kullandığından %100 eminsin; düğünden bir gün önce söyler misin?',
  },
  {
    id: 'am_28',
    categoryId: 'arkadas_meclisi',
    tier: 'expansion',
    text: 'Milyarder bir yabancı, şu anki en yakın arkadaşınla ömür boyu bir daha tek kelime konuşmaman karşılığında sana 15 milyon TL teklif ediyor; kabul eder misin?',
  },
  {
    id: 'am_29',
    categoryId: 'arkadas_meclisi',
    tier: 'expansion',
    text: 'Sence insanlar gerçekten özünde iyi midir, yoksa sadece yakalanma korkusu yüzünden mi kurallara uyar?',
  },
  {
    id: 'am_30',
    categoryId: 'arkadas_meclisi',
    tier: 'expansion',
    text: 'Bugüne kadar kimseye itiraf etmediğin ama "aslında o olayda haksız olan bendim" dediğin en büyük pişmanlığın ne?',
  },

  // =========================================================================
  // 2. İLK BULUŞMA (15 Free + 15 Expansion = 30 Soru)
  // =========================================================================
  {
    id: 'ib_01',
    categoryId: 'ilk_bulusma',
    tier: 'free',
    text: 'İlk buluşmada karşı tarafın yaptığı hangi küçük hareket senin için anında ve geri dönüşsüz kırmızı bayraktır?',
  },
  {
    id: 'ib_02',
    categoryId: 'ilk_bulusma',
    tier: 'free',
    text: 'Hesap geldiğinde karşındaki kişi cüzdanına bile uzanmazsa ikinci buluşmaya çıkar mısın?',
  },
  {
    id: 'ib_03',
    categoryId: 'ilk_bulusma',
    tier: 'free',
    text: 'Karşındaki insanın eski sevgilisiyle hâlâ "çok yakın arkadaş" olarak her hafta kahve içmesini normal karşılar mısın?',
  },
  {
    id: 'ib_04',
    categoryId: 'ilk_bulusma',
    tier: 'free',
    text: 'Bir insanı tanımadan önce sosyal medya hesabına bakıp yargılar mısın; hiç sosyal medyası olmaması seni çeker mi yoksa şüphelendirir mi?',
  },
  {
    id: 'ib_05',
    categoryId: 'ilk_bulusma',
    tier: 'free',
    text: 'Sence bir ilişkide maddi denklik şart mıdır, yoksa "aşk her şeyi çözer" demek sadece romantik bir masal mı?',
  },
  {
    id: 'ib_06',
    categoryId: 'ilk_bulusma',
    tier: 'free',
    text: 'İlk buluşmada her şey mükemmel geçti ama karşı taraf ertesi gün öğlene kadar tek mesaj atmadı; sen mi yazarsın yoksa soğur musun?',
  },
  {
    id: 'ib_07',
    categoryId: 'ilk_bulusma',
    tier: 'free',
    text: 'Sana göre en büyük karakter testi hangisidir: garsonla konuşma şekli mi, trafikteki öfkesi mi, yoksa ailesiyle ilişkisi mi?',
  },
  {
    id: 'ib_08',
    categoryId: 'ilk_bulusma',
    tier: 'free',
    text: 'Eski sevgilinle yaşadığın en büyük travmayı yeni tanıştığın birine ne zaman anlatırsın, yoksa hiç anlatmaz mısın?',
  },
  {
    id: 'ib_09',
    categoryId: 'ilk_bulusma',
    tier: 'free',
    text: 'Flört aşamasında karşı tarafın aynı anda başka insanlarla da görüşüyor olmasını "henüz sevgili değiliz" diyerek kabul eder misin?',
  },
  {
    id: 'ib_10',
    categoryId: 'ilk_bulusma',
    tier: 'free',
    text: 'Bir insanın senden tamamen farklı siyasi veya dini görüşlere sahip olması uzun vadede bir ilişkiyi bitirir mi?',
  },
  {
    id: 'ib_11',
    categoryId: 'ilk_bulusma',
    tier: 'free',
    text: 'Çok etkilendiğin biri ama arkadaş grubun ondan hiç hoşlanmadı; arkadaşlarını mı dinlersin yoksa kendi yoluna mı bakarsın?',
  },
  {
    id: 'ib_12',
    categoryId: 'ilk_bulusma',
    tier: 'free',
    text: 'İlk buluşmada fiziksel çekim %100 ama sohbet sıfır mı, yoksa sohbet efsane ama fiziksel çekim düşük mü daha kabul edilemez?',
  },
  {
    id: 'ib_13',
    categoryId: 'ilk_bulusma',
    tier: 'free',
    text: 'Kendi kendine itiraf ettiğin ama karşındaki kişiye ilk günden asla söylemeyeceğin en toksik özelliğin nedir?',
  },
  {
    id: 'ib_14',
    categoryId: 'ilk_bulusma',
    tier: 'free',
    text: 'Sevgilin olduktan sonra başkalarıyla yakın arkadaşlık sınırın tam olarak nerede başlar, nerede biter?',
  },
  {
    id: 'ib_15',
    categoryId: 'ilk_bulusma',
    tier: 'free',
    text: 'Hayatının geri kalanında tek bir şehirde yaşamak zorunda kalsan aşkın için kendi şehrini, işini ve aileni bırakıp taşınır mısın?',
  },
  // İlk Buluşma — Expansion (15)
  {
    id: 'ib_16',
    categoryId: 'ilk_bulusma',
    tier: 'expansion',
    text: 'Bir ilişkide en hızlı soğuma nedenin: aşırı kıskançlık mı, yoksa hiçbir şeyi umursamayan aşırı rahatlık mı?',
  },
  {
    id: 'ib_17',
    categoryId: 'ilk_bulusma',
    tier: 'expansion',
    text: 'Karşındaki kişinin geçmişte birini aldattığını öğrenirsen "insan değişir" der misin, yoksa masadan kalkar mısın?',
  },
  {
    id: 'ib_18',
    categoryId: 'ilk_bulusma',
    tier: 'expansion',
    text: 'Sence bir ilişkide ilk adımı atmak, mesaj atmak veya buluşma planlamak kimin sorumluluğunda olmalı?',
  },
  {
    id: 'ib_19',
    categoryId: 'ilk_bulusma',
    tier: 'expansion',
    text: 'Çocuk sahibi olma konusunda tamamen zıt düşünen iki insan, birbirini çok sevse bile birlikte olmaya devam etmeli mi?',
  },
  {
    id: 'ib_20',
    categoryId: 'ilk_bulusma',
    tier: 'expansion',
    text: 'İlk buluşmada biri sana "hayatımda sadece kariyerim öncelikli, ilişki ikinci planda" dese dürüstlüğüne hayran mı olursun yoksa vazgeçer misin?',
  },
  {
    id: 'ib_21',
    categoryId: 'ilk_bulusma',
    tier: 'expansion',
    text: 'Birini gerçekten sevdiğini anlamak için sence ne kadar zaman geçmeli; ilk görüşte aşka inanır mısın?',
  },
  {
    id: 'ib_22',
    categoryId: 'ilk_bulusma',
    tier: 'expansion',
    text: 'Ailenle her pazar kahvaltı yapmak isteyen aşırı aileci bir partnerle mi, yoksa ailesiyle hiç görüşmeyen biriyle mi daha zor anlaşırsın?',
  },
  {
    id: 'ib_23',
    categoryId: 'ilk_bulusma',
    tier: 'expansion',
    text: 'Sevgilinin telefonuna gelen bildirimleri gizlice ekrandan okumak sence masum bir merak mı yoksa güven yıkımı mı?',
  },
  {
    id: 'ib_24',
    categoryId: 'ilk_bulusma',
    tier: 'expansion',
    text: 'Çok beğendiğin biri ama mizah anlayışı senden tamamen farklı; hiç gülemediğin biriyle sevgili olabilir misin?',
  },
  {
    id: 'ib_25',
    categoryId: 'ilk_bulusma',
    tier: 'expansion',
    text: 'Sence insanlar neden gerçekten sevdikleri kişilere değil de kendilerini belirsizlikte bırakan kişilere daha çok bağlanır?',
  },
  {
    id: 'ib_26',
    categoryId: 'ilk_bulusma',
    tier: 'expansion',
    text: 'Geçmiş ilişkilerinden çıkardığın ve "bir daha asla bu tavizi vermem" dediğin en sert kuralın nedir?',
  },
  {
    id: 'ib_27',
    categoryId: 'ilk_bulusma',
    tier: 'expansion',
    text: 'Karşındaki kişinin senden çok daha fazla kazanması veya çok daha az kazanması ilişkideki güç dengesini bozar mı?',
  },
  {
    id: 'ib_28',
    categoryId: 'ilk_bulusma',
    tier: 'expansion',
    text: 'Bir buluşmanın ortasında karşındaki kişinin eski sevgilisinden hâlâ nefretle bahsetmesi sence hâlâ onu unutamadığının kanıtı mıdır?',
  },
  {
    id: 'ib_29',
    categoryId: 'ilk_bulusma',
    tier: 'expansion',
    text: 'İlişkide tam şeffaflık adına her şifreyi paylaşmak mı, yoksa herkesin dokunulmaz bir özel alanı olması mı daha sağlıklı?',
  },
  {
    id: 'ib_30',
    categoryId: 'ilk_bulusma',
    tier: 'expansion',
    text: 'Sence bir ilişkiyi bitiren en büyük şey büyük bir ihanet mi, yoksa zamanla biriken küçük ilgisizlikler mi?',
  },

  // =========================================================================
  // 3. ÇİFTLER GECESİ (15 Free + 15 Expansion = 30 Soru)
  // =========================================================================
  {
    id: 'cg_01',
    categoryId: 'ciftler_gecesi',
    tier: 'free',
    text: 'Evleneceğin gün eşinin çocuk sahibi olamayacağını ve bunu senden sakladığını öğrendin; yine de nikah masasına oturur musun?',
  },
  {
    id: 'cg_02',
    categoryId: 'ciftler_gecesi',
    tier: 'free',
    text: 'Partnerin büyük bir iş hatası yüzünden tüm ortak birikiminizi kaybetti ve sana 6 ay boyunca yalan söyledi; affeder misin?',
  },
  {
    id: 'cg_03',
    categoryId: 'ciftler_gecesi',
    tier: 'free',
    text: 'Eşinin/sevgilinin ailesiyle yaşadığın büyük bir kavga sonrası partnerin senin yerine kendi ailesinin tarafını tuttu; bu ilişki devam eder mi?',
  },
  {
    id: 'cg_04',
    categoryId: 'ciftler_gecesi',
    tier: 'free',
    text: 'Birbirinizi çok seviyorsunuz ama partnerine yurt dışından hayalindeki iş teklifi geldi, senin ise burada gitmen imkansız; uzak mesafe mi, ayrılık mı?',
  },
  {
    id: 'cg_05',
    categoryId: 'ciftler_gecesi',
    tier: 'free',
    text: 'Partnerin yıllar önce tek seferlik bir duygusal mesajlaşma yaşadığını bugün itiraf etse, aradan 5 yıl geçmiş olması bunu affedilebilir kılar mı?',
  },
  {
    id: 'cg_06',
    categoryId: 'ciftler_gecesi',
    tier: 'free',
    text: 'Sence bir evlilikte aşk bittiğinde çocuklar için aynı evde kalmaya devam etmek fedakarlık mıdır, yoksa çocuklara yapılan en büyük kötülük mü?',
  },
  {
    id: 'cg_07',
    categoryId: 'ciftler_gecesi',
    tier: 'free',
    text: 'Partnerin geçirdiği ağır bir kaza sonrası ömür boyu bakıma muhtaç kalsa, ilişkideki tutku bitse bile hayatının sonuna kadar yanında kalır mısın?',
  },
  {
    id: 'cg_08',
    categoryId: 'ciftler_gecesi',
    tier: 'free',
    text: 'Evlilik öncesi mal ayrılığı sözleşmesi (evlilik sözleşmesi) istemek sence mantıklı bir güvence mi, yoksa baştan güvensizlik ilanı mı?',
  },
  {
    id: 'cg_09',
    categoryId: 'ciftler_gecesi',
    tier: 'free',
    text: 'Partnerinin telefonunu eline aldığında şifresini değiştirdiğini fark ettin; direkt yüzleşir misin yoksa sessizce gözlemler misin?',
  },
  {
    id: 'cg_10',
    categoryId: 'ciftler_gecesi',
    tier: 'free',
    text: 'Sence bir ilişkide partnerinin en yakın arkadaşıyla senin hakkında özel kavgalarınızı paylaşması ihanet sayılır mı?',
  },
  {
    id: 'cg_11',
    categoryId: 'ciftler_gecesi',
    tier: 'free',
    text: 'İlişkimizde beni en çok kırdığını bildiğin ama hâlâ tamamen değiştiremediğin tek huyun sence hangisi?',
  },
  {
    id: 'cg_12',
    categoryId: 'ciftler_gecesi',
    tier: 'free',
    text: 'Partnerine çok büyük bir miras kaldı ama mirasın şartı seninle evlenmemesi; sence gerçekten vazgeçer miydi, sen vazgeçer miydin?',
  },
  {
    id: 'cg_13',
    categoryId: 'ciftler_gecesi',
    tier: 'free',
    text: 'Bir tartışmada haklı olduğunu %100 bildiğin halde sırf ortam sakinleşsin diye özür diler misin, yoksa sonuna kadar diretir misin?',
  },
  {
    id: 'cg_14',
    categoryId: 'ciftler_gecesi',
    tier: 'free',
    text: 'Partnerinin hayatında senden gizli tuttuğu büyük bir borç olduğunu düğüne 1 hafta kala öğrendin; düğünü iptal eder misin?',
  },
  {
    id: 'cg_15',
    categoryId: 'ciftler_gecesi',
    tier: 'free',
    text: 'Sence bir insan hayatı boyunca aynı anda iki farklı kişiye gerçekten aşık olabilir mi?',
  },
  // Çiftler Gecesi — Expansion (15)
  {
    id: 'cg_16',
    categoryId: 'ciftler_gecesi',
    tier: 'expansion',
    text: 'Partnerin kariyerinden tamamen vazgeçip evle ilgilenmeni istese ve maddi olarak her şeyi karşılayacağını söylese kabul eder misin?',
  },
  {
    id: 'cg_17',
    categoryId: 'ciftler_gecesi',
    tier: 'expansion',
    text: 'İlişkimizin başından beri aklında kalan ama "şimdi açarsam kavga çıkar" diyerek hiç sormadığın o tek soru ne?',
  },
  {
    id: 'cg_18',
    categoryId: 'ciftler_gecesi',
    tier: 'expansion',
    text: 'Partnerin bir gece aniden "1 ay boyunca hiç görüşmeden ayrı yaşayıp kendimizi dinleyelim" dese, bunu ayrılık olarak mı kabul edersin?',
  },
  {
    id: 'cg_19',
    categoryId: 'ciftler_gecesi',
    tier: 'expansion',
    text: 'Sence bir çiftin tüm gelirleri tek bir ortak hesapta mı toplanmalı, yoksa herkesin kendi parası ayrı mı olmalı?',
  },
  {
    id: 'cg_20',
    categoryId: 'ciftler_gecesi',
    tier: 'expansion',
    text: 'Eşinin/partnerinin iş yerinden bir meslektaşıyla sana söylemeden sık sık kahve içtiğini öğrendin; tepkin ne olur?',
  },
  {
    id: 'cg_21',
    categoryId: 'ciftler_gecesi',
    tier: 'expansion',
    text: '10 yıllık mutlu bir evlilikte partnerin bir gün "seni hâlâ çok seviyorum ama artık aşık değilim" dese, devam eder misin yoksa biter mi?',
  },
  {
    id: 'cg_22',
    categoryId: 'ciftler_gecesi',
    tier: 'expansion',
    text: 'Partnerin senin çok sevdiğin ama onun nefret ettiği en yakın arkadaşınla görüşmeni istemese kimi seçersin?',
  },
  {
    id: 'cg_23',
    categoryId: 'ciftler_gecesi',
    tier: 'expansion',
    text: 'Sence kıskançlık sevginin doğal bir göstergesi midir, yoksa tamamen özgüven eksikliğinin dışavurumu mu?',
  },
  {
    id: 'cg_24',
    categoryId: 'ciftler_gecesi',
    tier: 'expansion',
    text: 'Partnerinin geçmişte çok sevdiği eski sevgilisinin adını uykusunda sayıkladığını duysan ertesi sabah bunu konuşur musun?',
  },
  {
    id: 'cg_25',
    categoryId: 'ciftler_gecesi',
    tier: 'expansion',
    text: 'İkimizden biri çok büyük bir hata yapıp diğerinin güvenini kırsa, sence bu ilişki ikinci bir şansı kaldırabilir mi?',
  },
  {
    id: 'cg_26',
    categoryId: 'ciftler_gecesi',
    tier: 'expansion',
    text: 'Sence evlilik aşkı gerçekten öldürür mü, yoksa aşkı öldüren şey evlilik değil tembellik ve alışkanlık mı?',
  },
  {
    id: 'cg_27',
    categoryId: 'ciftler_gecesi',
    tier: 'expansion',
    text: 'Partnerin tüm sosyal medya hesaplarından birlikte olan fotoğraflarınızı "özel hayatım gizli kalsın" diyerek silse ne hissedersin?',
  },
  {
    id: 'cg_28',
    categoryId: 'ciftler_gecesi',
    tier: 'expansion',
    text: 'İlişkimizde bugüne kadar "iyi ki o an susmuşum" ya da "keşke o gün tepki verseydim" dediğin an hangisi?',
  },
  {
    id: 'cg_29',
    categoryId: 'ciftler_gecesi',
    tier: 'expansion',
    text: 'Sence bir çift ayrı tatillere arkadaşlarıyla tek başına çıkabilmeli mi, yoksa tatiller her zaman birlikte mi yapılmalı?',
  },
  {
    id: 'cg_30',
    categoryId: 'ciftler_gecesi',
    tier: 'expansion',
    text: 'Yarın hafızanı kaybetme riskin olsa, benden sana her sabah hatırlatmamı isteyeceğin tek şey ne olurdu?',
  },

  // =========================================================================
  // 4. YETİŞKİN SORULARI (+18) (30 Cesur & Yüksek Tansiyonlu Soru)
  // =========================================================================
  {
    id: 'yt_01',
    categoryId: 'yetiskin_18',
    tier: 'free',
    text: 'Sence duygusal aldatma mı daha affedilmezdir, yoksa tamamen anlık ve duygusuz yaşanan fiziksel bir tek gecelik hata mı?',
  },
  {
    id: 'yt_02',
    categoryId: 'yetiskin_18',
    tier: 'free',
    text: 'Partnerinle her şey harika ama yatak odasında uyum sıfır; sırf bunun için büyük bir aşktan vazgeçer misin?',
  },
  {
    id: 'yt_03',
    categoryId: 'yetiskin_18',
    tier: 'free',
    text: 'Bugüne kadar kimseye itiraf edemediğin ama aklının bir köşesinde hâlâ duran en cesur fantezin ya da merakın nedir?',
  },
  {
    id: 'yt_04',
    categoryId: 'yetiskin_18',
    tier: 'free',
    text: 'Partnerin bir gece sana tamamen dürüstçe "ilişkimizi açık ilişkiye çevirelim" teklifiyle gelse anında ayrılır mısın, yoksa konuşur musun?',
  },
  {
    id: 'yt_05',
    categoryId: 'yetiskin_18',
    tier: 'free',
    text: 'Eski sevgilinin sadece fiziksel çekim yüzünden gece yarısı attığı bir mesaja bugüne kadar hiç zaaf gösterdin mi?',
  },
  {
    id: 'yt_06',
    categoryId: 'yetiskin_18',
    tier: 'free',
    text: 'Partnerinin geçmişte kaç kişiyle birlikte olduğunu bilmek ister misin, yoksa duyacağın sayı seni rahatsız mı eder?',
  },
  {
    id: 'yt_07',
    categoryId: 'yetiskin_18',
    tier: 'free',
    text: 'Sence bir ilişkide tutku tamamen bittiğinde partnerlerden birinin başka birine ilgi duyması kaçınılmaz mıdır?',
  },
  {
    id: 'yt_08',
    categoryId: 'yetiskin_18',
    tier: 'free',
    text: 'Hiç "yanlış kişi olduğunu bile bile" sadece yoğun çekim ve adrenalin yüzünden kendini ateşe attığın bir gece oldu mu?',
  },
  {
    id: 'yt_09',
    categoryId: 'yetiskin_18',
    tier: 'free',
    text: 'Bir insanla ilk geceden yakınlaşmak sence ilişkiyi değersizleştirir mi, yoksa bu tamamen eski kafalı bir tabu mu?',
  },
  {
    id: 'yt_10',
    categoryId: 'yetiskin_18',
    tier: 'free',
    text: 'Partnerin senden hiç alışık olmadığın ve sınırlarını zorlayan bir fanteziyi denemeni istese tepkin ne olur?',
  },
  {
    id: 'yt_11',
    categoryId: 'yetiskin_18',
    tier: 'free',
    text: 'Sence aldatılan kişinin bunu asla öğrenmemesi mi daha iyidir, yoksa her şeyin yıkılması pahasına gerçeği bilmesi mi?',
  },
  {
    id: 'yt_12',
    categoryId: 'yetiskin_18',
    tier: 'free',
    text: 'Birinin sana karşı yoğun arzu duyması ama aşık olmaması mı, yoksa delice aşık olması ama fiziksel olarak çekilmemesi mi daha ağır?',
  },
  {
    id: 'yt_13',
    categoryId: 'yetiskin_18',
    tier: 'free',
    text: 'Şu an bu masadaki birine tamamen filtresiz tek bir cesur soru sorma hakkın olsa kime ne sorardın?',
  },
  {
    id: 'yt_14',
    categoryId: 'yetiskin_18',
    tier: 'free',
    text: 'Yakalanma ihtimalin %0 olsa ve partnerin bunu ömrü boyunca asla bilmeyecek olsa, çok etkilendiğin biriyle bir gece geçirir miydin?',
  },
  {
    id: 'yt_15',
    categoryId: 'yetiskin_18',
    tier: 'free',
    text: 'Sence flört ederken en güçlü silah hangisidir: gizemli kalmak mı, açık sözlü cesaret mi, yoksa temas mı?',
  },
  // Yetişkin (+18) — Devam Havuzu (15)
  {
    id: 'yt_16',
    categoryId: 'yetiskin_18',
    tier: 'expansion',
    text: 'Partnerinin senin en yakın arkadaşlarından birini fiziksel olarak çok çekici bulduğunu itiraf etmesi güvenini sarsar mı?',
  },
  {
    id: 'yt_17',
    categoryId: 'yetiskin_18',
    tier: 'expansion',
    text: 'Hayatında yaşadığın en spontane, ertesi sabah "ben dün gece gerçekten ne yaptım?" dediğin an hangisiydi?',
  },
  {
    id: 'yt_18',
    categoryId: 'yetiskin_18',
    tier: 'expansion',
    text: 'Sence insanların özel hayatındaki en büyük engel toplum baskısı mı, yoksa kendi içlerindeki utangaçlık mı?',
  },
  {
    id: 'yt_19',
    categoryId: 'yetiskin_18',
    tier: 'expansion',
    text: 'Bir ilişkide kontrolü tamamen ele almayı mı seversin, yoksa kontrolü karşı tarafa bırakıp akışa kapılmayı mı?',
  },
  {
    id: 'yt_20',
    categoryId: 'yetiskin_18',
    tier: 'expansion',
    text: 'Eski bir partnerinle "sadece tek bir gece, hiçbir bağ olmadan" yeniden bir araya gelme teklifini hangi şartta kabul ederdin?',
  },
  {
    id: 'yt_21',
    categoryId: 'yetiskin_18',
    tier: 'expansion',
    text: 'Sence uzun süreli ilişkilerde tutkunun sönmemesi için çiftlerin birbirinden gizli küçük fantezileri olmalı mı, yoksa her şey konuşulmalı mı?',
  },
  {
    id: 'yt_22',
    categoryId: 'yetiskin_18',
    tier: 'expansion',
    text: 'Karşındaki kişinin yatakta veya flörtte yapması halinde seni saniyeler içinde buz gibi soğutacak hareket nedir?',
  },
  {
    id: 'yt_23',
    categoryId: 'yetiskin_18',
    tier: 'expansion',
    text: 'Birini sadece ses tonu, kokusu veya tek bir bakışıyla unutamadığın bir an yaşadın mı?',
  },
  {
    id: 'yt_24',
    categoryId: 'yetiskin_18',
    tier: 'expansion',
    text: 'Sence "yasak olan" gerçekten daha mı çekicidir, yoksa insan sadece ulaşamadığını mı gözünde büyütür?',
  },
  {
    id: 'yt_25',
    categoryId: 'yetiskin_18',
    tier: 'expansion',
    text: 'Partnerinin geçmişinden kalma çok özel fotoğraf veya mesajları hâlâ gizli bir klasörde sakladığını görsen tepkin ne olur?',
  },
  {
    id: 'yt_26',
    categoryId: 'yetiskin_18',
    tier: 'expansion',
    text: 'Bir gecelik çok yoğun ve unutulmaz bir tutku mu, yoksa yıllar süren sakin ve güvenli bir bağlılık mı seni daha çok tatmin eder?',
  },
  {
    id: 'yt_27',
    categoryId: 'yetiskin_18',
    tier: 'expansion',
    text: 'Bugüne kadar "keşke o gece cesaret edip ilk adımı atsaydım" diye içinde ukde kalan bir kişi var mı?',
  },
  {
    id: 'yt_28',
    categoryId: 'yetiskin_18',
    tier: 'expansion',
    text: 'Partnerinle birlikteyken başka birini hayal etmek sence masum bir düşünce mi, yoksa zihinsel aldatma mı?',
  },
  {
    id: 'yt_29',
    categoryId: 'yetiskin_18',
    tier: 'expansion',
    text: 'İlişkide kıskandırmak için bilerek başkasıyla flört etmek sence affedilebilir bir oyun mu, yoksa anında bitirme sebebi mi?',
  },
  {
    id: 'yt_30',
    categoryId: 'yetiskin_18',
    tier: 'expansion',
    text: 'Bu gece masadaki kurallar tamamen kalksa ve kimse seni yargılamayacak olsa ilk neyi itiraf ederdin?',
  },
];

export function getCategoryMeta(categoryId: CategoryId): CategoryMeta {
  const found = CATEGORIES.find((c) => c.id === categoryId);
  if (!found) {
    throw new Error(`Unknown category: ${categoryId}`);
  }
  return found;
}

export function getQuestionsForCategory(
  categoryId: CategoryId,
  includeExpansion: boolean
): Question[] {
  // Yetişkin (+18) paketi açıldığında tüm 30 soruya doğrudan erişilir
  if (categoryId === 'yetiskin_18') {
    return QUESTIONS.filter((q) => q.categoryId === 'yetiskin_18');
  }
  return QUESTIONS.filter(
    (q) =>
      q.categoryId === categoryId &&
      (includeExpansion ? true : q.tier === 'free')
  );
}
