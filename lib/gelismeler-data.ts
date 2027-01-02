export interface GelismeItem {
  kurum: string;
  tarih: string;
  /** Bu öğenin Güncel Gelişmeler akışına eklendiği tarih (YYYY-MM-DD).
   * `tarih` alanı gelişmenin gerçekleştiği tarihi (metin olarak) gösterir;
   * `eklendiTarihi` ise akıştaki "son 45 gün" görünürlük/arşiv filtresinde
   * kullanılır; ikisi farklı olabilir (örn. Kasım 2025'te yayımlanan bir
   * tebliğ, akışa Ağustos 2026'da eklenmiş olabilir). */
  eklendiTarihi: string;
  baslik: string;
  ozet: string;
  kaynakUrl: string;
  konu: string;
  expertNote?: string;
}

// Bu liste, resmi kurum siteleri ve güvenilir ikincil kaynaklardan
// (danışmanlık/ihracatçı birliği bültenleri) el ile derlenmiştir.
// Tarihler doğrulanmıştır; "Koray'ın notu" alanı Koray'ın kişisel
// yorumudur, resmi bir açıklama değildir.
export const GELISMELER: GelismeItem[] = [
  {
    kurum: "KOSGEB",
    tarih: "3 Şubat 2026",
    eklendiTarihi: "2026-08-13",
    baslik:
      "KOSGEB Kapasite Geliştirme Destek Programı'nda 2026 rakamları ve başvuru takvimi açıklandı",
    ozet:
      "KOSGEB, üretim kapasitesini ve dayanıklılığını artırmak isteyen KOBİ'lere yönelik Kapasite Geliştirme Destek Programı'nın güncel verilerini paylaştı: 2025'te 1.160 işletme 14,8 milyar TL'lik finansmana erişti, 2026 hedefi ise 2.440 işletme ve 38,4 milyar TL. Program, 1-20 milyon TL arasında %20 puanlık faizsiz finansman desteği sağlıyor; başvurular yıl içinde dönemsel olarak (Şubat/Mayıs/Ağustos) açılıyor.",
    kaynakUrl:
      "https://www.kosgeb.gov.tr/site/tr/genel/detay/9353/kobilerin-buyume-ve-gelisimine-guclu-destek",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Bu programı özellikle üretim kapasitesini büyütmek isteyen ama teminat sıkıntısı yaşayan imalatçı KOBİ müşterilerimize öneriyorum; %20 puanlık faizsiz kısım, banka kredisiyle birlikte kullanıldığında toplam maliyeti belirgin şekilde düşürüyor.",
  },
  {
    kurum: "TÜBİTAK",
    tarih: "20 Temmuz 2026",
    eklendiTarihi: "2026-08-13",
    baslik:
      "TÜBİTAK 1501 ve 1507 Ar-Ge destek programlarında 2026 yılı 2. çağrıları açıldı",
    ozet:
      "TÜBİTAK, Sanayi Ar-Ge Destek Programı (1501) ve KOBİ Ar-Ge Başlangıç Destek Programı'nın (1507) 2026 yılı ikinci çağrılarını açtı. Değişiklikle 1501'de kademeli destek oranı uygulaması, geçmiş projelerin ticarileşme performansına göre -5 ile +5 puan arasında ek puanlama ve öncelikli alanların 2026-2028 TÜBİTAK Ar-Ge gündemine göre güncellenmesi getirildi; her iki programda da proje başına destek üst sınırı 20 milyon TL'de sabitlendi.",
    kaynakUrl:
      "https://tubitak.gov.tr/tr/duyuru/1501-sanayi-ar-ge-destek-programi-ve-1507-kobi-ar-ge-baslangic-destek-programi-2026-yili-2-cagrilari-acildi",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Kademeli destek oranı ve ticarileşme puanlaması artık yalnızca 'proje iyi mi' değil, 'önceki TÜBİTAK projeniz gerçekten ticarileşti mi' sorusunu da öne çıkarıyor. Başvuru stratejisini buna göre kurmak gerekiyor.",
  },
  {
    kurum: "Hazine ve Maliye Bakanlığı",
    tarih: "27 Kasım 2025 (2026'da yürürlüğe girdi)",
    eklendiTarihi: "2026-08-13",
    baslik:
      "Yatırım teşvik sisteminde 2026 üst limitleri ve asgari tutarlar yeniden belirlendi",
    ozet:
      "Hazine ve Maliye Bakanlığı'nın 27 Kasım 2025 tarihli, 33090 sayılı Resmî Gazete'de yayımlanan tebliğiyle 2026 yılı yeniden değerleme oranı %25,49 olarak belirlendi. 9903 sayılı Yatırımlarda Devlet Yardımları Hakkında Karar kapsamındaki asgari yatırım tutarları, stratejik yatırım eşikleri ve destek üst limitleri bu orana göre güncellendi. Örneğin yüksek teknolojili stratejik yatırımlarda asgari tutar 100 milyon TL'den 125 milyon TL'ye, 1-2. bölgelerdeki asgari sabit yatırım tutarı ise 12 milyon TL'den 15,1 milyon TL'ye yükseldi.",
    kaynakUrl:
      "https://ms.hmb.gov.tr/uploads/2026/01/Ek-4-BKS_2026_YDO_GUNCEL.TUTARLAR-5d367d135f56b5e2.pdf",
    konu: "Devlet Destekleri ve Teşvikler",
  },
  {
    kurum: "İŞKUR",
    tarih: "1 Temmuz 2026",
    eklendiTarihi: "2026-08-13",
    baslik:
      "İŞKUR 2026/4. Dönem Engelli ve Eski Hükümlü Çalıştırmayı Özendirme Projesi başvuruları açıldı",
    ozet:
      "İŞKUR, engelli ve eski hükümlü istihdamını artırmaya yönelik proje desteğinin 2026 yılı dördüncü dönem başvurularını 1 Temmuz 2026 itibarıyla açtı. Program, bu gruplardan çalışan istihdam eden veya istihdam etmeyi planlayan işverenlere proje bazlı destek sağlıyor.",
    kaynakUrl: "https://www.iskur.gov.tr/duyurular/",
    konu: "Devlet Destekleri ve Teşvikler",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "21 Temmuz 2026",
    eklendiTarihi: "2026-08-13",
    baslik:
      "TURQUALITY ve UR-GE ihracat destek ödemelerinde 2026 ilk yarıda güçlü artış",
    ozet:
      "Ege İhracatçı Birlikleri Koordinatör Başkanı Muhammet Öztürk'ün açıklamasına göre, 2026'nın ilk yarısında Ege bölgesi ihracatçılarına aktarılan devlet desteği bir önceki yılın aynı dönemine göre %49 artışla 1,575 milyar TL'ye ulaştı. Bu kapsamda TURQUALITY Programı'na 301,4 milyon TL, UR-GE Proje Desteği'ne ise (2025'in aynı döneminde 2,5 milyon TL iken) 45,1 milyon TL aktarıldı.",
    kaynakUrl:
      "https://www.manisamansetgazetesi.com/manisa-haberleri/ihracatcilara-yonelik-devlet-destegi-artiyor/618783",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: UR-GE desteğindeki bu sıçrama, özellikle sektörel iş birliği kuruluşlarıyla birlikte hareket eden ihracatçı KOBİ'ler için ciddi bir fırsat penceresi: bireysel başvuru yerine bir UR-GE grubuna dahil olmayı değerlendirmelerini öneriyorum.",
  },
  {
    kurum: "KGK",
    tarih: "31 Temmuz 2026",
    eklendiTarihi: "2026-08-13",
    baslik:
      "KGK'dan TSRS 2 kapsamında sera gazı emisyonu açıklamalarına ilişkin yeni duyuru",
    ozet:
      "Kamu Gözetimi Kurumu (KGK), Türkiye Sürdürülebilirlik Raporlama Standardı 2 (TSRS 2) kapsamındaki sera gazı emisyonu açıklama yükümlülüklerine ilişkin 31 Temmuz 2026 tarihli yeni bir duyuru yayımladı. Değişikliklerin 1 Ocak 2027'den itibaren başlayan raporlama dönemleri için geçerli olması, erken uygulamaya ise izin verilmesi öngörülüyor.",
    kaynakUrl:
      "https://kgk.gov.tr/Portalv2Uploads/files/Duyurular/v2/Surdurulebilirlik/Duyuru/Duyuru%20-%2030.pdf",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "1 Temmuz 2026 (1 Ağustos 2026'da yürürlüğe girdi)",
    eklendiTarihi: "2026-08-14",
    baslik:
      "Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği'nde dijital pazarlamayı sıkılaştıran değişiklikler yürürlüğe girdi",
    ozet:
      "Ticaret Bakanlığı'nın 1 Temmuz 2026 tarihli, 33297 sayılı Resmî Gazete'de yayımlanan yönetmelik değişikliği 1 Ağustos 2026 itibarıyla yürürlüğe girdi. Hedefli reklamlarda kullanılan kriterlerin tüketiciye açık ve kolay erişilebilir şekilde sunulması zorunlu hale geldi, çocuklara yönelik hedefli reklam tamamen yasaklandı, doğrulanamayan mecralardan alınan tüketici değerlendirmelerinin yayımlanması engellendi ve indirimli fiyat duyurularında kampanya öncesi son 10 günün en düşük fiyatının esas alınması zorunlu kılındı.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/aldaticici-reklam-ve-haksiz-ticari-uygulamalarla-mucadelede-yeni-donem-basliyor",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Özellikle e-ticaret ve hedefli reklam kullanan müşterilerimize, kampanya ve indirim metinlerini bu 10 günlük referans fiyat kuralına göre gözden geçirmelerini öneriyorum; uyumsuz kampanyalar idari yaptırımla karşılaşabilir.",
  },
  {
    kurum: "KOSGEB",
    tarih: "9 Temmuz 2026",
    eklendiTarihi: "2026-08-15",
    baslik:
      "KOSGEB'den teknoloji girişimlerine 5 milyon TL'ye kadar Yapay Zekâ Kredi Programı",
    ozet:
      "KOSGEB, geçerli Teknogirişim Rozetine sahip işletmelerin yapay zekâ altyapısına erişimini kolaylaştırmak amacıyla Yapay Zekâ Kredi Programı'nı başlattı. Program; yüksek performanslı işlem kaynakları, güvenli veri depolama ve yapay zekâ veri merkezi/platform hizmetleri gibi giderler için 500 bin TL ile 5 milyon TL arasında kredi sağlıyor. Başvurular 9 Temmuz-31 Aralık 2026 arasında KOBİ Bilgi Sistemi üzerinden alınıyor; geri ödeme 12 aylık ödemesiz dönemin ardından 12 eşit taksitte yapılıyor.",
    kaynakUrl:
      "https://www.kosgeb.gov.tr/site/tr/genel/detay/9427/kosgebden-teknoloji-girisimlerine-yapay-zek-kredi-programi",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Teknogirişim Rozetine sahip ve yapay zekâ altyapısına yatırım planlayan girişimler için bu kredi, piyasa koşullarına göre oldukça avantajlı; başvuru öncesi rozet ve uygunluk kriterlerini netleştirmelerini öneriyorum.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "19 Haziran 2026",
    eklendiTarihi: "2026-08-15",
    baslik:
      "Ticaret Bakanlığı'nın yurt dışı yatırım anketi: Türk yatırımcıların yurt dışı sermayesi 69,2 milyar dolara ulaştı",
    ozet:
      "Ticaret Bakanlığı'nın Türkiye'de yerleşik gerçek ve tüzel kişilerin yurt dışı yatırımlarına ilişkin anket sonuçlarına göre, 2025 sonu itibarıyla 128 ülkede yapılan yurt dışı yatırımların sermaye pozisyonu 69,2 milyar dolara ulaştı; bu rakam 2024 sonundaki 60,1 milyar dolara göre belirgin bir artışa işaret ediyor. Anket 20 Nisan-15 Mayıs 2026 döneminde yapıldı; sonuçlar UNCTAD, OECD, IMF ve Dünya Bankası gibi kuruluşlara da raporlanıyor.",
    kaynakUrl:
      "https://ticaret.gov.tr/duyurular/ticaret-bakanligi-tarafindan-yapilan-yurt-disi-yatirim-anketi-sonuclari-aciklandi-19-06-2026",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Yurt dışı yatırım sermayesindeki bu artış, Türk şirketlerinin uluslararası genişlemeye ilgisinin sürdüğünü gösteriyor; yurt dışında şirket kurmayı planlayan işletmelere hedef ülke seçiminde güncel yatırım eğilimlerini de dikkate almalarını öneriyorum.",
  },
  {
    kurum: "KOSGEB",
    tarih: "8 Ağustos 2026",
    eklendiTarihi: "2026-08-16",
    baslik:
      "KOSGEB'den COP31 Odaklı Hızlandırma Desteği Çağrısı: TEKMER ve teknoparklara 6,5 milyon TL'ye kadar destek",
    ozet:
      "KOSGEB, Teknoloji Merkezi (TEKMER) işletici kuruluşları ile GO'lu teknopark yönetici şirketlerine yönelik COP31 Odaklı Hızlandırma Desteği Çağrısı'nı açtı. Temiz enerji dönüşümü, döngüsel ekonomi, sürdürülebilir tarım ve iklim teknolojileri alanında faaliyet gösteren girişimlerin uluslararası büyümesini desteklemek amacıyla kuruluş başına 6,5 milyon TL'ye kadar destek sağlanacak. Başvurular 9-30 Ağustos 2026 tarihleri arasında alınıyor.",
    kaynakUrl:
      "https://kosgeb.gov.tr/site/tr/genel/detay/9453/kosgebden-cop31-odakli-hizlandirma-destegi-cagrisi",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: İklim teknolojileri ve sürdürülebilirlik alanında çalışan, teknoloji derinliği ve ticarileşme potansiyeli yüksek girişimlerin bağlı bulunduğu TEKMER veya teknoparkla bu çağrıyı süresi içinde değerlendirmesini öneririm; başvuru penceresi kısa.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "11 Ağustos 2026",
    eklendiTarihi: "2026-08-16",
    baslik:
      "Ticaret Bakanlığı'na bağlı 19 serbest bölgeden 2026'nın ilk 7 ayında rekor ihracat",
    ozet:
      "Ticaret Bakanlığı'na bağlı 19 serbest bölgenin ihracatı, 2026 yılı Ocak-Temmuz döneminde bir önceki yılın aynı dönemine göre %6,9 artışla 7,7 milyar dolara ulaşarak bu dönem için tüm zamanların rekorunu kırdı. Temmuz ayı ihracatı yıllık bazda %11,3 artışla 1 milyar 152 milyon dolar oldu; serbest bölgelerden ihracatın ithalatı karşılama oranı Ocak-Temmuz döneminde %160,9'a ulaştı.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakanligina-bagli-19-serbest-bolgeden-2026-yilinin-ilk-7-ayinda-yeni-ihracat-rekoru",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Serbest bölgelerdeki bu güçlü ihracat performansı ve yüksek ithalat karşılama oranı, özellikle üretim ve ihracat odaklı işletmeler için serbest bölge yatırımını yeniden değerlendirmeye değer bir seçenek haline getiriyor.",
  },
  {
    kurum: "KVKK",
    tarih: "22 Temmuz 2026 (13 Ağustos 2026'da Resmî Gazete'de yayımlandı)",
    eklendiTarihi: "2026-08-17",
    baslik:
      "KVKK, sadakat kartı üçüncü kişi kullanımına ilişkin uyum süresini 28 Şubat 2027'ye uzattı",
    ozet:
      "Kişisel Verileri Koruma Kurulu, 11 Şubat 2026 tarihli ilke kararıyla getirdiği; bir sadakat kartı üyesinin cep telefonu veya kart numarasının alışveriş sırasında üçüncü bir kişi tarafından kullanılması durumunda işlemin gerçekten üyenin bilgisi ve rızası dahilinde yapıldığını doğrulayacak mekanizma kurma yükümlülüğünün uyum süresini uzattı. 22 Temmuz 2026 tarihli ve 2026/1491 sayılı kararla, sektörün talebi doğrultusunda 28 Ağustos 2026'da dolacak süre 28 Şubat 2027'ye ertelendi.",
    kaynakUrl:
      "https://www.kvkk.gov.tr/Icerik/8670/sadakat-kart-uyeligi-bulunan-bir-kisinin-cep-telefonu-numarasinin-veya-sadakat-kart-numarasinin-ucuncu-bir-kisi-tarafindan-alisveris-esnasinda-kullanilmasi-hakkinda-ilke-karari",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Perakende ve sadakat programı işleten müşterilerimize, ek süreye rağmen SMS OTP, QR/barkod veya kart şifresi gibi doğrulama yöntemlerinden birini şimdiden test etmelerini öneriyorum; son haftaya bırakmak operasyonel risk yaratabilir.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "3 Temmuz 2026 (5 Ağustos 2026'da duyuruldu)",
    eklendiTarihi: "2026-08-17",
    baslik:
      "AB'ye e-ticaret ihracatında A.TR Dolaşım Belgesi artık otomatik oluşturuluyor",
    ozet:
      "Ticaret Bakanlığı, AB'nin e-ticarette 'de minimis' muafiyetini kaldırmasının ardından, Basitleştirilmiş Gümrük Beyannamesi kapsamında değeri 150 avroyu aşmayan e-ihracat gönderileri için elektronik A.TR Dolaşım Belgesi'nin otomatik oluşturulmasını sağlayan bir sistemi 3 Temmuz 2026'da hızlı kargo firmaları ve posta idaresinin kullanımına açtı. Sistemle ilk ihracat işlemi gerçekleştirildi; amaç, ürün başına doğabilecek ek mali yükleri önleyip Türkiye'den AB'ye e-ihracat yapan işletmelerin rekabet gücünü korumak.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/e-ticarette-kullanilan-a-tr-dolasim-belgesi-sistemiyle-ilk-ihracat-gerceklestirildi",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: AB'ye düşük değerli e-ticaret gönderisi yapan işletmelere, lojistik/kargo firmalarıyla bu otomatik A.TR sürecine geçip geçmediklerini teyit etmelerini öneriyorum; manuel belge süreci artık gereksiz bir maliyet ve gecikme kaynağı olabilir.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "17 Ağustos 2026 (18 Ağustos 2026'da Resmî Gazete'de yayımlandı)",
    eklendiTarihi: "2026-08-18",
    baslik:
      "Türkiye Yapay Zekâ Eylem Planı (2026-2030) Cumhurbaşkanlığı genelgesiyle yürürlüğe girdi",
    ozet:
      "Cumhurbaşkanlığının 2026/9 sayılı genelgesi, 18 Ağustos 2026 tarihli ve 33344 sayılı Resmî Gazete'de yayımlanarak 2021-2025 Ulusal Yapay Zeka Stratejisi'nin yerini alan Türkiye Yapay Zekâ Eylem Planı'nı (2026-2030) yürürlüğe koydu. Sanayi ve Teknoloji Bakanlığı koordinasyonundaki plan; veri merkezi kurulu gücünün 2030'a kadar en az 1 gigavata çıkarılması, veri merkezi/bulut/yapay zeka altyapısı için en az 10 milyar dolar kaynağın seferber edilmesi ve kamu yatırım programlarının en az %2'sinin yapay zeka projelerine ayrılması gibi hedefler içeriyor; tüm kamu kurum ve kuruluşlarına görev veriyor.",
    kaynakUrl:
      "https://www.haberturk.com/ekonomi/yapay-zeka-eylem-plani-resmi-gazete-de-3906319",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Genelge doğrudan kamu kurumlarına görev veriyor olsa da, veri merkezi ve yapay zeka altyapısına yatırım planlayan özel sektör firmalarının bu eylem planı çerçevesinde açılacak teşvik ve iş birliği programlarını yakından takip etmesini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "17 Ağustos 2026 (18 Ağustos 2026'da yürürlüğe girdi)",
    eklendiTarihi: "2026-08-18",
    baslik:
      "Mikro ihracat kargolarının hava yolu transit süreçleri basitleştirildi",
    ozet:
      "Ticaret Bakanlığı, Basitleştirilmiş Gümrük Beyannamesi kapsamındaki mikro ihracat kargolarının yurt dışına sevk edilecekleri ana aktarma havalimanlarına hızlı ve basitleştirilmiş bir usulle gönderilmesini sağlayan yeni düzenlemeyi 18 Ağustos 2026 itibarıyla uygulamaya koydu. Amaç, mikro ihracatçıların gümrük işlem sürelerini kısaltmak, operasyonel maliyetlerini azaltmak ve uluslararası pazarlara erişimini kolaylaştırmak.",
    kaynakUrl:
      "https://www.aa.com.tr/tr/ekonomi/mikro-ihracat-kargolarinin-hava-yolu-transit-surecleri-basitlestirilecek/4029856",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Küçük hacimli, sık gönderi yapan e-ihracat firmalarına, kargo/lojistik ortaklarıyla bu basitleştirilmiş sürece geçip geçmediklerini teyit etmelerini öneririm; işlem süresindeki kısalma özellikle hızlı teslimat vaat eden pazaryeri satıcıları için rekabet avantajı olabilir.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "22 Temmuz 2026",
    eklendiTarihi: "2026-08-18",
    baslik:
      "Reklam Kurulu 371. toplantısında yanıltıcı reklamlara 44 dosyada idari para cezası kararı aldı",
    ozet:
      "Ticaret Bakanlığı Reklam Kurulu, 371'inci toplantısında yanıltıcı reklam ve haksız ticari uygulamalara ilişkin 149 dosyayı görüştü; 118 dosyanın mevzuata aykırı olduğu tespit edilerek 74 dosya hakkında reklam durdurma, 44 dosya hakkında ise durdurma cezasıyla birlikte idari para cezası uygulanmasına karar verildi. Bakanlığın açıklamasına göre 2026 yılının ilk yedi ayında 21 binin üzerinde dosya karara bağlanırken toplam 185 milyon TL'yi aşan idari para cezası kesildi.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakanligi-reklam-kurulu-371-toplantisini-gerceklestirdi-kurul-yaniltici-reklamlara-karsi-mucadelesini-kararlilikla-surduruyor",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Denetimlerin sıklığı ve kesilen ceza tutarındaki artış, özellikle dijital reklam ve influencer iş birliği yapan işletmelerin reklam metinlerini ve iddialarını düzenli olarak hukuki uyum açısından gözden geçirmesi gerektiğini gösteriyor.",
  },
  {
    kurum: "Gelir İdaresi Başkanlığı",
    tarih: "4 Ağustos 2026 (1 Temmuz 2026 itibarıyla geçerli)",
    eklendiTarihi: "2026-08-19",
    baslik:
      "GİB, Muhtasar ve Prim Hizmet Beyannamesi'nde asgari ücret istisna gelir vergisi tutarını güncelledi",
    ozet:
      "Gelir İdaresi Başkanlığı, Dijital Vergi Dairesi üzerinden yayımladığı 4 Ağustos 2026 tarihli duyuruyla Muhtasar ve Prim Hizmet Beyannamesi'nde uygulanan asgari ücret istisna gelir vergisi tutarını, 1 Temmuz 2026'dan itibaren geçerli olmak üzere 4.537,75 TL olarak belirledi. e-Beyanname sistemi üzerinden beyanname veren mükelleflerin Beyanname Düzenleme Programı'nı (BDP) güncel sürüme yükseltmesi gerekiyor.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/08/04/muhsgk-asgari-ucret-istisna-gv-tutarinin-guncellenmesine-iliskin-duyuru/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Bordro ve beyanname süreçlerini dışarıdan bir mali müşavirlik ofisine bırakan işletmeler için bu tür teknik güncellemeler otomatik takip edilir; ancak bordroyu kendi bünyesinde yürüten işletmelerin BDP güncellemesini Temmuz dönemi beyannamesi öncesinde yapıp yapmadığını kontrol etmesini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "7 Ağustos 2026",
    eklendiTarihi: "2026-08-19",
    baslik:
      "Ticaret Bakanlığı'nın yapay zekâ destekli E-Kolay İhracat Platformu (E-KİP), 'Kamu-Dijital Dönüşüm' kategorisinde birincilik ödülü aldı",
    ozet:
      "Ticaret Bakanlığı'nca devreye alınan ve yapay zekâ destekli araçlar, hedef ülke/sektör analizleri ile eğitim içerikleri sunan E-Kolay İhracat Platformu (E-KİP), Verimlilik Proje Ödülleri'nin 'Kamu-Dijital Dönüşüm' kategorisinde birincilik ödülüne layık görüldü; 49 ilden 451 proje arasından 72 proje finale kalmıştı. Birbiriyle entegre 12 modülden oluşan platform, e-ihracata yeni başlayacak ya da mevcut faaliyetini büyütmek isteyen firmalara pazar seçiminden küresel rekabete hazırlığa kadar rehberlik ediyor.",
    kaynakUrl:
      "https://www.aa.com.tr/tr/ekonomi/ticaret-bakanliginin-e-kolay-ihracat-platformuna-odul/4020740",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: E-ihracata yeni başlayacak KOBİ'lere, ücretli danışmanlık almadan önce E-KİP'in pazar araştırması ve eğitim modüllerini incelemelerini öneririm; platform özellikle hedef pazar ve mevzuat konusunda ilk adımda faydalı bir çerçeve sunuyor.",
  },
  {
    kurum: "Borsa İstanbul",
    tarih: "3 Ağustos 2026 (2026 ilk 7 ay verileri)",
    eklendiTarihi: "2026-08-20",
    baslik:
      "Borsa İstanbul'da 2026'nın ilk 7 ayında 28 şirketle halka arz rekoru",
    ozet:
      "2026 yılının ilk yedi ayında Borsa İstanbul'da 28 şirket halka arz edilerek toplam yaklaşık 63 milyar TL kaynak sağlandı; yalnızca Temmuz ayında gerçekleşen 12 halka arzla 38,4 milyar TL toplanarak yılın en yoğun ayı oldu. Halka arzlara katılan yatırımcı sayısı 22,11 milyona ulaştı.",
    kaynakUrl:
      "https://www.forbes.com.tr/ekonomi/2026-da-halka-arz-rekoru-28-sirket-borsaya-acildi",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Halka arz hacmindeki bu artış, kurumsallaşma sürecini tamamlamış ve şeffaf finansal raporlamaya geçmiş şirketler için sermaye piyasasının gerçek bir alternatif finansman kanalı haline geldiğini gösteriyor; büyüme aşamasındaki şirketlerin halka arza hazırlık sürecini (bağımsız denetim, kurumsal yönetim, değerleme) şimdiden planlamaya başlamalarını öneririm.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "9 Ağustos 2026",
    eklendiTarihi: "2026-08-20",
    baslik:
      "Proje Bazlı Devlet Yardımı Kararı'nda başvuru ve izleme süreçleri yeniden düzenlendi",
    ozet:
      "9 Ağustos 2026 tarihli ve 33335 sayılı Resmî Gazete'de yayımlanan Cumhurbaşkanlığı kararıyla, büyük ölçekli ve stratejik yatırımlara yönelik proje bazlı devlet yardımı sisteminin başvuru, değerlendirme ve izleme süreçlerinde değişikliğe gidildi. Proje başvurularında kalkınma ve yatırım bankalarınca hazırlanacak fizibilite raporu zorunlu hale getirildi; ayrıca 'Teknoloji Odaklı Sanayi Hamlesi Programı'nın adı 'Teknoloji Hamlesi Programı' olarak güncellendi.",
    kaynakUrl:
      "https://www.pwc.com.tr/tr/hizmetlerimiz/vergi/dolayli-vergi/bultenler/yatirim-tesvik-bultenleri/2026/yatirimlara-proje-bazli-devlet-yardimi-verilmesine-iliskin-kararda-degisiklik-yapilmasina-dair-karar.html",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Fizibilite raporu zorunluluğu, proje bazlı devlet yardımına başvuracak yatırımcılar için hazırlık süresini uzatan bir adım; kalkınma veya yatırım bankasıyla fizibilite çalışmasını başvuru takvimine göre erken planlamalarını öneririm.",
  },
  {
    kurum: "TOBB",
    tarih: "10 Ağustos 2026",
    eklendiTarihi: "2026-08-20",
    baslik:
      "TOBB ve Ticaret Bakanlığı'ndan KOBİ'lerin e-ihracat ve yapay zekâ olgunluğunu artıracak çalıştay",
    ozet:
      "Dijital İhracatı Geliştirme Programı (DEEP) kapsamında Bolu'da düzenlenen çalıştayda TOBB, Ticaret Bakanlığı, Milletlerarası Ticaret Odası (ICC) ve TOBB ETÜ SEM iş birliğiyle KOBİ'lerin yapay zekâ destekli e-ihracat ve 'agentic commerce' dönüşümü ele alındı. Katılımcılar altı çalışma masasında dijital/yapay zekâ olgunluğu, e-ihracatta değer yaratma, eğitim-mentorluk ve pazara giriş temalarında bir araya geldi.",
    kaynakUrl: "https://www.tobb.org.tr/Sayfalar/Detay.php?rid=15773&lst=Haberler",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: 'Agentic commerce' kavramının KOBİ gündemine girmesi, e-ihracat yapan işletmelerin önümüzdeki dönemde yapay zekâ ajanlarının ürün ve fiyat kararlarına dahil olacağı bir pazar ortamına şimdiden hazırlanması gerektiğine işaret ediyor.",
  },
  {
    kurum: "Hazine ve Maliye Bakanlığı",
    tarih: "24 Temmuz 2026 (31 Temmuz 2026'da Resmî Gazete'de yayımlandı)",
    eklendiTarihi: "2026-08-21",
    baslik:
      "7590 sayılı torba kanunla vergi sisteminde kapsamlı değişiklikler yürürlüğe girdi",
    ozet:
      "24 Temmuz 2026 tarihli ve 7590 sayılı Bazı Kanun ve Kanun Hükmünde Kararnamelerde Değişiklik Yapılmasına Dair Kanun, 31 Temmuz 2026 tarihli ve 33326 sayılı Resmî Gazete'de yayımlandı. Vergi, sosyal güvenlik, ulaştırma ve enerji dahil 22 farklı mevzuatta değişiklik yapan kanunla; nükleer enerji yatırımlarında örtülü sermaye sınırı ve damga vergisi istisnası, inşaat işlerinde KDV iadesi ile makine-teçhizat teslimlerinde KDV istisnası (1 Ağustos 2026 itibarıyla) ve binek otomobillerde asgari maktu ÖTV uygulaması gibi düzenlemeler getirildi.",
    kaynakUrl:
      "https://www.pwc.com.tr/tr/hizmetlerimiz/vergi/bultenler/2026/7590-sayili-kanunun-vergi-duzenlemeleri.html",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Kanunun kapsamı çok geniş olsa da, KDV iadesi ve istisna düzenlemeleri özellikle inşaat ile makine-teçhizat üreten veya ithal eden işletmeler için doğrudan nakit akışı etkisi yaratabilir; mali müşavirlerin bu maddeleri işletmeye özel olarak değerlendirmesini öneririm.",
  },
  {
    kurum: "Türk Patent",
    tarih: "10 Ağustos 2026 (2026 ilk 6 ay verileri)",
    eklendiTarihi: "2026-08-21",
    baslik:
      "TÜRKPATENT verileri: Yerli patent başvuruları 2026'nın ilk yarısında %31 arttı",
    ozet:
      "Türk Patent ve Marka Kurumu'nun (TÜRKPATENT) açıkladığı verilere göre, 2026'nın ilk altı ayında yerli patent başvuruları bir önceki yılın aynı dönemine göre %31 artışla 3.538'den 4.641'e, yerli faydalı model başvuruları ise %23 artışla 2.021'e yükseldi. Aynı dönemde 76.215 marka, 16.567 yerli tasarım ve 173 coğrafi işaret başvurusu yapıldı; yerli marka tescilleri 49.694'e, yerli tasarım tescilleri ise 11.608'e ulaştı.",
    kaynakUrl:
      "https://www.aa.com.tr/tr/ekonomi/turkpatente-6-ayda-4-bin-641-yerli-patent-basvurusu-yapildi/4022851",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Patent ve tasarım başvurularındaki bu artış, Ar-Ge yapan KOBİ'lerin sınai mülkiyet haklarını korumaya daha fazla önem verdiğini gösteriyor; ürün veya tasarım geliştiren işletmelere marka ve patent tescilini büyüme stratejilerinin erken bir adımı olarak planlamalarını öneririm.",
  },
  {
    kurum: "KGK",
    tarih: "7 Ağustos 2026",
    eklendiTarihi: "2026-08-22",
    baslik:
      "KGK, şirketlerin 2026 hesap döneminde bağımsız denetime tabi olup olmadığını sorgulayabileceği sistemi kullanıma açtı",
    ozet:
      "Kamu Gözetimi Kurumu (KGK), 4 Mayıs 2026 tarihli kurul kararıyla güncellenen ve 01.01.2026'da başlayan hesap dönemlerinden itibaren uygulanan yeni eşik değerlere göre şirketlerin 2026 hesap döneminde bağımsız denetime tabi olup olmadığını sorgulayabilecekleri elektronik sistemi 7 Ağustos 2026'da devreye aldı. Şirketlerin denetim kapsamına girip girmediğini belirleyen üç kriterden en az ikisinin üst üste iki hesap döneminde sağlanması esas alınıyor.",
    kaynakUrl: "https://dtsorgu.kgk.gov.tr/giris.aspx",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Eşik değerlerin değişmesi, bir önceki yıl denetim kapsamı dışında kalan bazı şirketleri de 2026'da kapsam içine alabilir; büyüme aşamasındaki şirketlere bu sorgulama sistemini vakit kaybetmeden kontrol etmelerini öneririm. Denetim yükümlülüğü, kurumsallaşma ve olası halka arz/yatırım süreçlerinin de bir ön koşulu.",
  },
  {
    kurum: "TCMB",
    tarih: "1 Ağustos 2026 (Resmî Gazete'de yayımlandı)",
    eklendiTarihi: "2026-08-22",
    baslik:
      "Döviz dönüşüm desteği 31 Ocak 2027'ye uzatıldı, sistem 1 Ekim 2026'dan itibaren katma değer esaslı işleyecek",
    ozet:
      "1 Ağustos 2026 tarihli ve 33327 sayılı Resmî Gazete'de yayımlanan 2026/11 sayılı Tebliğ ile ihracatçılara yönelik döviz dönüşüm desteğinin geçici %3'lük oranının uygulama süresi 31 Ocak 2027'ye kadar uzatıldı. Aynı tebliğle 1 Ekim 2026'dan itibaren desteğin firmanın döviz pozisyonu ve yarattığı katma değer esas alınarak hesaplanacağı yeni bir sisteme geçileceği, uzun süredir uygulanan 'döviz almama taahhüdü' şartının ise kaldırılacağı duyuruldu.",
    kaynakUrl:
      "https://www.bloomberght.com/tcmb-den-doviz-donusum-desteginde-yeni-duzenleme-3784465",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: 1 Ekim 2026'da yürürlüğe girecek katma değer esaslı yeni sistem, özellikle ithal girdi oranı yüksek ihracatçılar için destek tutarını değiştirebilir; ihracatçı müşterilerimize yeni hesaplama yöntemini şimdiden mali müşavirleriyle birlikte modellemelerini öneririm.",
  },
  {
    kurum: "KOSGEB",
    tarih: "22 Ağustos 2026",
    eklendiTarihi: "2026-08-23",
    baslik:
      "KOSGEB Kapasite Geliştirme Destek Programı'nın 2026 yılı 3. başvuru dönemi açıldı",
    ozet:
      "Sanayi ve Teknoloji Bakanı Mehmet Fatih Kacır'ın açıklamasına göre, KOSGEB Kapasite Geliştirme Destek Programı'nın 2026 yılı üçüncü başvuru dönemi 22 Ağustos 2026'da başladı; başvurular 15 Eylül 2026'ya kadar KOBİ Bilgi Sistemi üzerinden alınacak. Program kapsamında işletmelere 36 ay vadeli kredilerde 30 milyon TL'ye kadar finansman, 20 puanlık faiz/kâr payı desteği ve kefalet imkânı sağlanıyor; savunma, uzay ve havacılık alanında tedarikçi geliştirme projelerinde üst limit 30 milyon TL, hızlı büyüyen veya Teknogirişim Rozetine sahip işletmelerde ise 20 milyon TL olarak uygulanıyor.",
    kaynakUrl:
      "https://www.sabah.com.tr/ekonomi/kucuk-esnafa-30-milyon-tl-finansman-destegi-kosgeb-basvurulari-basladi-7646332",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Şubat ve Haziran dönemlerinde başvuramayan veya projesini yetiştiremeyen üretici KOBİ'lere, 15 Eylül'e kadar süren bu üçüncü dönemi kaçırmamalarını öneririm; özellikle Teknogirişim Rozetine sahip hızlı büyüyen işletmeler için üst limit ve faiz desteği oldukça cazip.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "13 Ağustos 2026 (19 Ağustos 2026'da duyuruldu)",
    eklendiTarihi: "2026-08-23",
    baslik:
      "Reklam Kurulu 372. toplantısında tüketici yorumlarını yayımlamayan firmaya haksız ticari uygulama cezası",
    ozet:
      "Ticaret Bakanlığı Reklam Kurulu, 13 Ağustos 2026 tarihli 372. toplantısında 105 dosyayı görüştü; mevzuata aykırı bulunan 87 dosya hakkında toplam 32 milyon 683 bin TL idari para cezası uygulanmasına karar verdi. Kurul, bir firmanın tüketici yorumlarını somut bir gerekçe göstermeden genel kurallara aykırılık gerekçesiyle yayımlamamasını haksız ticari uygulama olarak değerlendirip bu firmaya 2 milyon 167 bin TL ceza kesti; Bakanlık, 2026'nın ilk 7 ayında incelenen yaklaşık 26 bin başvuru sonucunda toplam 218 milyon TL'yi aşan idari para cezası uygulandığını açıkladı.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakanligi-aldatici-reklamlar-ve-haksiz-ticari-uygulamalara-karsi-mucadelede-hiz-kesmiyor",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Web sitesinde veya pazaryeri mağazasında müşteri yorumu/değerlendirme sistemi kullanan işletmelere, olumsuz yorumları 'genel kural ihlali' gibi muğlak gerekçelerle filtrelememelerini öneririm; Kurul bu tür uygulamaları artık somut şekilde haksız ticari uygulama sayıp idari para cezasına bağlıyor.",
  },
  {
    kurum: "SPK",
    tarih: "13 Ağustos 2026",
    eklendiTarihi: "2026-08-25",
    baslik:
      "SPK, yeşil, sürdürülebilir ve sosyal sermaye piyasası araçları için iki yeni rehberi kabul etti",
    ozet:
      "Sermaye Piyasası Kurulu Karar Organı, 13 Ağustos 2026 tarihli ve 49/1500 sayılı ilke kararıyla 'Yeşil, Sürdürülebilir ve Sosyal Sermaye Piyasası Araçları Rehberi' ile 'Sürdürülebilirlik Bağlantılı Sermaye Piyasası Araçları Rehberi'ni kabul etti. Mevcut yeşil ve sürdürülebilir borçlanma araçları rehberine sosyal projeler de eklenerek sosyal temalı araç ihracı mümkün hale geldi; bu kapsamdaki ihraçlarda Kurul ücretlerinde %50 indirime gidildi.",
    kaynakUrl:
      "https://spk.gov.tr/duyurular/basin-duyurulari/2026/yesil-surdurulebilir-ve-sosyal-sermaye-piyasasi-araclari-rehberi-ve-surdurulebilirlik-baglantili-sermaye-piyasasi-araclari-rehberi-basin-duyurusu",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Çevresel/sosyal etkisi olan bir projeyi borçlanma aracıyla finanse etmeyi düşünen büyüme aşamasındaki şirketlere, %50 ücret indirimi nedeniyle bu rehberler çerçevesinde sürdürülebilir/sosyal temalı ihraç seçeneğini mali danışmanlarıyla değerlendirmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "23 Ağustos 2026",
    eklendiTarihi: "2026-08-25",
    baslik:
      "Ticaret Bakanlığı, ihracatçılar için Ticarette Teknik Engeller (TTE) Platformu'nu yeniledi",
    ozet:
      "Ticaret Bakanlığı, 2006'dan bu yana hizmet veren Ticarette Teknik Engeller Web Platformu'nun altyapısını 23 Ağustos 2026 itibarıyla yeniledi. Platform, ihracatçıların dış pazarlardaki teknik düzenleme ve ürün güvenliği uygulamalarını ülke ve ürün bazında takip etmesine, etiketleme/ambalajlama/test/belgelendirme gibi konularda karşılaştıkları engelleri Bakanlığa bildirmesine ve Dünya Ticaret Örgütü ile AB mevzuat bildirimlerini görmesine imkan tanıyor.",
    kaynakUrl:
      "https://www.aa.com.tr/tr/ekonomi/ticarette-teknik-engellere-iliskin-internet-platformu-yenilendi/4034916",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Yurt dışına ürün gönderen işletmelere, sevkiyat öncesinde hedef pazardaki etiketleme ve belgelendirme şartlarını bu ücretsiz platform üzerinden kontrol etmelerini öneririm; gümrükte karşılaşılan teknik engellerin çoğu, sevkiyattan önce fark edilebilecek türden.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "25 Ağustos 2026",
    eklendiTarihi: "2026-08-26",
    baslik:
      "Temmuz 2026 ihracatı Cumhuriyet tarihinin en yüksek Temmuz değerine ulaştı, 54 ilde çift haneli artış",
    ozet:
      "Ticaret Bakanlığı'nın açıklamasına göre Türkiye'nin Temmuz 2026 ihracatı yıllık bazda %2,9 artışla 25,6 milyar dolara ulaşarak Cumhuriyet tarihinin en yüksek Temmuz ayı değerine ulaştı. Ocak-Temmuz döneminde toplam ihracat %3,4 artışla 161,6 milyar dolara çıkarken, Temmuz'da 54 ilin ihracatında artış görüldü; Mersin, İzmir, Antalya, Sakarya ve Gaziantep en yüksek tutarsal artış kaydeden iller oldu.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/2026-yili-temmuz-ayinda-ihracatimizda-cumhuriyet-tarihinin-en-yuksek-temmuz-ayi-degerine-ulasilirken-illerimizdeki-cift-haneli-ihracat-artislari-dikkat-cekti",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: 54 ilde birden görülen artış, ihracat performansının artık birkaç büyük şehre değil daha geniş bir üretim tabanına yayıldığını gösteriyor; Marmara dışındaki illerde üretim yapan ihracatçı KOBİ'lere bu momentumu değerlendirmelerini öneririm.",
  },
  {
    kurum: "SPK",
    tarih: "20 Ağustos 2026",
    eklendiTarihi: "2026-08-26",
    baslik:
      "SPK'nın haftalık bülteninde İntetra Teknoloji ve Bakırcı GYO'nun halka arzına onay, çok sayıda borçlanma aracı ihracı onaylandı",
    ozet:
      "Sermaye Piyasası Kurulu'nun 20 Ağustos 2026 tarihli 2026/52 sayılı haftalık bülteninde İntetra Teknoloji ve Bilişim Hizmetleri A.Ş.'nin (53,60 TL'den) ve Bakırcı Gayrimenkul Yatırım Ortaklığı A.Ş.'nin (12,93 TL'den) halka arzına onay verildiği açıklandı. Aynı bültende QNB Bank, Akbank, Vestel ve Anadolu Efes gibi şirketlerin borçlanma aracı ihraçları da onaylandı; Kurul ayrıca bir payda şüpheli işlem tespit edilen kişilere işlem yasağı ve bir bağımsız denetim şirketine idari para cezası uyguladı.",
    kaynakUrl: "https://www.bloomberght.com/spk-2-sirketin-halka-arzini-onayladi-3786074",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Halka arz onaylarının bu kadar sık gündeme gelmesi, kurumsallaşmasını tamamlamış şirketler için sermaye piyasasının hâlâ aktif bir finansman kanalı olduğunu gösteriyor; halka arzı planlayan şirketlere süreç öncesi bağımsız denetim ve değerleme adımlarını erkenden netleştirmelerini öneririm.",
  },
  {
    kurum: "Hazine ve Maliye Bakanlığı",
    tarih: "14 Temmuz 2026",
    eklendiTarihi: "2026-08-27",
    baslik:
      "İmalat sanayine yönelik 1 trilyon TL'lik uygun koşullu finansman paketi açıklandı",
    ozet:
      "Hazine ve Maliye Bakanı Mehmet Şimşek, 14 Temmuz 2026'da imalat sanayine yönelik yeni bir finansman paketi duyurdu: Yatırım Taahhütlü Avans Kredisi bütçesi 750 milyar TL'ye yükseltilirken, işletme sermayesi ihtiyaçları için 250 milyar TL'lik yeni bir uygun koşullu kredi programı devreye alındı. İki program birlikte, imalat sektörüne toplam 1 trilyon TL'lik uygun koşullu finansman imkânı sunuyor.",
    kaynakUrl:
      "https://www.ahaber.com.tr/ekonomi/2026/07/14/imalat-sanayine-250-milyar-liralik-yeni-kredi-destegi",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Kısa vadeli nakit akışı sıkışan imalatçı KOBİ'lere, bu yeni işletme sermayesi kredisini bankalarıyla görüşürken KOSGEB ve Eximbank kredilerindeki mevcut limitlerini birlikte değerlendirmelerini öneririm; vade ve faiz gibi detaylar bankadan bankaya farklılık gösterebiliyor.",
  },
  {
    kurum: "TÜBİTAK",
    tarih: "3 Ağustos 2026",
    eklendiTarihi: "2026-08-27",
    baslik:
      "TÜBİTAK 1507 KOBİ Ar-Ge Başlangıç Destek Programı 2026 yılı 1. çağrısının değerlendirme sonuçları açıklandı",
    ozet:
      "TÜBİTAK, KOBİ'lere yönelik 1507 Ar-Ge Başlangıç Destek Programı'nın 2026 yılı birinci çağrısının değerlendirme sonuçlarını 3 Ağustos 2026'da açıkladı. Desteklenmesine karar verilen kuruluşlar TEYDEB sistemi üzerinden bilgilendirilirken, başvurusu reddedilen işletmelere projelerini revize ederek 2026 yılı ikinci çağrıya yeniden sunma imkânı tanındı.",
    kaynakUrl:
      "https://tubitak.gov.tr/tr/duyuru/1507-tubitak-kobi-ar-ge-baslangic-destek-programi-2026-yili-1-cagrisinin-degerlendirme-sonuclari-aciklandi",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: İlk başvurusu reddedilen KOBİ'lere projeyi bir kenara bırakmak yerine, değerlendirme raporundaki gerekçeleri dikkate alarak 2026/2. çağrıya revize bir başvuruyla yeniden girmelerini öneririm; ilk turdaki ret genellikle projenin değil sunumun eksik olduğunu gösteriyor.",
  },
  {
    kurum: "Rekabet Kurumu",
    tarih: "4 Ağustos 2026",
    eklendiTarihi: "2026-08-27",
    baslik:
      "Rekabet Kurumu, burun spreyi pazarında hâkim durumun kötüye kullanılmasına ilişkin iki ilaç şirketine yaklaşık 24 milyon TL ceza uyguladı",
    ozet:
      "Rekabet Kurumu, 4 Ağustos 2026 tarihli kararıyla, içeriği ve formülü aynı olan iki üründen Sosyal Güvenlik Kurumu'na daha yüksek iskonto uygulanan ürünün pazar payını kasıtlı olarak düşük tutan Avixa İlaç ve Avigem İlaç'a uzlaşma usulüyle yaklaşık 24 milyon TL idari para cezası uyguladı. Kurul, bu uygulamanın tüketicinin uygun fiyatlı ürüne erişimini kısıtladığını ve rakiplerin pazara girişini zorlaştırdığını tespit etti.",
    kaynakUrl:
      "https://www.haberturk.com/ekonomi/rekabet-kurumu-ilac-sirketi-avixa-ve-avigem-e-yaklasik-24-milyon-lira-ceza-verdi-3903292",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Aynı ürünü farklı marka veya fiyat kanallarıyla pazarlayan, özellikle kamu geri ödeme sistemine tabi sektörlerdeki işletmelere, fiyatlandırma ve pazar payı stratejilerini rekabet hukuku açısından önceden bir uzmana değerlendirtmelerini öneririm; uzlaşma yolu cezayı azaltsa da itibar riski sürüyor.",
  },
  {
    kurum: "KVKK",
    tarih: "29 Nisan 2026 (2 Haziran 2026'da Resmî Gazete'de yayımlandı, 27 Ağustos 2026'da kamuoyu duyurusu yapıldı)",
    eklendiTarihi: "2026-08-28",
    baslik:
      "KVKK'dan mesai takibinde biyometrik veri kullanımına ilişkin kamuoyu duyurusu",
    ozet:
      "Kişisel Verileri Koruma Kurulu, 29 Nisan 2026 tarihli ve 2026/921 sayılı, 2 Haziran 2026'da Resmî Gazete'de yayımlanan ilke kararına ilişkin veri sorumlularından gelen görüş taleplerini yanıtlayan bir kamuoyu duyurusunu 27 Ağustos 2026'da yayımladı. Duyuruya göre parmak izi, damar izi veya el ayası taraması gibi yöntemlerle yapılan mesai/devam takibi açık rıza dahil hiçbir işleme şartına dayandırılamıyor; işverenlerin şifreli kart, PIN, imza/kağıt puantaj veya RFID/NFC gibi alternatif yöntemlere geçmesi bekleniyor. Mesai takibi dışındaki biyometrik veri işleme faaliyetleri ise ayrı değerlendirmeye tabi tutuluyor.",
    kaynakUrl:
      "https://www.kvkk.gov.tr/Icerik/8762/mesai-takibi-amaciyla-biyometrik-veri-islenmesi-hakkinda-kisisel-verileri-koruma-kurulunun-29-04-2026-tarihli-ve-2026-921-sayili-ilke-kararina-iliskin-kamuoyu-duyurusu",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Parmak izi veya el ayası taramasıyla mesai/devam takibi yapan işletmelere, önce bu uygulamanın gerçekten gerekli olup olmadığını (tesis güvenliği vb.) gözden geçirip alternatif bir doğrulama yöntemine geçiş planı hazırlamalarını öneririm; KVKK bu konuda açık rızayı bile yeterli görmüyor.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "22 Ağustos 2026",
    eklendiTarihi: "2026-08-28",
    baslik:
      "Ticaret Bakanlığı, sosyal medyada usulsüz emlak ve araç ilanı veren 82 işletmeye 8,2 milyon TL ceza kesti",
    ozet:
      "Ticaret Bakanlığı, taşınmaz ve taşıt ticaretinde uygulanan Elektronik İlan Doğrulama Sistemi (EİDS) kapsamındaki kimlik ve yetki doğrulama zorunluluğunun Instagram, Facebook ve WhatsApp dahil tüm elektronik ortamlardaki ilanları kapsadığını 22 Ağustos 2026'da duyurdu. Denetimlerde EİDS kurallarına aykırı ilan verdiği tespit edilen 42 emlak ve 40 galeri işletmesine toplam 8,2 milyon TL idari para cezası uygulandı; Bakanlık, sosyal medyada paylaşılan ilanların EİDS üzerinden doğrulanmış link ve görsellerle uyumlu olması gerektiğini, aksi durumda hesap erişiminin engellenebileceğini hatırlattı.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakanligi-tasinmaz-ve-tasit-ticaretinde-uygulanmakta-olan-elektronik-ilan-dogrulama-sistemi-eids-kapsaminda-kimlik-ve-yetki-dogrulamasi-zorunlulugunu-instagram-facebook-ve-whatsapp-da-dahil-olmak-uzere-elektronik-ortamda-verilen-tum-tasinmaz-ve-tasi",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Emlak ve galeri işletmelerine, sosyal medya hesaplarındaki her ilanı EİDS üzerinden doğrulanmış link ve görsellerle birebir eşleştirmelerini öneririm; uyumsuzluk hem idari para cezası hem de hesabın erişime kapatılması riskini birlikte getiriyor.",
  },
  {
    kurum: "KOSGEB",
    tarih: "28 Ağustos 2026",
    eklendiTarihi: "2026-08-29",
    baslik:
      "İstihdamı Koruma Destek Programı büyük işletmeleri de kapsayacak şekilde genişletildi",
    ozet:
      "KOSGEB, imalat sanayinde üretim ve istihdamın sürekliliğini desteklemek amacıyla İstihdamı Koruma Destek Programı'nın kapsamını 28 Ağustos 2026 itibarıyla genişletti. Program artık yalnızca KOBİ'leri değil büyük işletmeleri de kapsıyor; KOSGEB'in finansman katkısı 10 puandan 12 puana çıkarılırken kredi üst limiti KOBİ'lerde 50 milyon TL, büyük işletmelerde ise 50 milyon TL'den 150 milyon TL'ye yükseltildi. Yeni dönem başvuruları 1 Eylül-30 Kasım 2026 arasında (31 Ekim'den uzatıldı) NACE Kısım C-İmalat kodlu işletmelerden alınacak.",
    kaynakUrl:
      "https://www.kosgeb.gov.tr/site/tr/genel/detay/9471/istihdami-koruma-destek-programinin-kapsami-genisletildi",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Büyük işletmelerin de kapsama alınması ve kredi üst limitinin üç katına çıkması, tedarik zincirinde imalatçı büyük firmalarla çalışan KOBİ'ler için de dolaylı bir istikrar sinyali; imalat sektöründeki işletmelere 1 Eylül'de açılacak başvuru dönemine NACE kodlarını ve prim gün sayısı kriterlerini önceden kontrol ederek girmelerini öneririm.",
  },
  {
    kurum: "Hazine ve Maliye Bakanlığı",
    tarih: "27 Ağustos 2026 (28 Ağustos 2026'da duyuruldu)",
    eklendiTarihi: "2026-08-29",
    baslik:
      "Vergi veya SGK borcu olan esnaf ve sanatkârlara Hazine faiz destekli kredilere erişimde yeni düzenleme",
    ozet:
      "27 Ağustos 2026 tarihli, 33353 sayılı Resmî Gazete'de yayımlanan 11648 sayılı Cumhurbaşkanlığı Kararı ile vergi veya SGK prim borcu bulunması nedeniyle Hazine faiz destekli kredilerden tamamen yararlanamayan esnaf ve sanatkârlara, daha düşük oranlı faiz desteğiyle krediye erişim imkânı getirildi. Genel kredilerde destek oranı %50'den %40'a, kaybolan meslek/genç girişimci kredilerinde %100'den %80'e, onaylı proje kredilerinde ise %60'tan %48'e indirilerek borçlu esnafın sistem dışında kalması yerine kısmi destekle krediye erişmesi sağlandı.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/esnaf-ve-sanatkarlarin-hazine-faiz-destekli-kredilere-erisimine-yeni-duzenleme",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Bu düzenleme özellikle vergi veya SGK borcu nedeniyle daha önce krediye hiç erişemeyen esnaf ve küçük işletme sahipleri için bir kapı aralıyor; faiz desteği oranı düştüğü için başvurmadan önce toplam finansman maliyetini bankasıyla birlikte hesaplamasını öneririm.",
  },
  {
    kurum: "SPK",
    tarih: "28 Ağustos 2026 (29 Ağustos 2026'da yürürlüğe girdi)",
    eklendiTarihi: "2026-08-31",
    baslik:
      "SPK, Yatırım Fonlarına İlişkin Rehber'i güncelleyerek serbest fonlara ve portföy yönetim şirketlerine yeni sınırlar getirdi",
    ozet:
      "Sermaye Piyasası Kurulu, 28 Ağustos 2026 tarihli kurul kararıyla Yatırım Fonlarına İlişkin Rehber'i güncelledi; değişiklik 29 Ağustos 2026'da yürürlüğe girdi. Serbest fonların tek bir şirketteki dolaşımdaki pay yatırımı artık halka açıklık oranına göre sınırlandırılıyor (fiili dolaşım oranı %25'in altındaki şirketlerde en fazla %8, %75 üzerindeki şirketlerde %2); geniş yetkili portföy yönetim şirketleri için 2027 başlangıcından itibaren asgari ödenmiş sermaye 500 milyon TL, sınırlı yetkili olanlar için 250 milyon TL olarak belirlendi. Mevcut kurallara uyum için şirketlere 30 Haziran 2029'a kadar süre tanındı.",
    kaynakUrl:
      "https://spk.gov.tr/duyurular/basin-duyurulari/2026/basin-duyurusu_28082026",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Serbest fon yöneten veya portföy yönetim şirketi kurmayı planlayan müşterilerimize, yeni sermaye ve yoğunlaşma sınırlarını 2029'a kadar tanınan uyum süresine rağmen finansman planlamalarına şimdiden dahil etmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "12 Ağustos 2026",
    eklendiTarihi: "2026-09-01",
    baslik:
      "Ticaret Bakanlığı'nın gümrük denetimlerinde 2026'nın ilk 7 ayında ek tahakkuk ve ceza tutarı 8,9 milyar TL'ye ulaştı",
    ozet:
      "Ticaret Bakanlığı, 2026 yılının ilk 7 ayında 19.638 gümrük beyannamesi ve 145 firmayı kapsayan denetimler sonucunda toplam 8,9 milyar TL ek tahakkuk ve ceza kararı düzenlediğini açıkladı. Bu tutarın 7,2 milyar TL'si doğrudan gümrük denetimlerinden, 1,7 milyar TL'si ise sonradan kontrol firma denetimlerinden kaynaklandı; toplam tutar 2025'in aynı dönemine göre %29 artışa işaret ediyor.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakanligi-2026-yilinin-ilk-7-ayinda-gerceklestirdigi-denetimlerle-gecmis-donem-gumruk-ve-dis-ticaret-islemlerinde-bir-onceki-yilin-ayni-donemine-gore-yuzde-29-artisla-toplam-8-9-milyar-tl-ek-tahakkuk-ve-ceza-karari-duzenledi",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Denetim yoğunluğundaki bu artış, özellikle ithalat/ihracat işlemi yoğun olan firmalara gümrük beyannamelerini ve sonradan kontrol süreçlerini düzenli olarak bir gümrük müşaviriyle gözden geçirmelerini öneriyorum; ek tahakkuk riski çoğunlukla belge ve beyan tutarsızlıklarından doğuyor.",
  },
  {
    kurum: "Gelir İdaresi Başkanlığı",
    tarih: "13 Ağustos 2026",
    eklendiTarihi: "2026-09-01",
    baslik:
      "GİB, Dijital Vergi Dairesi'nde mükelleflerin banka POS verilerine anlık erişebileceği yeni bir modül açtı",
    ozet:
      "Gelir İdaresi Başkanlığı, Dijital Vergi Dairesi portalına 'Mali Bilgilerim / POS İşlem Bilgilerim' modülünü ekleyerek mükelleflerin bankalar ve ödeme kuruluşları nezdindeki fiziki ve sanal POS işlem verilerine doğrudan erişmesini sağladı. Modül üzerinden mükellefler, KDV beyannamelerindeki kredi kartlı satış tutarlarını beyan öncesinde banka POS verileriyle karşılaştırabiliyor.",
    kaynakUrl: "https://dijital.gib.gov.tr/portal/pos-islem-bilgilerim",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: KDV beyannamesi vermeden önce bu modülü kontrol etmelerini, muhasebe kayıtlarındaki kredi kartlı satış tutarlarını banka POS verileriyle karşılaştırmalarını öneririm; uyumsuzluklar GİB tarafından 'izaha davet' sürecine konu olabiliyor.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "31 Ağustos 2026",
    eklendiTarihi: "2026-09-02",
    baslik:
      "Sanayi ve Teknoloji Bakanlığı'ndan KOBİ ve girişimlere yapay zekâ işlem gücü: 'Herkes İçin GPU' programı",
    ozet:
      "Sanayi ve Teknoloji Bakanlığı, 2026-2030 Türkiye Yapay Zeka Eylem Planı kapsamında girişimlere, KOBİ'lere ve araştırmacılara adil ve öngörülebilir koşullarda işlem gücü sağlamayı amaçlayan 'Herkes İçin GPU' (Ulusal Yapay Zeka Araştırma Kaynağı) Programı'nı 31 Ağustos 2026'da duyurdu. İlk aşamada en az 5 akredite yerli veri merkeziyle kapasite sözleşmesi imzalanarak yılda en az 2 milyon GPU-saat kredi tahsis edilecek; bunun en az %40'ı teknogirişimlere ayrılacak ve 2028 sonuna kadar toplam kapasitenin en az 20 milyon GPU-saate çıkarılması hedefleniyor. Programın ilk çağrısının 6 ay içinde açılması planlanıyor.",
    kaynakUrl:
      "https://www.aa.com.tr/tr/ekonomi/yapay-zekanin-islem-gucu-kobi-ve-girisimlere-herkes-icin-gpu-ile-acilacak/4042291",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: İlk çağrı henüz açılmadığı için başvuru kriterleri netleşmedi, ama yapay zekâ modeli eğitmeyi veya çalıştırmayı planlayan teknogirişim ve KOBİ'lere bu süreci şimdiden takibe almalarını öneririm; GPU erişim maliyeti küçük ekipler için ciddi bir bütçe kalemi olabiliyor.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "2 Eylül 2026",
    eklendiTarihi: "2026-09-02",
    baslik:
      "Ticaret Bakanlığı, indirimli satış reklamlarına yönelik denetimleri sıklaştırdığını açıkladı",
    ozet:
      "Ticaret Bakanlığı, 1 Ağustos 2026'da yürürlüğe giren düzenleme sonrası indirim öncesi fiyatın kampanya başlangıcından önceki son 10 gün içindeki en düşük fiyat olması kuralına uyulup uyulmadığını hem geleneksel hem dijital platformlarda denetlemeye devam ettiğini 2 Eylül 2026'da duyurdu. Bakanlık, şartlı satış kampanyalarının da bu kurala tabi olduğunu ve tespit edilen ihlallerde Reklam Kurulu'nca 108.370 TL ile 39.916.524 TL arasında değişen idari para cezaları uygulandığını belirtti.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakanligi-tuketicilerin-ekonomik-menfaatlerinin-korunmasi-amaciyla-indirimli-satis-reklamlarina-yonelik-kapsamli-inceleme-ve-denetimlerini-kararlilikla-surduruyor",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: İndirim kampanyası yürüten işletmelere, kampanya öncesi son 10 günün fiyatlarını mutlaka belgeleyip arşivlemelerini öneririm; denetimlerin sıklığı ve ceza üst sınırının büyüklüğü düşünüldüğünde bu artık ihmal edilebilecek bir ayrıntı değil.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "29 Ağustos 2026",
    eklendiTarihi: "2026-09-02",
    baslik:
      "e-Turquality destekli HubX, 1,275 milyar dolar değerlemeyle Türkiye'nin mobil uygulama alanındaki ilk unicorn'u oldu",
    ozet:
      "Ticaret Bakanlığı'nın e-Turquality Programı kapsamında desteklenen mobil uygulama şirketi HubX, aldığı 75 milyon dolarlık yabancı yatırımla 1 milyar 275 milyon dolar değerlemeye ulaşarak Türkiye'nin mobil uygulama alanındaki ilk unicorn'u oldu. Bakanlık, bu başarıyı e-Turquality kapsamında unicorn statüsüne ulaşan dördüncü bilişim şirketi olarak 29 Ağustos 2026'da duyurdu.",
    kaynakUrl:
      "https://www.bloomberght.com/hubx-mobil-uygulama-alaninda-turkiye-nin-ilk-unicornu-oldu-3786795",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: HubX örneği, e-Turquality gibi ihracat odaklı destek programlarının yalnızca pazarlama bütçesine değil, uzun vadede şirket değerlemesine de katkı sağlayabildiğini gösteriyor; yazılım veya mobil uygulama alanında büyüyen şirketlere bu tür programları erken aşamada değerlendirmelerini öneririm.",
  },
  {
    kurum: "TÜBİTAK",
    tarih: "1 Eylül 2026",
    eklendiTarihi: "2026-09-03",
    baslik:
      "TÜBİTAK 1707 Sipariş Ar-Ge Destek Programı'nın 2026 yılı 3. çağrısı açıldı",
    ozet:
      "TÜBİTAK, KOBİ'lerin bir müşteri kuruluşun somut ihtiyacına yönelik geliştirdiği Ar-Ge projelerini desteklediği 1707 Sipariş Ar-Ge Destek Programı'nın 2026 yılı üçüncü ve son çağrısını 1 Eylül 2026'da açtı. Başvurular 27 Kasım 2026'ya kadar (13 Kasım'dan 9 Kasım 2026 duyurusuyla uzatıldı) TEYDEB Proje Değerlendirme İzleme Sistemi (PRODİS) üzerinden alınacak; değerlendirmede 2026-2028 öncelikli konu başlıklarından 'Endüstride Teknolojik Sıçrama' ve 'Dijital Liderlik' alanlarına giren projelere öncelik tanınıyor.",
    kaynakUrl:
      "https://tubitak.gov.tr/tr/destekler/destek/sanayi/ulusal-destek-programlari/cagri-1707-siparis-ar-ge-2026-yili-3-cagrisi-acildi",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: 1707'de destek, projeyi sipariş eden müşteri kuruluşla KOBİ tedarikçinin ortak finansmanına dayanıyor; somut bir çözüm ihtiyacı üzerinde anlaştığı bir müşteri kuruluşu olan KOBİ'lere, 27 Kasım'a kadar uzayan bu pencerede başvuru öncesi ortaklığı yazılı hale getirmelerini öneririm.",
  },
  {
    kurum: "PwC",
    tarih: "Ağustos 2026",
    eklendiTarihi: "2026-09-03",
    baslik:
      "PwC CEO Araştırması Ara Dönem Görünümü: CEO'ların yalnızca yüzde 8'i yapay zekâdan hem maliyet tasarrufu hem ek gelir sağladığını bildirdi",
    ozet:
      "PwC'nin 59 ülke ve 27 sektörden 351 CEO ile 15 Mayıs-22 Haziran 2026 döneminde gerçekleştirdiği Ara Dönem Görünümü araştırmasına göre katılımcı CEO'ların yaklaşık yüzde 8'i son bir yılda yapay zekâ sayesinde hem maliyet tasarrufu sağladığını hem de ek gelir yarattığını, benzer bir oranın ise yeni ürün ve hizmetlerden gelir yaratmak için kanıtlanmış inovasyon uygulamaları kullandığını belirtti. Araştırmaya göre yapay zekâyı birbirinden bağımsız araçlar yerine iş genelinde bütünleşik bir yapı olarak ele alan şirketler, elde ettikleri içgörüleri aksiyona dönüştürmede daha başarılı oluyor.",
    kaynakUrl:
      "https://www.pwc.com.tr/tr/yayinlar/arastirmalar/ceo-survey/pwc-ceo-arastirmasi-ara-donem-gorunumu-agustos-2026.html",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Yüzde 8'lik oranın düşüklüğü dikkat çekici; sonuç alan azınlık, yapay zekâyı tek tek dağınık araçlar olarak değil şirket genelinde bütünleşik bir yapı olarak kurguluyor. KOBİ'lere yeni bir araç denemeden önce hangi süreçte somut bir kazanım hedeflediklerini netleştirmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "3 Eylül 2026",
    eklendiTarihi: "2026-09-04",
    baslik:
      "Ağustos 2026 ihracatı, ağustos ayları için rekor kırarak 23,5 milyar dolara ulaştı",
    ozet:
      "Ticaret Bakanlığı'nın açıkladığı verilere göre Türkiye'nin ağustos ayı ihracatı geçen yılın aynı ayına göre %8,1 artışla 23 milyar 467 milyon dolara çıkarak ağustos ayları itibarıyla tüm zamanların rekorunu kırdı. İthalat %10,5 artışla 28 milyar 706 milyon dolara, dış ticaret hacmi ise %9,4 artışla 52 milyar 173 milyon dolara ulaştı; Ocak-Ağustos döneminde toplam ihracat %4 artışla 185 milyar 6 milyon dolar oldu.",
    kaynakUrl: "https://ticaret.gov.tr/haberler/2026-yili-agustos-ayi-dis-ticaret-verileri",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: İhracattaki artışın ithalattaki artışın gerisinde kalması dış ticaret açığını büyütüyor; ihracat odaklı KOBİ'lere ciro büyümesini kur ve girdi maliyetleriyle birlikte değerlendirip nakit akışı planlarını buna göre gözden geçirmelerini öneririm.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "30 Ağustos 2026 (2026 ilk 6 ay verileri)",
    eklendiTarihi: "2026-09-04",
    baslik:
      "2026'nın ilk yarısında 2.410 yatırım teşvik belgesi düzenlendi, imalat sektörü belgelerin %73'ünü aldı",
    ozet:
      "Sanayi ve Teknoloji Bakanlığı verilerine göre 2026 yılının Ocak-Haziran döneminde 2.437 yatırım projesi için 2.410 teşvik belgesi düzenlendi; belgeler kapsamında yaklaşık 447,9 milyar TL'lik sabit yatırım ve 64.416 kişilik istihdam hedefleniyor. İmalat sektörü 1.770 belgeyle (toplamın yaklaşık %73'ü) ilk sırada yer aldı; düzenlenen belgelerin 2.291'i yerli, 119'u yabancı sermayeli firmalara verildi.",
    kaynakUrl:
      "https://www.trthaber.com/haber/ekonomi/yatirim-tesviklerinde-imalat-zirvede-1770-belge-verildi-955360.html",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: İmalat sektörünün teşvik belgelerinin büyük çoğunluğunu alması, üretim yatırımı planlayan işletmeler için sistemin hâlâ en işlevsel olduğu alanın burası olduğunu gösteriyor; yeni bir yatırım kararı öncesi bölge ve sektör bazlı teşvik unsurlarını mutlaka bakanlık verileriyle birlikte değerlendirmelerini öneririm.",
  },
  {
    kurum: "TÜBİTAK",
    tarih: "15 Haziran 2026 (ön kayıt son tarihi 14 Eylül, başvuru son tarihi 18 Eylül 2026)",
    eklendiTarihi: "2026-09-05",
    baslik:
      "TÜBİTAK 1711 Yapay Zekâ Ekosistem 2026 Çağrısı'nda son başvuru günleri yaklaşıyor",
    ozet:
      "TÜBİTAK'ın KOBİ'ler ve büyük ölçekli firmalara yönelik 1711 Yapay Zekâ Ekosistem Programı'nın 2026 yılı çağrısında başvurular 18 Eylül 2026'da kapanıyor; ön kayıt işlemlerinin ise 14 Eylül 2026 saat 17:30'a kadar tamamlanması gerekiyor. Çağrı; akıllı üretim sistemleri, akıllı tarım-gıda-hayvancılık, finans teknolojileri, iklim değişikliği ve sürdürülebilirlik ile akıllı eğitim teknolojileri alanlarındaki yapay zekâ projelerini destekliyor.",
    kaynakUrl:
      "https://tubitak.gov.tr/tr/destekler/destek/sanayi/ulusal-destek-programlari/cagri-1711-yapay-zeka-ekosistem-2026-yili-cagrisi-acildi",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Yapay zekâ tabanlı bir ürün veya süreç geliştiren KOBİ'lere, ön kayıt son tarihinin başvuru son tarihinden dört gün önce geldiğini unutmamalarını öneririm; proje özetini ve ortaklık yapısını son haftaya bırakmadan TEYDEB/PRODİS üzerinden hazırlamaya başlamak gerekiyor.",
  },
  {
    kurum: "Gelir İdaresi Başkanlığı",
    tarih: "5 Eylül 2026",
    eklendiTarihi: "2026-09-05",
    baslik:
      "VUK Genel Tebliği (Sıra No: 595) ile dijital platformlara yeni bildirim yükümlülüğü getirildi",
    ozet:
      "5 Eylül 2026 tarihli ve 33361 sayılı Resmî Gazete'de yayımlanan Vergi Usul Kanunu Genel Tebliği (Sıra No: 595), 538 sıra No.lu Tebliğ'de değişiklik yaparak dijital ortamda alım-satım, kiralama, ilan ve reklam faaliyetlerine aracılık eden yer ve sosyal ağ sağlayıcılarını da bildirim yükümlülüğü kapsamına aldı. Bu sağlayıcılar artık aylık dönemler itibarıyla hizmet verdikleri internet adreslerini, kullanıcı kimlik bilgilerini ve ilan/satış işlemlerine ilişkin bilgileri Gelir İdaresi Başkanlığı'na bildirmek zorunda; tebliğ yayım tarihinde yürürlüğe girdi.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/09/05/vergi-usul-kanunu-genel-tebligi-sira-no-595/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Kendi platformunda üçüncü taraf satıcı/ilan barındıran veya sosyal ağ üzerinden ticari faaliyeti aracılık eden işletmelere, aylık bildirim altyapısını mali müşavirleriyle birlikte şimdiden kurmalarını öneririm; yükümlülük yayım tarihinde başladığı için geriye dönük hazırlık süresi yok.",
  },
  {
    kurum: "SPK",
    tarih: "3 Eylül 2026",
    eklendiTarihi: "2026-09-05",
    baslik:
      "SPK, Net Global Endüstriyel Yatırımlar'ın halka arzına onay verdi",
    ozet:
      "Sermaye Piyasası Kurulu, 3 Eylül 2026 tarihli 2026/56 sayılı haftalık bülteninde Net Global Endüstriyel Yatırımlar A.Ş.'nin halka arz başvurusunu onayladı. Şirket 25,52 TL sabit fiyatla, 62,5 milyonu sermaye artırımından, 25 milyonu mevcut ortaklardan olmak üzere toplam 87,5 milyon payı yatırımcıya sunacak; halka arz büyüklüğü yaklaşık 2,23 milyar TL, esas sermaye ise 250 milyon TL'den 312,5 milyon TL'ye çıkarılacak.",
    kaynakUrl:
      "https://www.bloomberght.com/spk-dan-bir-sirketin-halka-arzina-onay-3787282",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Halka arz onaylarının bu sıklıkta gelmesi, kurumsallaşmasını tamamlamış orta ölçekli şirketler için sermaye piyasasının aktif bir finansman kanalı olmayı sürdürdüğünü gösteriyor; büyüme aşamasındaki şirketlere bağımsız denetim ve değerleme adımlarını süreç başlamadan önce netleştirmelerini öneririm.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "3 Eylül 2026",
    eklendiTarihi: "2026-09-06",
    baslik:
      "Yatırım projelerinin finansmanında yeni bir araç: Öncelikli Finansman Belgesi getirildi",
    ozet:
      "Sanayi ve Teknoloji Bakanlığı'nın 3 Eylül 2026 tarihli, 33359 sayılı Resmî Gazete'de yayımlanan tebliğ değişikliğiyle, mevcut Teknik ve Stratejik Öncelik (TSP) Belgesi'nin yanına 'Öncelikli Finansman Belgesi' adıyla ikinci bir kanal eklendi. TSP Belgesi'nde asgari yatırım tutarı 1 milyar TL iken, yeni belgede bu eşik 100 milyon TL'ye (Ar-Ge giderleri dahil) indirildi; imalat sanayine yönelik yatırım teşvik belgesi sahibi yatırımcılar, aracı bankalara finansman başvurusu yapmadan önce Bakanlıktan bu belgeyi talep edebiliyor. Belirli teşvik programları kapsamındaki başvurular ek değerlendirme olmaksızın belgeyi alırken, diğer başvurular Bakanlığın belirlediği kriterlere göre puanlanıyor; 50 ve üzeri puan alan projeler belgeye hak kazanıyor.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/09/03/yatirim-projelerinin-stratejik-ve-teknik-degerlendirmesinde-degisiklik-tebligi/",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Asgari tutarın 1 milyar TL'den 100 milyon TL'ye inmesi, orta ölçekli ama büyüyen imalatçı yatırımcıları da bu hızlandırılmış finansman kanalının kapsamına sokuyor; mevcut teşvik belgesi olan işletmelere, banka başvurusundan önce bu belgeyi almanın süreci kısaltıp kısaltmayacağını değerlendirmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "5 Eylül 2026",
    eklendiTarihi: "2026-09-06",
    baslik:
      "İhracatta vergi, resim ve harç istisnası kapsamı reeskont kredisi kullanan tüm bankaları içerecek şekilde genişletildi",
    ozet:
      "Ticaret Bakanlığı'nın 5 Eylül 2026 tarihli, 33361 sayılı Resmî Gazete'de yayımlanan tebliğ değişikliğiyle (İhracat: 2026/3), İhracat: 2017/4 sayılı Tebliğ'deki 'TCMB'ce Türk Eximbank'a açılan kısa vadeli senet reeskont kredileri' ifadesi 'TCMB'ce Türk Eximbank'a ve diğer bankalara açılan senet reeskont kredileri' şeklinde genişletildi. Değişiklik, ihracat, transit ticaret ve döviz kazandırıcı hizmet faaliyetlerinde uygulanan vergi, resim ve harç istisnasının reeskont kredisi kullanan diğer bankaları da kapsamasını sağlıyor.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/09/05/doviz-kazandirici-islemlerde-vergi-resim-ve-harc-istisnasi-tebligi-degisikligi-2026-3/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: İhracat finansmanında Eximbank dışındaki bankalarla da reeskont kredisi kullanan ihracatçı işletmelere, bu genişlemenin banka tercihlerinde vergi/harç istisnası avantajını nasıl etkileyebileceğini mali müşavirleriyle birlikte kontrol etmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "4 Eylül 2026",
    eklendiTarihi: "2026-09-07",
    baslik:
      "Türkiye'nin hizmet ihracatı 2025'te 124,9 milyar dolara ulaştı, küresel pazar payı üç kata çıktı",
    ozet:
      "Ticaret Bakanlığı'nın açıkladığı verilere göre Türkiye'nin hizmet ihracatı 2025'te bir önceki yıla göre %6,5 artışla 124,9 milyar dolara ulaşarak rekor kırdı; hizmet ticareti fazlası %3,6 artışla 63 milyar dolara çıkarak Türkiye'yi bu alanda dünyada 6. sıraya taşıdı. Türkiye'nin küresel hizmet ihracatındaki payı 2002'de %0,89 iken 2025'te %1,29'a yükseldi; telekomünikasyon, bilgisayar ve bilgi hizmetleri alanı yıllık %25,3 ile en hızlı büyüyen kalem oldu.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/turkiye-hizmetler-sektorunde-kuresel-pazarlardaki-agirligini-her-gecen-gun-artiriyor",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Telekomünikasyon, bilgisayar ve bilgi hizmetleri kalemindeki hızlı büyüme, yazılım ve dijital hizmet ihracatı yapan şirketler için hizmet ihracatının artık mal ihracatı kadar ciddi bir büyüme alanı olduğunu gösteriyor; bu alanda faaliyet gösteren işletmelere e-Turquality gibi hizmet sektörüne özel destekleri değerlendirmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "4 Eylül 2026 (Zirve 3-5 Eylül 2026'da düzenlendi)",
    eklendiTarihi: "2026-09-07",
    baslik:
      "İstanbul Küresel E-İhracat Zirvesi'nde yıl sonu hedefi 6 milyar dolar e-ihracat olarak açıklandı",
    ozet:
      "Ticaret Bakanlığı himayesinde, TİM organizasyonunda ve ETİD iş birliğinde 3-5 Eylül 2026'da İstanbul'da düzenlenen Küresel E-İhracat Zirvesi'nin (IGEXX) açılışında konuşan Ticaret Bakanı Ömer Bolat, yıl sonunda 6 milyar dolarlık e-ihracat rakamına ulaşmayı hedeflediklerini açıkladı. Bolat, yıllık e-ihracatı 10 bin doları aşan firma sayısının 2022'de 8.132'den 2025 sonunda 11.420'ye yükseldiğini, e-ticaretin toplam iç ticaret içindeki payının yaklaşık %19,3'e, GSYH içindeki payının ise yaklaşık %7'ye ulaştığını belirtti.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakani-omer-bolat-istanbul-kuresel-e-ihracat-zirvesinin-acilisinda-konustu",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Yıllık e-ihracatı 10 bin doları aşan firma sayısındaki artış hızının, toplam e-ticaret hacmindeki büyümenin gerisinde kaldığını görüyorum; e-ihracata henüz başlamamış KOBİ'lere, 6 milyar dolarlık hedefin büyük kısmının hâlihazırda ihracat yapan az sayıda firmadan değil, yeni katılan işletmelerden gelmesi beklendiği için bu pencereyi değerlendirmelerini öneririm.",
  },
  {
    kurum: "KOSGEB",
    tarih: "7 Eylül 2026",
    eklendiTarihi: "2026-09-08",
    baslik:
      "KOSGEB Küresel Rekabetçilik Destek Programı'nın 2026 yılı 1. başvuru dönemi açıldı",
    ozet:
      "KOSGEB, KOBİ'lerin küresel pazarlarda rekabet gücünü, yenilikçi ürün geliştirme ve ticarileştirme kapasitesini artırmayı hedefleyen Küresel Rekabetçilik Destek Programı'nın 2026 yılı ilk başvuru dönemini 7 Eylül 2026'da açtı. Program kapsamında işletmelere 30-75 milyon TL arasında kredi, 20 puanlık geri ödemesiz finansman desteği ve Kredi Garanti Fonu kefaleti sağlanıyor; başvurular 30 Eylül 2026'ya kadar KOBİ Bilgi Sistemi üzerinden alınıyor.",
    kaynakUrl:
      "https://www.kosgeb.gov.tr/site/tr/genel/detay/9476/kobilerin-kuresel-rekabet-gucunu-artiracak-destek-programina-basvurular-basladi",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: 75 milyon TL'lik üst limit ve 20 puanlık geri ödemesiz kısım, özellikle hızlı büyüyen veya ihracat performansı yüksek KOBİ'ler için ciddi bir fırsat; başvuru penceresi kısa olduğundan (30 Eylül) uygunluk kriterlerini ve proje dosyasını vakit kaybetmeden netleştirmelerini öneririm.",
  },
  {
    kurum: "TÜBİTAK",
    tarih: "4 Eylül 2026",
    eklendiTarihi: "2026-09-08",
    baslik:
      "TÜBİTAK 1501 Sanayi Ar-Ge Projeleri Destekleme Programı 2026 yılı 1. çağrısının sonuçları açıklandı",
    ozet:
      "TÜBİTAK, sanayi kuruluşlarının Ar-Ge nitelikli yenilikçi projelerini desteklediği 1501 Sanayi Ar-Ge Projeleri Destekleme Programı'nın 2026 yılı birinci çağrısına ilişkin değerlendirme süreçlerini tamamlayarak sonuçları 4 Eylül 2026'da açıkladı. Başvuru sahibi kuruluşlar projelerinin durumunu TEYDEB Proje Değerlendirme İzleme Sistemi (PRODİS) üzerinden görüntüleyebiliyor.",
    kaynakUrl:
      "https://tubitak.gov.tr/tr/duyuru/1501-sanayi-ar-ge-projeleri-destekleme-programi-2026-yili-1-cagrisi-sonuclari-aciklandi",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: TÜBİTAK genellikle değerlendirme raporunda somut ret gerekçesi paylaşıyor; ilk çağrıda olumsuz sonuç alan işletmelere projeyi bir kenara bırakmak yerine bu gerekçeleri dikkate alarak yılın ikinci çağrısına revize bir başvuruyla yeniden girmelerini öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "3 Eylül 2026",
    eklendiTarihi: "2026-09-10",
    baslik:
      "TÜİK Ağustos 2026 enflasyon verilerini açıkladı: Yıllık TÜFE yüzde 31,51'e geriledi",
    ozet:
      "Türkiye İstatistik Kurumu'nun 3 Eylül 2026'da açıkladığı verilere göre tüketici fiyatları ağustosta aylık yüzde 1,84, yıllık bazda yüzde 31,51 arttı; yıllık enflasyon bir önceki aya göre 0,24 puan geriledi. Eğitim yüzde 53,44, konut-su-elektrik-gaz grubu yüzde 39,77 ve ulaştırma yüzde 35,08 ile en yüksek yıllık artış gösteren harcama gruplarından oldu.",
    kaynakUrl:
      "https://tr.euronews.com/business/2026/09/03/yillik-enflasyon-agustosta-tuike-gore-yuzde-3151-enaga-gore-yuzde-4903",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Enflasyondaki yavaşlama kademeli ilerliyor, ama eğitim ve konut gibi kalemlerdeki yüksek artış KOBİ'lerin maliyet ve fiyatlama planlarını hâlâ zorluyor. İşletmelere yıl sonu bütçe ve fiyat revizyonlarını tek bir genel enflasyon rakamı yerine kendi girdi kalemlerindeki fiili artışlara göre yapmalarını öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "31 Ağustos 2026 (Temmuz 2026 verileri)",
    eklendiTarihi: "2026-09-10",
    baslik:
      "TÜİK Temmuz 2026 işgücü istatistiklerini açıkladı: İşsizlik oranı yüzde 8,1'e yükseldi",
    ozet:
      "Türkiye İstatistik Kurumu'nun açıkladığı verilere göre mevsim etkisinden arındırılmış işsizlik oranı temmuzda bir önceki aya göre 0,5 puan artışla yüzde 8,1'e yükseldi; işsiz sayısı 150 bin kişi artarak 2 milyon 860 bine ulaştı. İstihdam edilenlerin sayısı aynı dönemde 388 bin kişi azalarak 32 milyon 362 bine geriledi, istihdam oranı ise yüzde 48,3'e düştü.",
    kaynakUrl:
      "https://www.takvim.com.tr/ekonomi/2026/08/31/tuik-temmuz-2026-issizlik-oranini-acikladi",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: İstihdamdaki aylık gerileme, özellikle sezonluk işletmelerde yeni işe alım ve prim planlamasını gözden geçirmek için bir uyarı niteliğinde. İşveren maliyetlerini iyileştirebilecek SGK teşviklerini bu dönemde tekrar değerlendirmelerini öneririm.",
  },
  {
    kurum: "TCMB",
    tarih: "10 Eylül 2026",
    eklendiTarihi: "2026-09-11",
    baslik:
      "TCMB Eylül 2026 PPK toplantısında politika faizini yüzde 37'de sabit tuttu",
    ozet:
      "Türkiye Cumhuriyet Merkez Bankası Para Politikası Kurulu, 10 Eylül 2026 tarihli toplantısında bir hafta vadeli repo ihale faiz oranını (politika faizi) yüzde 37 seviyesinde sabit tuttu; gecelik borç verme faizi yüzde 40, borçlanma faizi ise yüzde 35,5 olarak korundu. Kurul, fiyat istikrarı sağlanana kadar sürdürülecek sıkı para politikası duruşunun talep, kur ve beklenti kanalları üzerinden dezenflasyon sürecini güçlendireceğini; enflasyon görünümünde belirgin ve kalıcı bir bozulma olması halinde duruşun sıkılaştırılacağını yineledi.",
    kaynakUrl:
      "https://tr.euronews.com/business/2026/09/10/merkez-bankasi-politika-faizini-yuzde-37de-sabit-tuttu",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Faizin art arda altıncı toplantıda aynı seviyede kalması, kredi maliyeti planlaması açısından bir miktar öngörülebilirlik sağlıyor. Faiz indirimi beklentisiyle yatırım veya finansman kararını erteleyen KOBİ'lere, mevcut sıkı duruşun en azından ekim toplantısına kadar süreceğini dikkate alarak planlarını buna göre yapmalarını öneririm.",
  },
  {
    kurum: "İSO",
    tarih: "1 Eylül 2026 (Ağustos 2026 verileri)",
    eklendiTarihi: "2026-09-11",
    baslik:
      "İSO Türkiye İmalat PMI ağustosta 48,1'e yükseldi, sektördeki daralma üçüncü ayında hız kesti",
    ozet:
      "İstanbul Sanayi Odası'nın S&P Global iş birliğiyle hazırladığı Türkiye İmalat PMI endeksi, ağustosta temmuzdaki 47,7 seviyesinden 48,1'e yükselerek son üç ayın en yüksek değerine ulaştı; endeks 50 eşik değerinin altında kalmaya devam ederek sektördeki daralmanın sürdüğünü, ancak hızının yavaşladığını gösterdi. Yeni siparişler ve ihracat siparişleri ağustosta da geriledi, imalatçılar üretimlerini üst üste üçüncü ay azalttı; yakıt ve hammadde fiyatlarındaki artış nedeniyle girdi maliyeti enflasyonu son üç ayın en yüksek seviyesine çıktı.",
    kaynakUrl:
      "https://www.dunya.com/ekonomik-veriler/imalatta-toparlanma-isareti-pmida-uc-ayin-en-yuksek-seviyesi-haberi-838310",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Endeksin hâlâ 50'nin altında olması imalat sektöründeki daralmanın sürdüğünü gösteriyor; girdi maliyetlerindeki artış da eklenince, üretim yapan KOBİ'lere fiyatlama ve stok kararlarını yalnızca talep beklentisine değil, maliyet trendine göre de gözden geçirmelerini öneririm.",
  },
  {
    kurum: "TCMB",
    tarih: "11 Eylül 2026 (Temmuz 2026 verileri)",
    eklendiTarihi: "2026-09-12",
    baslik:
      "TCMB'nin Temmuz 2026 ödemeler dengesi verileri: Cari işlemler hesabı 8 ay sonra fazla verdi",
    ozet:
      "Türkiye Cumhuriyet Merkez Bankası'nın 11 Eylül 2026'da açıkladığı ödemeler dengesi verilerine göre cari işlemler hesabı temmuz ayında 36 milyon dolar fazla vererek 8 aylık aradan sonra ilk kez artıya döndü. 12 aylık kümülatif cari açık 40,7 milyar dolara, dış ticaret açığı ise 77,2 milyar dolara ulaşırken, altın ve enerji hariç yıllıklandırılmış cari denge 27,8 milyar dolar fazla verdi; hizmetler dengesi yıllık bazda 63,5 milyar dolar fazla kaydetti.",
    kaynakUrl: "https://www.aa.com.tr/tr/ekonomi/odemeler-dengesi-verileri-aciklandi/4053983",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Tek aylık fazla, yılın genelindeki 40,7 milyar dolarlık kümülatif açığı tersine çevirmiyor; asıl dikkat çeken nokta hizmet gelirlerinin (özellikle turizm) cari dengeyi ne kadar güçlü desteklediği. İhracatçı ve ithalatçı işletmelere döviz ve finansman planlarını tek bir aylık veriye değil 12 aylık trende bakarak yapmalarını öneririm.",
  },
  {
    kurum: "SPK",
    tarih: "8 Eylül 2026 (11 Eylül 2026'da yürürlüğe girdi)",
    eklendiTarihi: "2026-09-12",
    baslik:
      "SPK, borsada pay sahipliği bildirim eşiğini yüzde 3'e düşürdü, fiili dolaşım oranını yeniden tanımladı",
    ozet:
      "Sermaye Piyasası Kurulu'nun 8 Eylül 2026 tarihli kararıyla, Borsa İstanbul'da işlem gören şirketlerde pay veya oy hakkı sahipliğine ilişkin bildirim yükümlülüğü eşiği yüzde 5'ten yüzde 3'e düşürüldü. Aynı kararla fiili dolaşımdaki pay oranı; kamu payı, hazine/geri alınan paylar, yönetim kurulu ve üst düzey yönetim payları ile yurt dışı piyasalarda işlem gören paylar hariç tutularak yeniden tanımlandı. Yeni eşik ve fiili dolaşım verileri 11 Eylül 2026'dan itibaren Merkezi Kayıt Kuruluşu tarafından günlük olarak hesaplanıp kamuya açıklanmaya başlandı.",
    kaynakUrl:
      "https://www.aa.com.tr/tr/ekonomi/spk-fiili-dolasim-orani-ve-pay-sahipligine-iliskin-kararlarini-acikladi/4051494",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Bildirim eşiğinin yüzde 3'e inmesi, halka açık şirketlerde pay yoğunlaşmasının artık çok daha erken aşamada görünür hale geleceği anlamına geliyor; halka açık olan veya halka açılmayı planlayan şirketlere ortaklık yapısı takibini bu yeni eşiğe göre gözden geçirmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "19 Ağustos 2026 (program 22-24 Eylül 2026'da düzenlenecek)",
    eklendiTarihi: "2026-09-12",
    baslik:
      "Ticaret Bakanlığı'ndan KOBİ'lere ücretsiz 'İhracat Süreçleri ve Devlet Destekleri' eğitim programı",
    ozet:
      "Ticaret Bakanlığı, ihracata yeni başlayacak veya mevcut faaliyetini büyütmek isteyen işletmeler için 22-23-24 Eylül 2026 tarihlerinde çevrimiçi 'İhracat Süreçleri ve Devlet Destekleri Eğitim Programı' düzenleyecek. Katılım ücretsiz olup başvurular egitimbasvuru.ticaret.gov.tr üzerinden 21 Eylül 2026'ya kadar alınıyor; program sonunda yapılacak on soruluk sınavda en az yüzde 50 başarı gösterenlere dijital başarı sertifikası veriliyor.",
    kaynakUrl:
      "https://ticaret.gov.tr/duyurular/ticaret-bakanligi-ihracat-surecleri-ve-devlet-destekleri-egitim-programi-22-23-24-eylul-2026",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: İhracata yeni başlayacak KOBİ'lere, ücretli bir danışmanlık sürecine girmeden önce bu tür ücretsiz kamu eğitimlerini bir ön hazırlık adımı olarak değerlendirmelerini öneririm; temel süreç ve destek mekanizmalarını buradan öğrenmek sonraki adımları daha isabetli kılabilir.",
  },
  {
    kurum: "TÜİK",
    tarih: "31 Ağustos 2026 (2026 yılı 2. çeyrek verileri)",
    eklendiTarihi: "2026-09-13",
    baslik:
      "Türkiye ekonomisi 2026 yılının ikinci çeyreğinde yıllık bazda yüzde 2,3 büyüdü",
    ozet:
      "Türkiye İstatistik Kurumu verilerine göre gayrisafi yurt içi hasıla, 2026 yılının ikinci çeyreğinde bir önceki yılın aynı dönemine göre yüzde 2,3 arttı. Mevsim ve takvim etkilerinden arındırılmış GSYH bir önceki çeyreğe göre yüzde 1,1 yükselirken, sanayi sektörü yüzde 2,4, tarım sektörü yüzde 13,3 büyüdü; özel tüketim harcamaları yüzde 3,5 artarken kamu tüketim harcaması yüzde 1,8 geriledi.",
    kaynakUrl: "https://www.sbb.gov.tr/2026-yili-2-ceyrek-buyume-verileri/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Büyümenin sabit sermaye yatırımlarından çok özel tüketimden gelmesi dikkat çekici. Yatırım kararını erteleyen KOBİ'lere, bu tabloyu tek başına bir sinyal olarak değil kendi sektörlerindeki talep ve maliyet verileriyle birlikte değerlendirmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "7 Eylül 2026",
    eklendiTarihi: "2026-09-13",
    baslik:
      "Ticaret Bakanlığı, kadın kooperatiflerinin e-ticarete erişimi için beş platformla protokol imzaladı",
    ozet:
      "Ticaret Bakanlığı, 2025-2029 Türkiye Kooperatifçilik Stratejisi ve Eylem Planı kapsamında beş e-ticaret aracı hizmet sağlayıcısıyla kadın kooperatiflerini e-ticaret yoluyla destekleme protokolü imzaladı. Protokole göre çoğunluk üyesi kadın olan kooperatifler platformlara ücretsiz üye olabilecek, satışlarda ilk 6 ay komisyon alınmayacak, sonraki 4,5 yıl boyunca ise komisyon oranı yüzde 1 olarak uygulanacak; kooperatif ürünleri ayrıca platformların ana sayfa ve kampanya alanlarında öne çıkarılacak.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/kadin-kooperatiflerine-e-ticarette-guclu-destek",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Tedarikçisi veya iş ortağı arasında kadın kooperatifi bulunan işletmelere, bu protokolü kooperatifle paylaşıp düşük komisyonlu dönemi ürün çeşitliliğini ve görünürlüğü artırmak için değerlendirmelerini öneririm; fırsat penceresi özellikle ilk 6 aylık komisyonsuz dönemde daha avantajlı.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "Ağustos 2026 (2026 yılı ilk 8 ay verileri)",
    eklendiTarihi: "2026-09-13",
    baslik:
      "Ticaret Bakanlığı'nın 2026 yılı ilk 8 aylık piyasa denetim bilançosu açıklandı: 2,24 milyar TL idari para cezası",
    ozet:
      "Ticaret Bakanlığı, 2026 yılının ilk sekiz ayında yaklaşık 322 bin firma ve 39,2 milyon ürünü denetlediğini, bu kapsamda toplam 2,24 milyar TL idari para cezası uygulandığını açıkladı. Denetimler fahiş fiyat, stokçuluk, otomotiv, gayrimenkul, kuyumculuk ve haksız ticari uygulamalar ile ön ödemeli konut satışı, abonelik ve mesafeli satış sözleşmeleri gibi tüketici sözleşmelerini kapsadı; yalnızca ağustos ayında 39.758 işletme denetlenerek 8.951 işletmeye toplam 366,6 milyon TL ceza kesildi.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakanliginin-2026-yili-agustos-ayi-itibariyla-piyasa-denetim-bilancosu-belli-oldu",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Denetim hacminin bu kadar geniş olması, fiyatlandırma ve sözleşme metinlerini yalnızca satış anında değil düzenli aralıklarla gözden geçirmeyi gerektiriyor. Özellikle abonelik ve mesafeli satış sözleşmesiyle çalışan işletmelere sözleşme şablonlarını güncel mevzuata göre bir kez daha kontrol etmelerini öneririm.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "31 Ağustos 2026",
    eklendiTarihi: "2026-09-14",
    baslik:
      "Türkiye Yapay Zekâ Eylem Planı kapsamında 'Herkes İçin GPU Programı' duyuruldu",
    ozet:
      "Sanayi ve Teknoloji Bakanlığı ile Siber Güvenlik Başkanlığı, Ulusal Yapay Zeka Araştırma Kaynağı Programı olarak da adlandırılan 'Herkes İçin GPU Programı'nı duyurdu. Program; akredite yerli veri merkezleri, TÜBİTAK ULAKBİM (TRUBA) ve Ulusal Hesaplama Portföyü kapasitesini tek çatı altında birleştirerek girişimlere, KOBİ'lere ve araştırmacılara GPU-saat kredisi üzerinden hesaplama gücü sunmayı hedefliyor. İlk aşamada yılda en az 2 milyon GPU-saat kredi tahsis edilmesi ve bunun en az yüzde 40'ının teknogirişimlere ayrılması, 2028 sonuna kadar kapasitenin 20 milyon GPU-saate çıkarılması öngörülüyor; programın ilk çağrısının yaklaşık 6 ay içinde açılması planlanıyor.",
    kaynakUrl:
      "https://www.aa.com.tr/tr/ekonomi/yapay-zekanin-islem-gucu-kobi-ve-girisimlere-herkes-icin-gpu-ile-acilacak/4042291",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Program henüz başvuruya açılmadı, ilk çağrı takvimi netleşmedi. Yapay zekâ altyapısına yatırım planlayan KOBİ'lere, GPU maliyetini şimdiden bütçelemek yerine bu programın başvuru koşullarının netleşmesini takip etmelerini öneririm.",
  },
  {
    kurum: "KOSGEB",
    tarih: "7 Eylül 2026",
    eklendiTarihi: "2026-09-14",
    baslik:
      "KOSGEB Küresel Rekabetçilik Destek Programı'nda yeni başvuru dönemi açıldı",
    ozet:
      "KOSGEB, yenilikçi ürün geliştirme ve ticarileştirme kapasitesini artırmayı hedefleyen Küresel Rekabetçilik Destek Programı'nın yeni başvuru dönemini 7 Eylül 2026'da açtı. Program kapsamında hızlı büyüyen veya yüksek teknolojili, ihracat performansı kriterlerini karşılayan işletmelere 30-75 milyon TL arasında kredi ve 20 puanlık geri ödemesiz finansman desteği sağlanıyor; başvurular KOBİ Bilgi Sistemi üzerinden 30 Eylül 2026'ya kadar alınıyor.",
    kaynakUrl:
      "https://www.kosgeb.gov.tr/site/tr/genel/detay/9476/kobilerin-kuresel-rekabet-gucunu-artiracak-destek-programina-basvurular-basladi",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Kredi alt limitinin 30 milyon TL olması, bu programı küçük ölçekli işletmelerden çok belirli bir büyüklüğe ulaşmış, ihracat performansı olan KOBİ'ler için anlamlı kılıyor; başvuru öncesi ihracat kriterini karşılayıp karşılamadığınızı netleştirmenizi öneririm. Son başvuru 30 Eylül, süre kısa.",
  },
  {
    kurum: "TCMB",
    tarih: "10 Eylül 2026",
    eklendiTarihi: "2026-09-14",
    baslik:
      "TCMB politika faizini yüzde 37'de sabit tuttu",
    ozet:
      "Türkiye Cumhuriyet Merkez Bankası Para Politikası Kurulu, 10 Eylül 2026 tarihli toplantısında bir hafta vadeli repo faizini (politika faizi) yüzde 37'de sabit tuttu; gecelik borç verme faizi yüzde 40, borçlanma faizi ise yüzde 35,5 olarak korundu. Kurul, son dönem enflasyon gerçekleşmeleri ve öncü göstergelerin enflasyonun ana eğiliminin gerilediğine işaret ettiğini, ancak jeopolitik gelişmelerle yüksek seyreden enerji fiyatlarının yukarı yönlü risk oluşturduğunu belirterek fiyat istikrarı sağlanana kadar sıkı para politikası duruşunun sürdürüleceğini açıkladı.",
    kaynakUrl:
      "https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Duyurular/Basin/2026/DUY2026-38",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Faizin sabit kalması, kredi kullanmayı planlayan KOBİ'ler için finansman maliyetinde kısa vadede belirgin bir rahatlama beklememek gerektiği anlamına geliyor; nakit akışı ve yatırım planlarını 'faiz yakında düşer' varsayımına göre değil mevcut seviyeye göre kurmalarını öneririm.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "13 Eylül 2026",
    eklendiTarihi: "2026-09-15",
    baslik:
      "Sanayi ve Teknoloji Bakanlığı'ndan yarı iletken üretimine 5 milyar dolarlık HIT-Çip Çağrısı",
    ozet:
      "Sanayi ve Teknoloji Bakanlığı, HIT-30 Yüksek Teknoloji Yatırım Programı kapsamında HIT-Çip Çağrısı'nı 13 Eylül 2026'da kamuoyuna duyurdu. Çağrı; kimlik, pasaport ve endüstriyel uygulamalarda kullanılan çiplerin yurt içinde üretilmesini hedefliyor, 65 nanometre ve üzeri teknolojiyle yılda en az 1 milyon çip üretim kapasitesi kurulmasını amaçlıyor; külçe (ingot), wafer, test ve paketleme dahil değer zincirinin tamamını kapsayan yatırımlara toplam 5 milyar dolarlık destek bütçesi ayrıldı.",
    kaynakUrl: "https://hit30.sanayi.gov.tr/cagrilar",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: HIT-Çip Çağrısı bütçe büyüklüğü ve teknoloji eşiği itibarıyla esas olarak büyük ölçekli, sermaye yoğun yatırımcılara yönelik. Yarı iletken değer zincirinde tedarikçi veya alt yüklenici olmayı planlayan KOBİ'lere, bu ekosistemin oluşma sürecini şimdiden yakından takip etmelerini öneririm.",
  },
  {
    kurum: "TÜBİTAK",
    tarih: "11 Eylül 2026",
    eklendiTarihi: "2026-09-15",
    baslik: "TÜBİTAK BiGG Yatırım Programı'nın 2026 yılı 2. çağrısı açıldı",
    ozet:
      "TÜBİTAK, Türkiye'nin ilk yatırım tabanlı girişimcilik destek programı olan BiGG Yatırım Programı'nın 2026 yılı ikinci çağrısını 11 Eylül 2026'da duyurdu. Aşama 1 hızlandırma sürecini tamamlayıp Mükemmeliyet Mührü alan girişimlere yüzde 3 hisse karşılığında 1.350.000 TL yatırım yapılıyor; en yüksek puanlı üç girişim ise GCIP kapsamında yüzde 5 hisse karşılığında 2.250.000 TL'ye kadar yatırım alabiliyor. Başvurular 30 Eylül 2026'ya, belge sunumu ise 7 Ekim 2026'ya kadar sürüyor.",
    kaynakUrl:
      "https://tubitak.gov.tr/tr/duyuru/turkiyenin-ilk-yatirim-tabanli-girisimcilik-destek-programi-olan-bigg-yatirim-programinin-2026-2-cagrisi-acildi",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Hisse karşılığı yatırım modeli, girişimcinin şirket değerlemesini erken aşamada üçüncü bir tarafla müzakere etmesini gerektiriyor; başvuru öncesi güncel şirket değerlemesini ve hisse devri sonrası ortaklık yapısını bir danışmanla birlikte netleştirmelerini öneririm.",
  },
  {
    kurum: "KVKK",
    tarih: "10 Ağustos 2026 (Eylül 2026'da karar özeti yayımlandı)",
    eklendiTarihi: "2026-09-15",
    baslik:
      "KVKK, izinsiz reklam SMS'i gönderen ve arama yapan tasarruf finansman şirketine 1 milyon TL ceza verdi",
    ozet:
      "Kişisel Verileri Koruma Kurulu'nun 10 Ağustos 2026 tarihli ve 2026/1183 sayılı karar özetine göre, bir tasarruf finansman şirketi üçüncü bir kişiden 'marka elçisi' programı üzerinden temin ettiği cep telefonu numarasına, hiçbir veri işleme şartına dayanmadan reklam içerikli SMS gönderip arama yaptığı için 1.000.000 TL idari para cezasına çarptırıldı. Kurul, numaranın üçüncü taraftan elde edilmesinden aramanın kaydedilmesine kadar sürecin hiçbir aşamasında geçerli bir açık rıza veya başka bir hukuki sebep gösterilemediğini tespit etti.",
    kaynakUrl:
      "https://www.kvkk.gov.tr/Icerik/8896/kisisel-verileri-koruma-kurulunun-yeni-yayinlanan-karar-ozetleri",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Referans/tavsiye programı veya üçüncü taraf listeleriyle SMS ya da arama tabanlı pazarlama yapan işletmelere, her bir numaranın hangi hukuki sebeple ve ne zaman alındığını belgelemelerini öneririm; bu karardaki ceza tek bir mesajdan değil, sürecin tamamındaki rıza eksikliğinden doğdu.",
  },
  {
    kurum: "TCMB",
    tarih: "11 Eylül 2026",
    eklendiTarihi: "2026-09-16",
    baslik:
      "TCMB Eylül 2026 Piyasa Katılımcıları Anketi: yıl sonu enflasyon beklentisi yüzde 29,61'e yükseldi",
    ozet:
      "Türkiye Cumhuriyet Merkez Bankası'nın 7-9 Eylül 2026'da 67 katılımcıyla gerçekleştirdiği Piyasa Katılımcıları Anketi'ne göre cari yıl sonu TÜFE beklentisi yüzde 29,43'ten yüzde 29,61'e yükseldi, 12 ay sonrası enflasyon beklentisi ise yüzde 23,70 olarak açıklandı. Katılımcıların yıl sonu dolar/TL beklentisi 51,57 TL'ye gerilerken, 2026 büyüme beklentisi yüzde 3,1'den yüzde 3,0'a indi.",
    kaynakUrl:
      "https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Istatistikler/Egilim+Anketleri/Piyasa+Katilimcilari+Anketi/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Enflasyon beklentisindeki hafif yükseliş ile büyüme beklentisindeki hafif gerileme aynı ankette birlikte görülüyor. İşletmelere yıl sonu bütçe çalışmalarında tek bir senaryo yerine bu iki eğilimi birlikte dikkate almalarını öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "15 Eylül 2026",
    eklendiTarihi: "2026-09-16",
    baslik:
      "Ticaret Bakanı Bolat: Türkiye'de e-ticaret hacmi 2025'te 4,5 trilyon TL'ye ulaştı",
    ozet:
      "Ticaret Bakanı Ömer Bolat, İstanbul'da düzenlenen E-Ticaret ve Perakende Zirvesi'nde ETBİS verilerine dayanarak Türkiye'nin e-ticaret hacminin 2025'te bir önceki yıla göre yüzde 52,2 artışla 4,5 trilyon TL'ye (115,5 milyar dolar) ulaştığını açıkladı. E-ticaret faaliyetinde bulunan işletme sayısı 2019'da 64 bin iken 2025 sonunda 634 bine çıktı, işlem sayısı ise aynı dönemde 1,36 milyardan yaklaşık 6 milyara yükseldi.",
    kaynakUrl:
      "https://www.ekonomim.com/ekonomi/ticaret-bakani-bolat-turkiyede-e-ticaret-hacmi-45-trilyon-tlyi-asti-haberi-918384",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: İşletme sayısındaki on kata yakın artış, e-ticaretin artık yalnızca büyük oyunculara özgü bir kanal olmadığını gösteriyor. Henüz online satışa başlamamış KOBİ'lere, bu büyümenin hâlâ sürdüğünü ve pazara giriş maliyetinin önceki yıllara göre göreli olarak düştüğünü hatırlatmak isterim.",
  },
  {
    kurum: "Türk Eximbank",
    tarih: "21 Ağustos 2026",
    eklendiTarihi: "2026-09-16",
    baslik:
      "Türk Eximbank 39. yılında 2026 hedefini 59 milyar dolarlık ihracat desteği olarak açıkladı",
    ozet:
      "Ticaret Bakanlığı, Türk Eximbank'ın kuruluşunun 39. yıl dönümü vesilesiyle yaptığı açıklamada, bankanın 2026 yılında ihracatçılara toplam 59 milyar dolarlık kredi ve sigorta/garanti desteği sağlamayı hedeflediğini duyurdu. Bankanın yaklaşık 20 bin müşterisinin yüzde 83'ünü KOBİ'ler oluştururken, kullandırılan ihracat kredilerinin yüzde 47'si yüksek ve orta yüksek teknolojili ürünlerin ihracatına yönelik oldu.",
    kaynakUrl:
      "https://www.ekonomim.com/ekonomi/turk-eximbank-ihracatcilara-59-milyar-dolar-destek-verecek-haberi-913533",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Müşteri portföyünün büyük çoğunluğunun KOBİ olması, Eximbank kredi ve sigorta ürünlerinin sadece büyük ihracatçılara değil orta ve küçük ölçekli ihracatçılara da açık olduğunu gösteriyor. İhracata yeni başlayan işletmelere alacak sigortası ve kısa vadeli ihracat kredisi seçeneklerini bankayla birlikte değerlendirmelerini öneririm.",
  },
  {
    kurum: "Hazine ve Maliye Bakanlığı",
    tarih: "5 Eylül 2026",
    eklendiTarihi: "2026-09-18",
    baslik:
      "İhracat reeskont kredilerinde BSMV istisnası uzun vadeli kredileri de kapsayacak şekilde genişletildi",
    ozet:
      "5 Eylül 2026 tarihli ve 33361 sayılı Resmî Gazete'de yayımlanan 11723 sayılı Cumhurbaşkanı Kararı ile ihracat, transit ticaret, döviz kazandırıcı hizmet ve faaliyetlere ilişkin vergi, resim ve harç istisnası düzenlemesinde değişikliğe gidildi. Karar ile ticari bankalarca kullandırılan reeskont kredilerinde uygulanan Banka ve Sigorta Muameleleri Vergisi istisnasının kapsamı, mevcut kısa vadeli kredilerin yanı sıra Türk Eximbank ve ticari bankalarca kullandırılan uzun vadeli reeskont kredilerini de içerecek şekilde genişletildi.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/09/05/reeskont-kredilerinde-bsmv-istisnasi-genisletildi/",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Uzun vadeli reeskont kredisi kullanan veya kullanmayı planlayan ihracatçı firmalara, bankalarıyla birlikte bu istisnanın kredi maliyetine ne kadar yansıdığını teyit etmelerini öneririm; önceki uygulamada yalnızca kısa vadeli krediyle sınırlı olan avantaj artık daha geniş bir finansman yelpazesine yayılıyor.",
  },
  {
    kurum: "TÜBİTAK",
    tarih: "17 Eylül 2026",
    eklendiTarihi: "2026-09-18",
    baslik:
      "TÜBİTAK 1711 Yapay Zekâ Ekosistem 2026 Çağrısı'nda son başvuru tarihi 2 Ekim'e uzatıldı",
    ozet:
      "TÜBİTAK, 15 Haziran 2026'da açtığı 1711 Yapay Zekâ Ekosistem 2026 Yılı Çağrısı'nda son başvuru tarihini, konsorsiyum oluşturma süreçlerinin devam etmesi ve sektörden gelen taleplerin artması gerekçesiyle 2 Ekim 2026 saat 23.59'a uzattı; ön kayıt işlemlerinin ise 28 Eylül 2026 saat 23.59'a kadar tamamlanması gerekiyor. Program, yapay zekâ çözümüne ihtiyaç duyan bir şirketin en az bir teknoloji sağlayıcı şirket ve bu alanda deneyimli bir üniversite araştırma merkezi veya kamu araştırma enstitüsüyle konsorsiyum kurmasını şart koşuyor.",
    kaynakUrl:
      "https://tubitak.gov.tr/tr/destekler/destek/sanayi/ulusal-destek-programlari/cagri-1711-yapay-zeka-ekosistem-2026-yili-cagrisi-acildi",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Süre uzatımı, teknoloji sağlayıcı bir şirket ile uygun bir üniversite veya kamu araştırma merkezi bulup henüz konsorsiyum kuramamış işletmelere ek bir fırsat penceresi açıyor. Yapay zekâ çözümüne ihtiyaç duyan şirketlere bu süreyi konsorsiyum ortaklarını netleştirmek için değerlendirmelerini öneririm.",
  },
  {
    kurum: "SPK",
    tarih: "3 Eylül 2026 (halka arz 9-11 Eylül 2026'da gerçekleşti)",
    eklendiTarihi: "2026-09-18",
    baslik:
      "SPK, Net Global Endüstriyel Yatırımlar'ın halka arzına onay verdi: yaklaşık 2,2 milyar TL büyüklüğünde arz",
    ozet:
      "Sermaye Piyasası Kurulu'nun 3 Eylül 2026 tarihli ve 2026/56 sayılı haftalık bülteninde, Net Global Endüstriyel Yatırımlar A.Ş.'nin halka arzına onay verildiği açıklandı. Şirketin 250 milyon TL olan sermayesi 62,5 milyon TL'lik artırımla 312,5 milyon TL'ye çıkarılırken, pay başına 25,52 TL sabit fiyattan toplam 87,5 milyon payın satışa sunulmasıyla halka arz büyüklüğü yaklaşık 2,23 milyar TL'ye ulaştı; talep toplama 9-11 Eylül 2026 tarihlerinde gerçekleştirildi.",
    kaynakUrl:
      "https://www.bloomberght.com/spk-dan-bir-sirketin-halka-arzina-onay-3787282",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Sanayi ve üretim odaklı orta ölçekli şirketlerin de halka arz yoluyla kaynak yaratabildiğini gösteren bir örnek daha. Büyüme aşamasındaki üretim şirketlerine, halka arzı bir finansman seçeneği olarak değerlendirmeden önce bağımsız denetim ve kurumsal yönetim altyapılarını gözden geçirmelerini öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "10 Eylül 2026 (2026 yılı Temmuz verileri)",
    eklendiTarihi: "2026-09-19",
    baslik:
      "TÜİK: Sanayi üretimi temmuzda yıllık yüzde 0,3, aylık yüzde 1 geriledi",
    ozet:
      "Türkiye İstatistik Kurumu'nun 10 Eylül 2026'da açıkladığı verilere göre sanayi üretim endeksi temmuzda yıllık bazda yüzde 0,3, bir önceki aya göre ise yüzde 1 azaldı. Madencilik ve taş ocakçılığı endeksi yıllık yüzde 3,8, elektrik-gaz-buhar üretimi ve dağıtımı endeksi yüzde 5,6 gerilerken, imalat sanayi endeksi yıllık bazda yüzde 0,3 arttı.",
    kaynakUrl:
      "https://www.cumhuriyet.com.tr/ekonomi/sanayi-uretimi-temmuzda-geriledi-tuik-verileri-aciklandi-2536357",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Genel endeksteki gerilemeye karşın imalat sanayinin hafif de olsa artıda kalması dikkat çekici. Üretim planlaması yapan işletmelere genel başlığa değil, kendi alt sektörlerindeki (madencilik, imalat, enerji) ayrışan tabloya bakarak karar vermelerini öneririm.",
  },
  {
    kurum: "TOBB",
    tarih: "18 Eylül 2026 (2026 yılı ilk 8 ay verileri)",
    eklendiTarihi: "2026-09-19",
    baslik:
      "TOBB verileri: 2026'nın ilk 8 ayında kurulan şirket sayısı yüzde 6,4 arttı",
    ozet:
      "TOBB'un açıkladığı verilere göre 2026 yılının Ocak-Ağustos döneminde kurulan şirket sayısı bir önceki yılın aynı dönemine göre yüzde 6,4 artışla 71.224'ten 75.814'e yükseldi; bu şirketlerin 68.253'ünü limited, 7.559'unu anonim şirketler oluşturdu. Aynı dönemde kapanan şirket sayısı yüzde 1,1 azalışla 18.284'e gerilerken, yalnızca ağustos ayında 9.212 şirket kuruldu.",
    kaynakUrl:
      "https://www.dunya.com/ekonomik-veriler/tobb-acikladi-8-ayda-75-bin-814-sirket-kuruldu-haberi-840514",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Kuruluş sayısındaki artışın kapanış sayısındaki hafif gerilemeyle birlikte gelmesi olumlu bir sinyal, ama yeni kurulan bir şirketin uzun vadede ayakta kalması ayrı bir konu. Şirketleşme kararını yalnızca vergi avantajına göre değil, büyüme planına uygun bir kurumsal yapıya göre vermelerini öneririm.",
  },
  {
    kurum: "KVKK",
    tarih: "10 Eylül 2026",
    eklendiTarihi: "2026-09-19",
    baslik:
      "KVKK, müşteri bilgilerini internet sitesinde herkese açık bırakan online satıcıya 200 bin TL ceza verdi",
    ozet:
      "Kişisel Verileri Koruma Kurulu'nun karar özetine göre, online giyim satışı yapan bir işletme, müşterilerine ait kişisel bilgileri internet sitesi üzerinden üçüncü kişilerin erişimine açık bıraktığı için 200.000 TL idari para cezasına çarptırıldı. Kurul, bu erişimin Kişisel Verilerin Korunması Kanunu'ndaki veri işleme şartlarından hiçbirine dayanmadığını tespit etti.",
    kaynakUrl:
      "https://www.aa.com.tr/tr/gundem/kvkk-musteri-bilgilerini-internet-sitesinde-erisime-acan-saticiya-idari-para-cezasi-verdi/4052859",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Online satış yapan işletmelere, web sitesi ve e-ticaret altyapılarında müşteri bilgilerinin yetkisiz veya sınırsız erişime açık olup olmadığını teknik ekipleriyle ya da dış bir uzmanla düzenli aralıklarla kontrol ettirmelerini öneririm; bu tür bir güvenlik açığı çoğu zaman fark edilmeden uzun süre devam edebiliyor.",
  },
  {
    kurum: "TÜBİTAK",
    tarih: "3 Ağustos 2026 (2026 yılı 2. çağrısı, başvurular 28 Eylül 2026'ya kadar sürüyor)",
    eklendiTarihi: "2026-09-20",
    baslik:
      "TÜBİTAK 1832 Sanayide Yeşil Dönüşüm Çağrısı'nın 2026 yılı 2. dönemi başvuruya açık",
    ozet:
      "TÜBİTAK, Dünya Bankası finansmanlı Türkiye Yeşil Sanayi Projesi kapsamında yürütülen 1832 Sanayide Yeşil Dönüşüm Çağrısı'nın 2026 yılı ikinci dönemini başvuruya açtı. Program, firmaların yeşil dönüşüme yönelik Ar-Ge projelerine faizsiz geri ödemeli destek sağlıyor; üst limit mikro ve küçük işletmelerde 15 milyon TL, orta ölçekli işletmelerde 24 milyon TL, büyük işletmelerde ise 51,5 milyon TL olarak belirlendi. Destek oranı KOBİ'lerde yüzde 80'e, deprem bölgesindeki KOBİ'lerde yüzde 90'a kadar çıkabiliyor; geri ödeme proje bitiminden 1 yıl sonra başlıyor.",
    kaynakUrl:
      "https://www.tubitak.gov.tr/tr/destekler/sanayi/ulusal-destek-programlari/icerik-1832-sanayide-yesil-donusum-cagrisi",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Desteğin faizsiz ama geri ödemeli olması, saf hibe bekleyen işletmeler için bazen kafa karıştırıyor; başvuru öncesinde projenin nakit akışına geri ödeme takviminin nasıl oturacağını hesaplamalarını öneririm. Deprem bölgesindeki KOBİ'ler için yüzde 90'lık destek oranı özellikle değerlendirmeye değer.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "9-10 Eylül 2026 (GITEX AI Türkiye etkinliğinde açıklandı)",
    eklendiTarihi: "2026-09-20",
    baslik:
      "Sanayi ve Teknoloji Bakanlığı, yapay zekâ girişimlerine yönelik 150 milyon dolarlık girişim sermayesi fonu duyurdu",
    ozet:
      "Sanayi ve Teknoloji Bakanı Mehmet Fatih Kacır, İstanbul Fuar Merkezi'nde düzenlenen GITEX AI Türkiye etkinliğinde yapay zekâ odaklı girişim sermayesi fonlarına 150 milyon dolarlık kamu kaynağı ayrıldığını açıkladı. Kaynağın, erken ve büyüme aşamasındaki yapay zekâ şirketlerinin finansmana erişimini desteklemek için kullanılması planlanıyor. Kacır, Türkiye'de halihazırda yaklaşık 1.500 yapay zekâ girişimi bulunduğunu, hedefin 100 bin teknoloji girişimine ulaşmak ve unicorn şirketlerin toplam değerlemesini 100 milyar dolara çıkarmak olduğunu belirtti.",
    kaynakUrl:
      "https://www.chip.com.tr/galeri/turkiye-yapay-zeka-girisimleri-icin-150-milyon-dolarlik-kamu-kaynagi-ayiriyor_183693.html",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Fon henüz kuruluş aşamasında, başvuru koşulları ve takvimi netleşmedi. Erken aşama yapay zekâ girişimlerine, çağrı açıldığında hazır olabilmek için finansal projeksiyon ve ortaklık yapılarını şimdiden düzenlemelerini öneririm.",
  },
  {
    kurum: "OECD",
    tarih: "18 Eylül 2026",
    eklendiTarihi: "2026-09-20",
    baslik:
      "OECD'nin Türkiye KOBİ Politikaları raporu: KOBİ'lerin çok uluslu şirketlerle bağları güçleniyor",
    ozet:
      "OECD'nin 'Batı Balkanlar ve Türkiye için KOBİ Politikaları Endeksi 2026 - Türkiye Ekonomi Profili' raporuna göre KOBİ'ler Türkiye'deki istihdamın yaklaşık yüzde 68,5'ini, yaratılan katma değerin ise yüzde 41,2'sini oluşturuyor. Rapor, tedarikçi geliştirme ve eşleştirme girişimlerinin yaygınlaşmasıyla KOBİ'lerle çok uluslu şirketler arasındaki kalıcı iş bağlantılarının arttığını, KOSGEB aracılığıyla yürütülen Yeşil Sanayi Programı'ndan yararlanan KOBİ sayısının ilk yıldaki 866'dan 2025'te 1.743'e yükseldiğini ortaya koydu. OECD, kaydedilen ilerlemeye rağmen KOBİ'lerin verimlilik ve yapısal dönüşüm potansiyelinin hâlâ tam olarak kullanılamadığına dikkat çekti.",
    kaynakUrl:
      "https://www.dunya.com/ekonomi/turkiyede-istihdamin-yuzde-685i-onlarin-elinde-oecd-yeni-tabloyu-acikladi-haberi-840396",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Tedarikçi geliştirme ve eşleştirme programlarına dahil olan KOBİ'lerin çok uluslu şirketlerle kurduğu bağlantılar, çoğu zaman yeni pazarlara tek başına açılmaktan daha hızlı ve daha az riskli bir büyüme kanalı olabiliyor. Sanayi bölgelerinde faaliyet gösteren üretici KOBİ'lere bu tür eşleştirme programlarını yakından takip etmelerini öneririm.",
  },
  {
    kurum: "KOSGEB",
    tarih: "7 Eylül 2026",
    eklendiTarihi: "2026-09-21",
    baslik:
      "KOSGEB Küresel Rekabetçilik Destek Programı'nın 2026 yılı 1. dönemi başvuruya açıldı",
    ozet:
      "KOSGEB, hızlı büyüyen ve yüksek/orta yüksek teknolojili KOBİ'lere yönelik Küresel Rekabetçilik Destek Programı'nın 2026 yılı ilk başvuru dönemini 7 Eylül 2026'da açtı; başvurular 30 Eylül 2026'ya kadar alınacak. Program kapsamında işletmelere 30-75 milyon TL arasında kredi, 20 puanlık geri ödemesiz finansman desteği ve KGF kefaleti sağlanıyor; 2025'te uygulamaya alınan program kapsamında bugüne kadar 71 KOBİ toplam 3 milyar TL finansmana erişim imkânı buldu.",
    kaynakUrl:
      "https://www.kosgeb.gov.tr/site/tr/genel/detay/9476/kobilerin-kuresel-rekabet-gucunu-artiracak-destek-programina-basvurular-basladi",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Kredi alt limitinin 30 milyon TL'den başlaması, programı daha çok orta-büyük ölçekli ve ihracat/Ar-Ge performansı belirginleşmiş KOBİ'ler için anlamlı kılıyor; başvuru öncesi son üç yıllık ihracat veya Ar-Ge harcaması artışını gösteren verileri hazır bulundurmalarını öneririm.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "31 Ağustos 2026",
    eklendiTarihi: "2026-09-21",
    baslik:
      "Sanayi ve Teknoloji Bakanlığı'ndan KOBİ ve girişimlere yönelik 'Herkes İçin GPU' programı duyuruldu",
    ozet:
      "Sanayi ve Teknoloji Bakanlığı, 2026-2030 Türkiye Yapay Zekâ Eylem Planı kapsamında, yapay zekâ modeli geliştiren girişim, KOBİ ve araştırmacıların yüksek maliyetli hesaplama altyapısına erişimini kolaylaştırmayı amaçlayan 'Herkes İçin GPU' (Ulusal Yapay Zekâ Araştırma Kaynağı) Programı'nı duyurdu. İlk aşamada en az 5 akredite yerli veri merkezinden yılda en az 2 milyon GPU-saat kredi tahsis edilecek, bunun en az yüzde 40'ı teknogirişimlere ayrılacak; hedef 2028 sonuna kadar bu kapasiteyi en az 20 milyon GPU-saate çıkarmak. İlk çağrının önümüzdeki 6 ay içinde açılması planlanıyor.",
    kaynakUrl:
      "https://www.aa.com.tr/tr/ekonomi/yapay-zekanin-islem-gucu-kobi-ve-girisimlere-herkes-icin-gpu-ile-acilacak/4042291",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Program henüz ilk çağrı aşamasında değil, başvuru koşulları netleşmedi. Yapay zekâ modeli eğitmek için işlem gücüne ihtiyaç duyan erken aşama girişimlere ve KOBİ'lere, çağrı açıldığında hazır olabilmek için proje ve altyapı ihtiyaçlarını şimdiden netleştirmelerini öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "17 Eylül 2026 (2026 yılı Temmuz verileri)",
    eklendiTarihi: "2026-09-21",
    baslik:
      "TÜİK: Perakende satış hacmi temmuzda yıllık yüzde 10,4 arttı, genel ticaret satış hacmi geriledi",
    ozet:
      "Türkiye İstatistik Kurumu'nun 17 Eylül 2026'da açıkladığı verilere göre temmuzda ticaret satış hacmi yıllık bazda yüzde 0,6, aylık bazda ise yüzde 2,5 geriledi. Buna karşın perakende ticaret satış hacmi yıllık yüzde 10,4, aylık yüzde 0,2 artarken; toptan ticaret yıllık yüzde 4,2, motorlu araç ve motosiklet ticareti ise yıllık yüzde 9,8 geriledi.",
    kaynakUrl:
      "https://www.aa.com.tr/tr/ekonomi/ticaret-satis-hacmi-temmuzda-yillik-bazda-azalirken-perakende-satis-hacmi-artti/4053950",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Perakendedeki güçlü artışla toptan ticaret ve motorlu araç satışlarındaki gerilemenin aynı anda görülmesi, talebin son tüketiciye yakın kanallarda yoğunlaştığına işaret ediyor. Hem perakende hem toptan kanalda satış yapan işletmelere kanal bazında ayrı satış ve stok planlaması yapmalarını öneririm.",
  },
  {
    kurum: "KOSGEB",
    tarih: "28 Ağustos 2026 (2 Eylül 2026'da güncellendi)",
    eklendiTarihi: "2026-09-22",
    baslik:
      "KOSGEB İstihdamı Koruma Destek Programı'nın kapsamı büyük işletmeleri de içine alacak şekilde genişletildi",
    ozet:
      "KOSGEB, imalat sanayinde üretim ve istihdamın sürekliliğini desteklemek amacıyla yürüttüğü İstihdamı Koruma Destek Programı'nın kapsamını genişletti. Düzenlemeyle büyük işletmeler de programa dahil edildi; kredi üst limiti KOBİ'lerde 50 milyon TL'ye, büyük işletmelerde 150 milyon TL'ye çıkarıldı ve KOSGEB'in karşıladığı finansman desteği 10 puandan 12 puana yükseltildi. Başvurular 1 Eylül-30 Kasım 2026 tarihleri arasında (31 Ekim'den uzatıldı) KOBİ Bilgi Sistemi üzerinden alınıyor.",
    kaynakUrl:
      "https://www.kosgeb.gov.tr/site/tr/genel/detay/9471/istihdami-koruma-destek-programinin-kapsami-genisletildi",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Programın artık büyük işletmeleri de kapsaması, tedarik zincirinde büyük ölçekli imalatçılarla çalışan KOBİ'ler için de dolaylı bir istikrar sinyali sayılabilir. İmalat sanayinde faaliyet gösteren işletmelere 31 Ekim'e kadar süren başvuru penceresini değerlendirmelerini öneririm.",
  },
  {
    kurum: "Gelir İdaresi Başkanlığı",
    tarih: "5 Eylül 2026",
    eklendiTarihi: "2026-09-22",
    baslik:
      "Sosyal medya ve e-ticaret üzerinden satış yapanlara yönelik vergi bildirim yükümlülüğü genişletildi",
    ozet:
      "5 Eylül 2026 tarihli ve 33361 sayılı Resmî Gazete'de yayımlanan Vergi Usul Kanunu Genel Tebliği (Sıra No: 595) ile elektronik ticaret aracı hizmet sağlayıcılarının, sosyal ağ sağlayıcılarının, yer ve erişim sağlayıcılarının bildirim yükümlülüğü kapsamı genişletildi. Yer ve sosyal ağ sağlayıcıları artık aylık dönemler itibarıyla hizmetin sunulduğu internet adresini, hizmet verilen kişilerin kimlik bilgilerini ve ilan bilgilerini Gelir İdaresi Başkanlığı'na bildirmekle yükümlü.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/09/05/vergi-usul-kanunu-genel-tebligi-sira-no-595/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Sosyal medya üzerinden ürün veya hizmet satan ya da kendi kanallarından e-ticaret yapan işletmelere, kullandıkları platformun bu yeni bildirim yükümlülüğüne nasıl uyum sağladığını sormalarını öneririm; kayıt dışı görünen gelirlerin idare nezdinde daha görünür hale gelmesi bekleniyor.",
  },
  {
    kurum: "KOSGEB",
    tarih: "4 Eylül 2026",
    eklendiTarihi: "2026-09-22",
    baslik:
      "KOSGEB, işletmelerin beş yıllık performansını ölçen 'İşletme Değerlendirme Raporu'nu Findeks üzerinden sundu",
    ozet:
      "KOSGEB, işletmelerin künye bilgileri, insan kaynakları, Ar-Ge/yenilik, verimlilik, ihracat ve finansman göstergelerini beş yıllık veri temelinde bir araya getiren İşletme Değerlendirme Raporu'nu (İDR) duyurdu. Rapor, işletmelerin kendi sektörel ve bölgesel konumunu görmesine, finansmana erişim ve ticari ilişkilerde veri temelli bir referans sunmasına yardımcı olmak amacıyla Findeks Platformu üzerinden işletmelere 120 TL, üçüncü kişilere 240 TL karşılığında sunuluyor.",
    kaynakUrl:
      "https://www.kosgeb.gov.tr/site/tr/genel/detay/9474/kosgeb-isletme-degerlendirme-raporu-ile-isletmenizin-gelecegini-planlayin",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Bu tür standart bir rapor, banka veya yatırımcı görüşmesine hazırlanan işletmeler için hızlı ve düşük maliyetli bir ilk adım olabilir. Raporun genel bir çerçeve sunduğunu, şirkete özel bir değerleme ya da durum tespiti (due diligence) çalışmasının yerini tutmadığını hatırlatmak isterim.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "3 Eylül 2026",
    eklendiTarihi: "2026-09-23",
    baslik:
      "Ağustos 2026 ihracatı Cumhuriyet tarihinin en yüksek Ağustos değerine ulaştı",
    ozet:
      "Ticaret Bakanı Ömer Bolat'ın açıklamasına göre Türkiye'nin Ağustos 2026 ihracatı yıllık bazda yüzde 8,1 artışla 23,5 milyar dolara çıkarak Cumhuriyet tarihinin en yüksek Ağustos ayı değerine ulaştı. Ocak-Ağustos döneminde toplam ihracat yüzde 4 artışla 185 milyar dolara, yıllıklandırılmış ihracat ise 280,3 milyar dolarla tüm zamanların en yüksek seviyesine çıktı; aynı dönemde ithalat yüzde 10,5 artışla 28,7 milyar dolara yükseldi ve dış ticaret açığı genişledi.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/tum-zamanlarin-en-yuksek-agustos-ayi-ihracat-rakamina-ulasildi",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: İhracattaki artışın yanında ithalatın daha hızlı büyüyüp dış ticaret açığını genişletmesi, ihracatçı KOBİ'lerin sadece satış hacmine değil girdi maliyetlerine ve döviz pozisyonuna da dikkat etmesi gerektiğini gösteriyor. Yıl sonu bütçe planlamasında bu iki eğilimi birlikte değerlendirmelerini öneririm.",
  },
  {
    kurum: "SPK",
    tarih: "22 Eylül 2026",
    eklendiTarihi: "2026-09-23",
    baslik:
      "SPK, pay geri alımlarında toplam bedel üst sınırını geçici olarak kaldırdı",
    ozet:
      "Sermaye Piyasası Kurulu Karar Organı'nın 22 Eylül 2026 tarihli ve 60/1711 sayılı kararıyla, 19 Mart 2025 tarihli ilke kararı kapsamında yapılan pay geri alımlarında Geri Alınan Paylar Tebliği'nin 9. maddesinin üçüncü fıkrasında yer alan toplam bedele ilişkin üst sınırın, Kurulca aksi yönde bir açıklama yapılıncaya kadar uygulanmayacağı duyuruldu. Karar, Borsa İstanbul'da piyasa istikrarını desteklemeyi ve şirketlerin kendi paylarını geri almasını kolaylaştırmayı amaçlıyor.",
    kaynakUrl:
      "https://www.haberturk.com/ekonomi/son-dakika-spk-hisse-pay-geri-alimlarinda-ust-sinir-kaldirildi-3914273",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Bu düzenleme doğrudan halka açık şirketleri ilgilendiriyor. Halka arza hazırlanan büyüme aşamasındaki şirketlere ise sermaye piyasası kurallarının kriz veya oynaklık dönemlerinde ne kadar hızlı esnetilebildiğini görmek açısından takip etmelerini öneririm.",
  },
  {
    kurum: "TÜBİTAK",
    tarih: "17 Eylül 2026",
    eklendiTarihi: "2026-09-23",
    baslik:
      "TÜBİTAK 1711 Yapay Zekâ Ekosistem 2026 Çağrısı'nda başvuru süresi 2 Ekim 2026'ya uzatıldı",
    ozet:
      "TÜBİTAK, akıllı üretim, akıllı tarım, finans teknolojileri, iklim değişikliği ve akıllı eğitim alanlarında yapay zeka çözümlerini desteklemeyi amaçlayan 1711 Yapay Zekâ Ekosistem 2026 Çağrısı'nın başvuru süresini, konsorsiyum oluşturma süreçlerinin devam etmesi gerekçesiyle 2 Ekim 2026 saat 23.59'a kadar uzattı. Çağrı, şirketlerin teknoloji sağlayıcıları, akademik kurumlar ve araştırma merkezleriyle konsorsiyum kurarak başvurmasını öngörüyor.",
    kaynakUrl:
      "https://tubitak.gov.tr/tr/destekler/destek/sanayi/ulusal-destek-programlari/cagri-1711-yapay-zeka-ekosistem-2026-yili-cagrisi-acildi",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Süre uzatımı, tek başına başvuramayan küçük ölçekli yazılım ve yapay zeka firmalarına bir teknoloji sağlayıcı veya akademik kurumla konsorsiyum kurmak için ek zaman tanıyor. Bu haftaları yeni ortak aramaktan çok, elde mevcut proje metnini netleştirmeye ayırmalarını öneririm.",
  },
  {
    kurum: "TCMB",
    tarih: "10 Eylül 2026",
    eklendiTarihi: "2026-09-24",
    baslik:
      "TCMB, Eylül ayında politika faizini beşinci kez üst üste yüzde 37'de sabit tuttu",
    ozet:
      "Türkiye Cumhuriyet Merkez Bankası Para Politikası Kurulu, 10 Eylül 2026 tarihli toplantısında bir hafta vadeli repo ihale faiz oranını yüzde 37'de sabit tuttu; gecelik borç verme faizi yüzde 40, borçlanma faizi yüzde 35,5 seviyesinde korundu. Kurul, aylık dalgalanmalara rağmen enflasyonun ana eğiliminde düşüşe işaret eden veriler görüldüğünü belirterek politika faizinin yeterli süre sıkı tutulacağını yineledi. Bir sonraki toplantı 23 Ekim 2026'da gerçekleştirilecek.",
    kaynakUrl:
      "https://www.forbes.com.tr/para-yatirim/tcmb-faiz-kararini-acikladi-eylul-2026-faiz-karari",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Faizin beşinci kez değişmeden kalması, yıl başında düşüş beklentisiyle hazırlanmış birçok yatırım ve finansman bütçesinin hâlâ aynı maliyet ortamıyla çalıştığı anlamına geliyor. Kredi kullanımını planlayan işletmelere bütçelerini güncel faiz seviyesine göre yeniden gözden geçirmelerini öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "3 Eylül 2026 (2026 yılı Ağustos verileri)",
    eklendiTarihi: "2026-09-24",
    baslik: "TÜİK: Ağustos 2026'da yıllık enflasyon yüzde 31,51'e geriledi",
    ozet:
      "Türkiye İstatistik Kurumu'nun 3 Eylül 2026'da açıkladığı verilere göre tüketici fiyat endeksi ağustosta aylık yüzde 1,84 arttı, yıllık enflasyon ise temmuza göre 0,24 puan azalarak yüzde 31,51 oldu. Enerji, gıda, alkollü içecek ve altın hariç hesaplanan çekirdek enflasyon (C endeksi) yıllık yüzde 30,07 olarak gerçekleşirken, yurt içi üretici fiyat endeksindeki yıllık artış yüzde 27,95 seviyesinde kaldı.",
    kaynakUrl:
      "https://www.sbb.gov.tr/2026-yili-agustos-ayi-tuketici-ve-uretici-fiyat-gelismeleri-aciklandi/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Yıllık enflasyondaki sınırlı gerilemeye karşın çekirdek enflasyonun hâlâ yüksek seyretmesi, fiyatlama ve bütçe planlamasında temkinli davranmayı gerektiriyor. İşletmelere yıl sonu bütçelerini tek bir aylık veriye değil, çekirdek eğilimi de dikkate alarak güncellemelerini öneririm.",
  },
  {
    kurum: "KVKK",
    tarih: "5 Eylül 2026 (kamuoyuna duyurulan karar özeti)",
    eklendiTarihi: "2026-09-25",
    baslik:
      "KVKK, uçak içi internet hizmetinde gereksiz açık rıza talebine 90 bin TL ceza verdi",
    ozet:
      "Kişisel Verileri Koruma Kurulu, bir internet servis sağlayıcısının uçak yolculuğunda internet kullanmak isteyen yolculardan, hizmetin sunulması için gerekli olmadığı halde kişisel verilerin işlenmesine dair açık rıza almasını hukuka ve dürüstlük kuralına aykırı bularak 90.000 TL idari para cezası uyguladı. Kurul, hizmetin açık rıza şartına bağlanmasının rızanın özgür iradeyle verilip verilmediğini şüpheli hale getirdiğini ve verinin açık rıza dışında başka bir hukuki sebeple de işlenebileceğini vurguladı.",
    kaynakUrl:
      "https://www.sabah.com.tr/gundem/2026/09/05/ucakta-sunulan-internet-hizmeti-icin-acik-riza-istediler-kvkk-ceza-verdi",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Birçok işletme, veri işleme için hangi hukuki sebebin uygun olduğunu değerlendirmeden refleks olarak 'açık rıza' formu kullanıyor. Bu karar, hizmetin sunumunu gereksiz yere açık rızaya bağlamanın tek başına bir ihlal sayılabileceğini gösteriyor; üyelik veya hizmet sözleşmelerindeki rıza metinlerini bu açıdan gözden geçirmelerini öneririm.",
  },
  {
    kurum: "TCMB",
    tarih: "21 Eylül 2026 (2026 yılı Eylül verileri)",
    eklendiTarihi: "2026-09-25",
    baslik:
      "TCMB Eylül anketi: Reel kesim güveni hafif arttı, imalat sanayinde kapasite kullanımı yükseldi",
    ozet:
      "Türkiye Cumhuriyet Merkez Bankası'nın 21 Eylül 2026'da açıkladığı verilere göre mevsimsellikten arındırılmış Reel Kesim Güven Endeksi eylülde bir önceki aya göre 0,1 puan artışla 102,5'e, imalat sanayi genelinde mevsimsellikten arındırılmış Kapasite Kullanım Oranı ise 0,6 puan artışla yüzde 74,1'e yükseldi. Ankette gelecek üç aydaki ihracat sipariş miktarı, mevcut mamul mal stoku ve sabit sermaye yatırım harcamasına ilişkin beklentilerin endeksi olumsuz yönde etkilediği belirtildi.",
    kaynakUrl:
      "https://www.bloomberght.com/reel-sektor-guveni-eylul-de-geriledi-3788930",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Kapasite kullanımındaki artışa rağmen ihracat siparişi ve yatırım harcaması beklentilerinin zayıf kalması, imalatçı işletmelerin kısa vadeli üretim toparlanmasını henüz uzun vadeli bir yatırım kararına dönüştürmediğine işaret ediyor. Yatırım planlarını bu iki sinyali birlikte değerlendirerek gözden geçirmelerini öneririm.",
  },
  {
    kurum: "İSO",
    tarih: "1 Ekim 2026 (Eylül 2026 verileri)",
    eklendiTarihi: "2026-10-06",
    baslik:
      "İSO Türkiye İmalat PMI eylülde 47,9'a geriledi, daralma 2,5 yılı buldu",
    ozet:
      "İstanbul Sanayi Odası'nın S&P Global iş birliğiyle hazırladığı Türkiye İmalat PMI endeksi, ağustostaki 48,1 seviyesinden eylülde 47,9'a geriledi; endeks 50 eşiğinin altında kalarak sektördeki daralmanın ılımlı şekilde sürdüğüne işaret etti. Anket kapsamındaki 10 alt sektörden 9'unda üretim azalırken, yalnızca gıda ürünleri sektörü son 7 ayda ilk kez üretimini artırdı; girdi maliyeti enflasyonu son dört ayın en yüksek seviyesine çıktı.",
    kaynakUrl:
      "https://sanayigazetesi.com.tr/iso-turkiye-imalat-pmi-acikladi-eylulde-479a-geriledi/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Dokuz sektörden dokuzunda birden görülen üretim düşüşü, tek bir sektöre özgü geçici bir durgunluktan çok genele yayılan bir talep yavaşlamasına işaret ediyor. İmalatçı işletmelere stok ve üretim planlarını talep toparlanmasını beklemek yerine mevcut sipariş görünümüne göre kurmalarını öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "5 Ekim 2026 (Eylül 2026 verileri)",
    eklendiTarihi: "2026-10-06",
    baslik:
      "TÜİK Eylül 2026 enflasyonunu açıkladı: Yıllık TÜFE yüzde 29,73'e geriledi",
    ozet:
      "Türkiye İstatistik Kurumu'nun 5 Ekim 2026'da açıkladığı verilere göre tüketici fiyatları eylülde aylık yüzde 1,84, yıllık bazda yüzde 29,73 arttı; yıllık enflasyon Kasım 2021'den bu yana ilk kez yüzde 30'un altına indi. Eğitim grubu yüzde 48,62 ile en yüksek yıllık artışı gösterirken, konut-su-elektrik-gaz grubunda yüzde 39,99, ulaştırmada yüzde 35,10 artış kaydedildi; 174 alt kalemden 133'ünde fiyat artışı, 35'inde düşüş görüldü.",
    kaynakUrl: "https://www.bloomberght.com/eylul-enflasyonu-belli-oldu-3790306",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Yüzde 30'un altına inmek psikolojik olarak önemli bir eşik, ama eğitim ve barınma gibi kalemlerdeki artışın hâlâ genel ortalamanın oldukça üzerinde kalması dikkat çekici. İşletmelere yıl sonu fiyat ve ücret revizyonlarını genel TÜFE rakamı yerine kendi maliyet kalemlerindeki fiili artışa göre yapmalarını öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "5 Ekim 2026 (Eylül 2026 verileri)",
    eklendiTarihi: "2026-10-06",
    baslik:
      "Eylül 2026 dış ticaret açığı yüzde 24,8 azaldı, ihracat yıllık yüzde 15,4 arttı",
    ozet:
      "Ticaret Bakanlığı'nın 5 Ekim 2026'da açıkladığı geçici verilere göre Eylül 2026 ihracatı geçen yılın aynı ayına kıyasla yüzde 15,4 artışla 25 milyar 976 milyon dolara yükseldi; ithalat yüzde 5,9 artışla 31 milyar 208 milyon dolar oldu. Dış ticaret açığı bir önceki yılın aynı ayına göre yüzde 24,8 azalarak 5,2 milyar dolara geriledi. Ocak-Eylül döneminde toplam ihracat yüzde 5,2 artışla 211 milyar dolara, ithalat yüzde 5,4 artışla 282 milyar dolara ulaştı.",
    kaynakUrl:
      "https://www.sbb.gov.tr/2026-yili-eylul-ayi-gecici-dis-ticaret-verileri-aciklandi/",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: İhracattaki yüzde 15,4'lük artışın ithalattaki yüzde 5,9'luk artışın belirgin biçimde üzerinde kalması ve aylık açığın geçen yıla göre dörtte bir oranında küçülmesi olumlu bir ayrışma; ihracatçı KOBİ'lere bu momentumu kur ve girdi maliyeti planlamasında da dikkate almalarını öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "30 Eylül 2026 (2026 yılı Ağustos verileri)",
    eklendiTarihi: "2026-10-07",
    baslik: "TÜİK: Ağustos 2026'da işsizlik oranı yüzde 7,8'e geriledi",
    ozet:
      "Türkiye Cumhurbaşkanlığı Strateji ve Bütçe Başkanlığı'nın 30 Eylül 2026'da açıkladığı TÜİK verilerine göre mevsimsellikten arındırılmış işsizlik oranı ağustosta 0,3 puan azalarak yüzde 7,8'e geriledi; işsiz sayısı bir önceki aya göre 106 bin kişi azalarak 2 milyon 740 bine indi. İstihdam edilenlerin sayısı 136 bin kişi artarak 32 milyon 507 bine, istihdam oranı yüzde 48,4'e yükseldi; genç nüfusta (15-24 yaş) işsizlik oranı 1,1 puan azalarak yüzde 13,0 olurken, geniş tanımlı atıl işgücü oranı 0,4 puan artarak yüzde 31'e çıktı.",
    kaynakUrl:
      "https://www.sbb.gov.tr/2026-yili-agustos-ayi-isgucu-piyasasi-gelismeleri-aciklandi/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: İşsizlik oranındaki gerilemeye karşın atıl işgücü oranının aynı ay içinde artması, görünürdeki iyileşmenin istihdama tam olarak yansımadığını gösteriyor. İşe alım ve ücret planlarını yalnızca manşet rakama göre değil, kendi sektörünüzdeki fiili işe alım ve elde tutma zorluğuna göre kurmanızı öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "7 Eylül 2026",
    eklendiTarihi: "2026-10-07",
    baslik:
      "Ticaret Bakanlığı, kadın kooperatiflerini büyük e-ticaret platformlarında ücretsiz görünürlükle destekleyecek protokolü imzaladı",
    ozet:
      "Ticaret Bakanlığı, 2025-2029 Türkiye Kooperatifçilik Stratejisi ve Eylem Planı kapsamında Hepsiburada, N11, PTTAVM, Pazarama ve Trendyol ile 'Kadın Kooperatiflerini E-Ticaret Yoluyla Destekleme Protokolü'nü imzaladı. Protokol kapsamında kadın kooperatifleri bu platformlara ücretsiz kayıt olabilecek, ilk 6 ay komisyonsuz, sonraki 4,5 yıl ise yüzde 1 komisyonla satış yapabilecek; ayrıca 'Kooperatif Ürünleri' etiketiyle ana sayfa banner'ı ve özel kategori alanlarında tanıtım imkânı sunulacak.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/09/07/kadin-kooperatiflerine-e-ticarette-bes-yillik-destek/",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Protokol doğrudan kadın kooperatiflerini kapsıyor olsa da, büyük pazaryerlerinin yeni satıcı gruplarını düşük veya sıfır komisyonla ve özel vitrin alanıyla desteklemesi dikkat çekici. E-ticarete yeni başlayacak küçük işletmelere, platformlarla görüşürken benzer lansman veya kategori bazlı kampanyaların olup olmadığını sormalarını öneririm.",
  },
  {
    kurum: "İSO",
    tarih: "8 Eylül 2026 (2026 yılı Ağustos verileri)",
    eklendiTarihi: "2026-10-07",
    baslik:
      "İSO Türkiye İhracat Pazarları İklim Endeksi ağustosta 52,7'ye yükseldi, son 27 ayın en yükseği",
    ozet:
      "İstanbul Sanayi Odası'nın S&P Global iş birliğiyle hazırladığı Türkiye İhracat Pazarları İklim Endeksi, ağustosta üst üste dördüncü ay artarak 52,2'den 52,7'ye yükseldi; bu değer son 27 ayın en yüksek seviyesi ve endeks Ocak 2024'ten bu yana 50 eşik değerinin üzerinde seyrediyor. Türk imalat sektörünün önemli ihracat pazarı olan ABD'de üretim son 52 ayın en yüksek hızına ulaşırken, BAE'de son 6 ayın, Suudi Arabistan'da son 7 ayın zirvesi görüldü; İtalya'da ise Kasım 2025'ten bu yana en güçlü genişleme kaydedildi.",
    kaynakUrl:
      "https://www.capital.com.tr/haberler/tum-haberler/iso-turkiye-ihracat-pazarlari-iklim-endeksi-agustosta-527ye-yukseldi",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Endeksin dört aydır üst üste yükselmesi, ihracat yaptığımız başlıca pazarlardaki talep ortamının kademeli olarak iyileştiğine işaret ediyor. İhracatçı KOBİ'lere özellikle ABD ve Körfez pazarlarındaki bu olumlu ivmeyi sipariş ve stok planlamasında dikkate almalarını öneririm.",
  },
  {
    kurum: "KOSGEB",
    tarih: "4 Eylül 2026",
    eklendiTarihi: "2026-10-09",
    baslik:
      "KOSGEB İşletme Değerlendirme Raporu (İDR) 2021-2025 dönemi verileriyle güncellendi",
    ozet:
      "KOSGEB, işletmelerin kendi durumlarını resmi idari kayıtlara dayanarak görebilmesini sağlayan İşletme Değerlendirme Raporu'nu (İDR) 2021-2025 dönemi verileriyle güncelledi. Rapor; Gelir İdaresi Başkanlığı, SGK, Ticaret Bakanlığı ve Türk Patent ve Marka Kurumu gibi kurumların idari kayıtlarını kullanarak işletmenin satış, istihdam, Ar-Ge/marka, verimlilik, ihracat ve finansal yapı başlıklarında sektör ve bölge ortalamasına göre nerede durduğunu gösteriyor. Rapora Findeks platformu üzerinden erişiliyor; işletmenin kendi raporu 120 TL, üçüncü bir tarafın işletmenin onayıyla talep ettiği rapor ise 240 TL.",
    kaynakUrl:
      "https://www.kosgeb.gov.tr/site/tr/genel/detay/9474/kosgeb-isletme-degerlendirme-raporu-ile-isletmenizin-gelecegini-planlayin",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: İDR, banka kredi görüşmesi veya yeni bir tedarikçi/yatırımcı görüşmesi öncesinde işletmenin sektör ortalamasına kıyasla nerede durduğunu tek bir belgeyle göstermenin pratik bir yolu. Kurumsallaşma sürecindeki şirketlere bu raporu erken aşamada çıkarıp özellikle Ar-Ge ve ihracat gibi zayıf görünen kalemleri önceden gözden geçirmelerini öneririm.",
  },
  {
    kurum: "TCMB",
    tarih: "21 Eylül 2026 (Eylül 2026 verileri)",
    eklendiTarihi: "2026-10-09",
    baslik:
      "TCMB: İmalat sanayinde kapasite kullanım oranı eylülde yüzde 74,1'e yükseldi",
    ozet:
      "TCMB'nin 21 Eylül 2026'da açıkladığı verilere göre mevsimsellikten arındırılmış kapasite kullanım oranı (KKO-MA) ağustosa göre 0,6 puan artışla yüzde 74,1'e, mevsimsellikten arındırılmamış KKO ise 0,7 puan artışla yüzde 74,2'ye yükseldi. Artışın ana kaynağı, ağustosta bakım ve yeni model düzenlemeleri nedeniyle sert daralan motorlu kara taşıtları imalatındaki 10 puanı aşan toparlanma oldu; buna karşılık makine ve ekipman imalatında oran geriledi. Mal gruplarında ara mallar yüzde 74,5, yatırım malları yüzde 73,1, tüketim malları ise yüzde 71,4 olarak ölçüldü.",
    kaynakUrl: "https://www.alomaliye.com/2026/09/21/sanayide-kapasite-kullanimi-yukseldi/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Artışın tek bir sektördeki (otomotiv) baz etkisinden kaynaklanması, genel tabloyu tek başına yorumlamayı zorlaştırıyor. İmalatçı işletmelere kendi alt sektörlerindeki kapasite kullanımını genel ortalamayla karıştırmadan ayrıca takip etmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "3 Ekim 2026 (5 Ekim 2026'da resmi veri olarak yayımlandı)",
    eklendiTarihi: "2026-10-10",
    baslik:
      "Eylül ihracatı Cumhuriyet tarihinin en yüksek ikinci aylık rakamına ulaştı, dış ticaret açığı yüzde 24,8 azaldı",
    ozet:
      "Ticaret Bakanı Ömer Bolat'ın açıklamasına ve Strateji ve Bütçe Başkanlığı'nın yayımladığı geçici verilere göre Eylül 2026'da ihracat yıllık bazda yüzde 15,4 artışla 25,98 milyar dolara, ithalat ise yüzde 5,9 artışla 31,21 milyar dolara ulaştı. Dış ticaret açığı bir önceki yılın aynı ayına göre yüzde 24,8 azalarak 5,2 milyar dolara geriledi; Ocak-Eylül döneminde ihracat yüzde 5,2 artışla 211 milyar dolara, ithalat yüzde 5,4 artışla 282 milyar dolara çıktı.",
    kaynakUrl:
      "https://www.sbb.gov.tr/2026-yili-eylul-ayi-gecici-dis-ticaret-verileri-aciklandi/",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: İhracattaki yüzde 15,4'lük artışın ithalat artışının (yüzde 5,9) iki katından fazla olması ve açığın belirgin şekilde daralması, dış talebin iç talepten daha güçlü seyrettiğine işaret ediyor. İhracatçı KOBİ'lere yıl sonu bütçe çalışmalarında bu momentumu dikkate almalarını, ithalat yoğun üreten işletmelere ise maliyet tarafını ayrıca izlemelerini öneririm.",
  },
  {
    kurum: "TCMB",
    tarih: "11 Eylül 2026 (Eylül 2026 Piyasa Katılımcıları Anketi)",
    eklendiTarihi: "2026-10-10",
    baslik:
      "TCMB anketinde yıl sonu enflasyon beklentisi yüzde 29,61'e yükseldi, büyüme beklentisi geriledi",
    ozet:
      "TCMB'nin 7-9 Eylül 2026 tarihleri arasında 67 katılımcıyla (52 finans, 15 reel sektör) yaptığı Piyasa Katılımcıları Anketi'ne göre cari yıl sonu TÜFE beklentisi önceki anketteki yüzde 29,43'ten yüzde 29,61'e yükseldi; 12 ay sonrası enflasyon beklentisi ise yüzde 23,70 oldu. Aynı ankette yıl sonu dolar/TL beklentisi 51,57 TL'ye gerilerken 12 ay sonrası kur beklentisi 58,60 TL'ye çıktı; 2026 büyüme beklentisi yüzde 3,1'den yüzde 3,0'a düşürüldü.",
    kaynakUrl:
      "https://dunya.com/ekonomik-veriler/tcmb-anketinde-enflasyon-beklentisi-yukseldi-dolar-ve-faiz-tahmini-de-belli-oldu-haberi-839608",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Yıl sonu enflasyon beklentisinin yukarı, büyüme beklentisinin aşağı revize edilmesi, bütçe ve fiyatlama planlarını son çeyrekte daha temkinli varsayımlarla kurmanın gerekliliğine işaret ediyor. Finansman maliyeti yüksek kalan işletmelere, yıl sonu nakit akışı projeksiyonlarını bu güncel beklentilerle yeniden kontrol etmelerini öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "9 Ekim 2026 (2026 yılı Ağustos verileri)",
    eklendiTarihi: "2026-10-12",
    baslik:
      "TÜİK: Sanayi üretimi Ağustos'ta yıllık yüzde 1,9, aylık yüzde 1 geriledi",
    ozet:
      "Türkiye İstatistik Kurumu'nun 9 Ekim 2026'da açıkladığı verilere göre takvim etkisinden arındırılmış sanayi üretimi ağustosta geçen yılın aynı ayına kıyasla yüzde 1,9, mevsim ve takvim etkisinden arındırılmış üretim ise temmuza göre yüzde 1 azaldı; bu da düşüş serisinin dördüncü aya taşındığı anlamına geliyor. İmalat sanayi alt kaleminde yıllık yüzde 2,5 ve aylık yüzde 1,6 gerileme görülürken, madencilik-taş ocakçılığı ile elektrik-gaz-buhar üretimi her iki dönemde de artış kaydetti.",
    kaynakUrl: "https://www.bloomberght.com/sanayi-uretimi-agustos-ta-sert-geriledi-3790906",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Düşüşün dördüncü aya taşıdığı ve ağırlıklı olarak imalat sanayisinden kaynaklandığı görülüyor. İmalatçı işletmelere stok ve üretim planlarını talep toparlanması beklentisiyle değil, güncel sipariş görünümüne göre kurmalarını öneririm.",
  },
  {
    kurum: "KOSGEB",
    tarih: "12 Ekim 2026",
    eklendiTarihi: "2026-10-12",
    baslik:
      "KOSGEB Girişimci Destek Programı yenilendi: iş kurma, iş geliştirme ve faiz/kâr payı desteği olmak üzere üç ayrı mekanizma getirildi",
    ozet:
      "KOSGEB, yeni kurulan işletmelerin büyümesini ve sürdürülebilirliğini desteklemek amacıyla Girişimci Destek Programı'nı üç ayrı mekanizmayla yeniden yapılandırdı: geri ödemesiz İş Kurma Desteği, personel/makine-teçhizat/yazılım gibi giderler için 2,25 milyon TL'ye kadar (genç, kadın, engelli, gazi veya şehit yakını girişimcilere ek 250 bin TL) geri ödemeli ve faizsiz İş Geliştirme Desteği, kadın ve genç girişimciler için 1 milyon TL'ye kadar işletme sermayesinde kredi finansman maliyetinin yüzde 50'sinin karşılandığı Faiz/Kâr Payı Desteği. Programın 2026 yılı 3. başvuru dönemi 12-31 Ekim 2026 tarihleri arasında KOBİ Bilgi Sistemi üzerinden alınıyor; 2024'ten bu yana İş Geliştirme Desteği kapsamında 4.476 projeye toplam 6,4 milyar TL destek kararı verildi.",
    kaynakUrl:
      "https://kosgeb.gov.tr/site/tr/genel/detay/9499/girisimci-destek-programi-yenilendi-girisimcilere-yeni-destek-modeli",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Başvuru penceresi sadece 12-31 Ekim arasında açık ve değerlendirme iki aşamalı (komite ve jüri); yazılım, danışmanlık, test ve belgelendirme gibi hizmet alımlarını da kapsaması özellikle erken aşama teknoloji girişimleri için önemli bir ayrıntı. Başvuru öncesi iş geliştirme desteği ile faiz/kâr payı desteğinden hangisinin kendi profillerine uyduğunu netleştirmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "10 Ekim 2026",
    eklendiTarihi: "2026-10-13",
    baslik:
      "Şirketlerde sermaye kaybı ve borca batıklık hesaplamasındaki muafiyetin süresi 1 Ocak 2028'e uzatıldı",
    ozet:
      "10 Ekim 2026 tarihli ve 33396 sayılı Resmî Gazete'de yayımlanan tebliğ değişikliğiyle, Türk Ticaret Kanunu'nun 376. maddesi kapsamında şirketlerin sermaye kaybı veya borca batık olma durumunun hesaplanmasında; henüz ödenmemiş yabancı para cinsi borçlara ilişkin kur farkı zararlarının tamamının ve 2020-2021 yıllarında tahakkuk eden kira, amortisman ve personel giderlerinin toplamının yarısının hesaplamaya dahil edilmemesi uygulamasının süresi 1 Ocak 2028'e kadar uzatıldı.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/sirketlerin-sermaye-yapilarini-korumalarina-ve-finansal-sureclerini-daha-saglikli-yonetmelerine-katki-saglayan-duzenlemenin-suresi-1-ocak-2028-tarihine-uzatildi",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Sermaye kaybı veya borca batıklık sınırına yakın şirketlere, bu uzatmayı bir rahatlama değil bilançoyu güçlendirmek için ek bir süre olarak görmelerini öneririm; muafiyet kalıcı değil, 2028 itibarıyla gerçek rakamlarla yeniden karşılaşılacak.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "6 Ekim 2026 (2026 yılı Ocak-Eylül dönemi)",
    eklendiTarihi: "2026-10-13",
    baslik:
      "Ticaret Bakanlığı 2026'nın ilk 9 ayında piyasa denetiminde 2,6 milyar TL idari para cezası uyguladı",
    ozet:
      "Ticaret Bakanlığı'nın 6 Ekim 2026'da açıkladığı verilere göre 2026 yılının Ocak-Eylül döneminde yaklaşık 360.578 firma ve 44 milyon ürün denetlendi, toplam 2,6 milyar TL idari para cezası uygulandı. Tüketicinin Korunması ve Piyasa Gözetimi Genel Müdürlüğü denetimlerinde reklam ve haksız ticari uygulamalara ilişkin cezalar 232,1 milyon TL'ye, tüketici sözleşmelerine (ön ödemeli konut, abonelik, mesafeli/taksitli satış, paket tur gibi) ilişkin cezalar ise 735,3 milyon TL'ye ulaştı.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakanliginin-2026-yili-eylul-ayi-itibariyle-piyasa-denetim-bilancosu-belli-oldu",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Reklam ve haksız ticari uygulama cezalarının bu denli yüksek bir tutara ulaşması, dijital pazarlama ve kampanya metinlerini yayına almadan önce hukuki açıdan gözden geçirmenin artık ihtiyari değil zorunlu bir adım olduğunu gösteriyor. Mesafeli satış ve abonelik sözleşmesi kullanan işletmelere, sözleşme metinlerini bu denetim kalemlerine göre yeniden kontrol etmelerini öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "30 Eylül 2026 (2026 yılı Ağustos verileri)",
    eklendiTarihi: "2026-10-14",
    baslik:
      "TÜİK: İşsizlik oranı Ağustos'ta yüzde 7,8'e geriledi, atıl işgücü oranı yüzde 31'e yükseldi",
    ozet:
      "Türkiye İstatistik Kurumu'nun 30 Eylül 2026'da açıkladığı verilere göre mevsim etkisinden arındırılmış işsizlik oranı Ağustos'ta bir önceki aya göre 0,3 puan azalarak yüzde 7,8'e geriledi; işsiz sayısı 106 bin kişi azalarak 2 milyon 740 bin kişi oldu. İstihdam edilenlerin sayısı 136 bin kişi artarak 32 milyon 507 bin kişiye, istihdam oranı ise yüzde 48,4'e çıktı. Buna karşılık zamana bağlı eksik istihdam, potansiyel işgücü ve işsizlerden oluşan atıl işgücü oranı 0,4 puan artışla yüzde 31,0'a yükseldi.",
    kaynakUrl:
      "https://www.sbb.gov.tr/2026-yili-agustos-ayi-isgucu-piyasasi-gelismeleri-aciklandi/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Baş gösterge gerilerken atıl işgücü oranının yükselmesi, istihdam piyasasının göründüğünden daha gevşek olduğuna işaret ediyor. İşe alım planlayan işletmelere, sadece işsizlik oranındaki iyileşmeye değil bu daha geniş tanımlı orana da bakarak ücret ve işe alım beklentilerini kurmalarını öneririm.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "Temmuz 2026 (25 Eylül 2026'da yayımlandı)",
    eklendiTarihi: "2026-10-14",
    baslik:
      "Temmuz 2026'da 480 yatırım teşvik belgesi düzenlendi, imalat sektörü yine ilk sırada",
    ozet:
      "Sanayi ve Teknoloji Bakanlığı'nın Temmuz 2026 Yatırım Teşvik Bülteni'ne göre bu dönemde 9903 sayılı Karar kapsamında 480 yatırım teşvik belgesi düzenlendi; belgelerde toplam 74,2 milyar TL sabit yatırım ve 11.031 kişilik istihdam öngörüldü. Sektörel dağılımda imalat 353 belge ve 32,2 milyar TL yatırımla ilk sırada yer aldı, onu enerji (24,4 milyar TL) ve madencilik (8,7 milyar TL) izledi; belgelerin 462'si yerli, 18'i yabancı sermayeli firmalara düzenlendi.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/09/25/temmuzda-74-milyar-liralik-yatirima-tesvik/",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: İmalat sektörünün belge sayısı ve yatırım tutarında art arda ilk sırada çıkması, teşvik sisteminin hâlâ üretim yatırımlarına yönelik işlediğini gösteriyor; yeni bir yatırım planlayan imalatçı KOBİ'lere bölgesel teşvik unsurlarını da hesaba katarak başvuru zamanlamasını mali müşavirleriyle birlikte planlamalarını öneririm.",
  },
  {
    kurum: "Hazine ve Maliye Bakanlığı",
    tarih: "7 Ekim 2026 (Eylül 2026 verileri)",
    eklendiTarihi: "2026-10-15",
    baslik:
      "Hazine nakit dengesi eylülde 467,2 milyar TL açık verdi, Ocak-Eylül açığı 1,87 trilyon TL'ye çıktı",
    ozet:
      "Hazine ve Maliye Bakanlığı'nın 7 Ekim 2026'da açıkladığı verilere göre eylülde nakit giderler 1 trilyon 798,3 milyar TL, nakit gelirler 1 trilyon 331,2 milyar TL olarak gerçekleşti; bu da 467,2 milyar TL'lik nakit açığına işaret etti. Faiz dışı nakit denge eylülde 193,3 milyar TL açık verirken, Ocak-Eylül döneminde toplam nakit açığı 1 trilyon 871,3 milyar TL'ye, bu dönemdeki faiz dışı nakit fazlası ise 312,5 milyar TL'ye ulaştı; eylüldeki 302,9 milyar TL'lik net borçlanmanın 237,5 milyar TL'si iç, 65,4 milyar TL'si dış kaynaklı oldu.",
    kaynakUrl:
      "https://www.bloomberght.com/hazine-nakit-dengesi-eylul-de-467-2-milyar-tl-acik-verdi-3790684",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Faiz dışı dengenin yılın ilk dokuz ayında hâlâ fazla vermesi olumlu bir ayrıntı, ama eylül ayının kendisinde bu dengenin açığa dönmesi dikkat çekici. Finansman maliyeti yüksek kalan işletmelere, kamu borçlanma ihtiyacındaki bu dalgalanmayı yıl sonu faiz ve likidite beklentilerini değerlendirirken göz önünde bulundurmalarını öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "13 Ekim 2026 (2026 yılı Ağustos verileri)",
    eklendiTarihi: "2026-10-15",
    baslik:
      "TÜİK: Dış ticaret haddi ağustosta 90,0'a geriledi, ithalat fiyatları ihracattan daha hızlı arttı",
    ozet:
      "Türkiye İstatistik Kurumu'nun 13 Ekim 2026'da açıkladığı dış ticaret endekslerine göre ihracat birim değer endeksi ağustosta yıllık yüzde 8,5, ithalat birim değer endeksi ise yüzde 13,7 arttı; bu ayrışmayla dış ticaret haddi ağustos 2025'teki 94,3 seviyesinden 4,3 puan azalarak 90,0'a geriledi. Takvim etkisinden arındırılmış ihracat miktar endeksi yıllık yüzde 0,4 azalırken, ithalat miktar endeksi yüzde 2,8 geriledi; ihracatta yakıt grubu yüzde 47,1 ile en yüksek fiyat artışını gösterdi.",
    kaynakUrl: "https://www.bloomberght.com/dis-ticaret-haddi-agustos-3791173",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Dış ticaret haddinin gerilemesi, aynı miktarda malı satan bir ihracatçının elde ettiği gelirle giderek daha az ithalat yapabildiği anlamına geliyor. İthal girdi kullanan ihracatçı işletmelere maliyet ve fiyatlama planlarını yalnızca ihracat gelirine değil, bu makas farkına göre de gözden geçirmelerini öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "12 Ekim 2026 (2026 yılı Ağustos verileri)",
    eklendiTarihi: "2026-10-15",
    baslik:
      "TÜİK: Perakende satış hacmi ağustosta yıllık yüzde 10,1 arttı, otomotiv ticareti geriledi",
    ozet:
      "Türkiye İstatistik Kurumu'nun 12 Ekim 2026'da açıkladığı verilere göre perakende ticaret satış hacmi ağustosta geçen yılın aynı ayına kıyasla yüzde 10,1, önceki aya göre ise yüzde 1,4 arttı. Toplam ticaret satış hacmi yıllık yüzde 0,6 artışla sınırlı kalırken, motorlu kara taşıtları ve motosikletlerin toptan ve perakende ticareti ile bakım-onarımı yıllık yüzde 11,2, toptan ticaret hacmi ise yüzde 1,9 geriledi.",
    kaynakUrl: "https://www.bloomberght.com/perakande-satislar-agustos-3791052",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Perakende hacmindeki güçlü artışın toptan ticaret ve otomotivdeki gerilemeyle birlikte görülmesi, büyümenin daha çok tüketiciye yakın satış kanallarında yoğunlaştığını gösteriyor. Perakende satış yapan işletmelere bu ayrışmayı stok ve kampanya planlamasında dikkate almalarını, toptan tedarik zincirinde çalışan işletmelere ise talep yavaşlamasına karşı temkinli bütçe kurmalarını öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih:
      "2 Ekim 2026 (2026 yılı Girişimlerde Bilişim Teknolojileri Kullanımı Araştırması)",
    eklendiTarihi: "2026-10-16",
    baslik:
      "TÜİK: Girişimlerde yapay zeka kullanım oranı bir yılda ikiye katlanarak yüzde 14'e çıktı",
    ozet:
      "Türkiye İstatistik Kurumu'nun 2026 yılı Girişimlerde Bilişim Teknolojileri Kullanımı Araştırması'na göre 10 ve daha fazla çalışanı olan girişimlerde yapay zeka kullanım oranı 2025'teki yüzde 7,5'ten 2026'da yüzde 14'e yükseldi; bu oran 2021'de yüzde 2,7 idi. Kullanım oranı işletme büyüklüğüyle birlikte artıyor: 10-49 çalışanlı girişimlerde yüzde 12,8, 50-249 çalışanlılarda yüzde 17,0, 250 ve üzeri çalışanlılarda yüzde 37,1. Yapay zeka kullanan girişimlerin yüzde 51'i bu teknolojiyi pazarlama veya satış amacıyla kullanırken, henüz kullanmayan girişimler arasında en sık belirtilen engeller uzmanlık eksikliği (yüzde 72,3) ve hukuki belirsizlikler (yüzde 66,4) oldu.",
    kaynakUrl:
      "https://www.bloomberght.com/turkiye-de-yapay-zeka-kullanimi-yaklasik-iki-kat-artti-3790100",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Kullanmama nedenlerinin başında uzmanlık eksikliğinin gelmesi, küçük ve orta ölçekli işletmelerin yapay zekaya geçişte asıl ihtiyacının araç seçimi değil doğru bir yol haritası ve danışmanlık desteği olduğunu gösteriyor. Rakiplerinin önemli bir kısmının bu teknolojiyi kullanmaya başladığı bir dönemde, işletmelere önce pazarlama veya satış gibi görece düşük riskli bir alanda küçük bir pilot uygulamayla başlamalarını öneririm.",
  },
  {
    kurum: "SPK",
    tarih: "3 Eylül 2026 (haftalık bülten)",
    eklendiTarihi: "2026-10-16",
    baslik:
      "SPK, Net Global Endüstriyel Yatırımlar A.Ş.'nin halka arzına onay verdi",
    ozet:
      "Sermaye Piyasası Kurulu, 3 Eylül 2026 tarihli haftalık bülteninde Net Global Endüstriyel Yatırımlar A.Ş.'nin ilk halka arz başvurusunu onayladı. Halka arzda pay başına fiyat 25,52 TL olarak belirlenirken, toplam halka arz büyüklüğünün yaklaşık 2,23 milyar TL olması bekleniyor.",
    kaynakUrl:
      "https://www.cnbce.com/halka-arz/spkdan-milyarlik-halka-arz-onayi-bir-sirket-daha-borsaya-geliyor-h36479",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Halka arz onaylarının bu hızla sürmesi, kurumsallaşma sürecini ilerletmiş şirketler için sermaye piyasasının güncel bir finansman alternatifi olmaya devam ettiğini gösteriyor. Halka arzı bir seçenek olarak değerlendiren büyüme aşamasındaki şirketlere, bağımsız denetim ve kurumsal yönetim hazırlıklarını erken başlatmalarını öneririm.",
  },
  {
    kurum: "TÜBİTAK",
    tarih: "16 Eylül 2026",
    eklendiTarihi: "2026-10-17",
    baslik:
      "TÜBİTAK 1711 Yapay Zekâ Ekosistem Çağrısı'nda başvuru süresi 2 Ekim 2026'ya uzatıldı",
    ozet:
      "TÜBİTAK, yapay zeka çözümüne ihtiyaç duyan şirketleri teknoloji sağlayıcı firmalar, deneyimli üniversite veya kamu araştırma merkezleri ve TÜBİTAK Yapay Zeka Enstitüsü ile konsorsiyum halinde buluşturan 1711 Yapay Zekâ Ekosistem Çağrısı'nın 2026 yılı başvuru son tarihini, sektörden gelen konsorsiyum oluşturma süreçlerinin uzaması talepleri doğrultusunda 2 Ekim 2026 saat 23.59'a kadar uzattı. Çağrıya başvuru yalnızca konsorsiyum yapısıyla yapılabiliyor; konsorsiyumda en az bir teknoloji sağlayıcı firma ve bir araştırma kurumunun yer alması gerekiyor.",
    kaynakUrl:
      "https://tubitak.gov.tr/tr/duyuru/1711-yapay-zeka-ekosistem-2026-yili-cagrisi-basvuru-suresi-guncellendi",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Konsorsiyum şartı, programın asıl zorluğunu çoğu zaman teknik içerikten çok doğru ortaklık yapısını kurmaya taşıyor. Yapay zeka çözümü arayan şirketlere, bir sonraki çağrı döneminde hazır olabilmek için teknoloji sağlayıcı ve araştırma kurumu görüşmelerine şimdiden başlamalarını öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "29 Eylül 2026 (Eylül 2026 verileri)",
    eklendiTarihi: "2026-10-17",
    baslik:
      "TÜİK: Perakende ticaret ve hizmet sektörü güven endeksleri eylülde yükselmeyi sürdürdü",
    ozet:
      "TÜİK'in 29 Eylül 2026'da açıkladığı verilere göre ekonomik güven endeksi ağustostaki 100,6'dan eylülde yüzde 0,7 artışla 101,3'e çıkarak 2023 yılı Haziran ayından bu yana en yüksek seviyeye ulaştı. Alt endekslerde perakende ticaret sektörü güven endeksi yüzde 1,1 artışla 111,3'e, hizmet sektörü güven endeksi ise 111,9 ile değişmeden eşik değerin oldukça üzerinde kaldı; tüketici güven endeksi yüzde 1,3 artışla 91,9'a yükselirken reel kesim (imalat sanayi) güven endeksi yüzde 0,1 artışla 102,5 oldu.",
    kaynakUrl:
      "https://www.cnbce.com/veriler/tuik-duyurdu-ekonomik-guven-endeksi-son-3-yilin-zirvesine-ulasti-h38265",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Perakende ve hizmet sektöründeki güven endekslerinin eşik değerin oldukça üzerinde seyretmesi, tüketici güveninin kendisi hâlâ zayıf kalsa da (91,9) satış kanalındaki işletmelerin kısa vadeli beklentisinin olumlu olduğunu gösteriyor. Perakende ve hizmet işletmelerine yıl sonu kampanya ve stok planlamasını bu ayrışmayı göz önünde bulundurarak yapmalarını öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "3 Ekim 2026",
    eklendiTarihi: "2026-10-18",
    baslik:
      "Eylül ihracatı Cumhuriyet tarihinin en yüksek ikinci aylık rakamına ulaştı, yıllık ihracat OVP hedefini aştı",
    ozet:
      "Ticaret Bakanı Ömer Bolat'ın 3 Ekim 2026'da açıkladığı verilere göre eylül ayı ihracatı geçen yılın aynı ayına kıyasla yüzde 15,4 artışla 26 milyar dolara ulaştı; bu rakam Cumhuriyet tarihinin en yüksek ikinci aylık ihracat değeri oldu. Son 12 aylık ihracat 283,7 milyar dolara çıkarak Orta Vadeli Program'ın 2026 yılı için belirlediği 282 milyar dolarlık hedefi yılın bitmesine üç ay kala aştı; Ocak-Eylül dönemi ihracatı ise yüzde 5,2 artışla 211 milyar dolara ulaştı.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/2026-yili-eylul-ayinda-ihracatimiz-15-4-oraninda-artarak-26-milyar-dolar-oldu-4-ilimizde-uc-haneli-39-ilimizde-cift-haneli-ihracat-artislari-gerceklesti",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: 12 aylık ihracatın yıl bitmeden OVP hedefini aşması olumlu bir sinyal, ama aynı dönemde ithalatın da arttığını ve çeyreklik dış ticaret açığının sürdüğünü unutmamak gerekiyor. İhracatçı işletmelere büyüme rakamını ithalat ve girdi maliyetleriyle birlikte okumalarını öneririm.",
  },
  {
    kurum: "İSO",
    tarih: "1 Ekim 2026 (Eylül 2026 verileri)",
    eklendiTarihi: "2026-10-18",
    baslik:
      "İSO Türkiye İmalat PMI eylülde 47,9'a geriledi, üretim dördüncü ay üst üste azaldı",
    ozet:
      "İstanbul Sanayi Odası'nın S&P Global iş birliğiyle hazırladığı Türkiye İmalat PMI endeksi, ağustostaki 48,1 seviyesinden eylülde 47,9'a geriledi; endeks 50 eşik değerinin altında kalarak sektördeki daralmanın sürdüğüne işaret etti. Üretim dördüncü ay üst üste azalırken yeni ihracat siparişleri de geriledi, girdi maliyetleri enflasyonu ise son dört ayın en yüksek seviyesine çıktı.",
    kaynakUrl:
      "https://www.foreks.com/haber/detay/6abe05dd95016b5817e63393/PICNEWS/tr/iso-imalat-pmi-eylulde-47-9-a-geriledi-01-10-26/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Endeksin art arda dördüncü ay üretim düşüşüne işaret etmesi, imalatçı işletmelerin stok ve yatırım kararlarını temkinli almasını gerektiriyor. Girdi maliyeti artışının sürdüğü bu dönemde fiyatlama kararlarını yalnızca genel enflasyon rakamına değil kendi sektörlerindeki maliyet seyrine göre gözden geçirmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "8 Ekim 2026 (16 Ekim 2026'da duyuruldu)",
    eklendiTarihi: "2026-10-18",
    baslik:
      "Reklam Kurulu 374. toplantısında yanıltıcı indirim ve sosyal medya tanıtımlarına 17,2 milyon TL ceza",
    ozet:
      "Ticaret Bakanlığı Reklam Kurulu, 8 Ekim 2026 tarihli 374'üncü toplantısında 161 dosyayı görüştü; 136 dosyada mevzuata aykırılık tespit ederek durdurma cezasıyla birlikte toplam 17 milyon 176 bin 744 TL idari para cezası uygulanmasına karar verdi. İncelemelerde gerçeği yansıtmayan yüksek oranlı indirim vaatleri, reklam niteliği belirtilmeden paylaşım yapan 32 sosyal medya hesabı ve kuyumculuk sektöründeki indirim reklamları öne çıktı; Bakanlık, 2026'nın ilk dokuz ayında 33 binin üzerinde dosyayı değerlendirerek 249 milyon TL'yi aşan idari para cezası uyguladığını açıkladı.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/10/16/aldatici-reklamlara-17-2-milyon-tl-ceza/",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Sosyal medya hesaplarının reklam niteliğini belirtmeden paylaşım yapması nedeniyle resen incelemeye alınması dikkat çekici; influencer iş birliği yapan veya kendi hesabından tanıtım paylaşan işletmelere her paylaşımda 'reklamdır' ya da benzer bir ibareyi net şekilde kullanmalarını öneririm.",
  },
  {
    kurum: "TCMB",
    tarih: "16 Ekim 2026",
    eklendiTarihi: "2026-10-19",
    baslik:
      "TCMB Ekim 2026 Piyasa Katılımcıları Anketi: yıl sonu enflasyon beklentisi yüzde 29,63'e yükseldi, büyüme beklentisi yüzde 2,9'a geriledi",
    ozet:
      "Türkiye Cumhuriyet Merkez Bankası'nın Ekim 2026'da gerçekleştirdiği Piyasa Katılımcıları Anketi'ne göre cari yıl sonu TÜFE beklentisi önceki anketteki yüzde 29,61'den yüzde 29,63'e yükseldi; 12 ay sonrası enflasyon beklentisi yüzde 23,89'a çıkarken 24 ay sonrası beklenti yüzde 17,94'e geriledi. Katılımcıların 2026 büyüme beklentisi yüzde 3,0'dan yüzde 2,9'a düşerken, Ekim ayı Para Politikası Kurulu toplantısına ilişkin politika faizi beklentisi yüzde 36 olarak kaydedildi.",
    kaynakUrl:
      "https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Istatistikler/Egilim+Anketleri/Piyasa+Katilimcilari+Anketi/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Yıl sonu enflasyon beklentisinin bir kez daha yukarı, büyüme beklentisinin aşağı revize edilmesi önceki ankette de görülen bir eğilimin sürdüğünü gösteriyor. İşletmelere yıl sonu bütçe ve fiyatlama senaryolarını bu güncellenmiş beklentilerle yeniden kontrol etmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "15 Ekim 2026",
    eklendiTarihi: "2026-10-21",
    baslik:
      "Perakende Ticarette Taksitli Satış Yönetmeliği değişti: Bakanlığa taksit sürelerini sınırlama yetkisi verildi",
    ozet:
      "Ticaret Bakanlığı, 15 Ekim 2026 tarihli duyurusuyla Perakende Ticarette Uygulanacak İlke ve Kurallar Hakkında Yönetmelik'te değişiklik yaptığını bildirdi. Konut satışları hariç olmak üzere, perakende işletmelerin tüketicilere yönelik taksitli mal ve hizmet satışlarında taksit sürelerini belirleme ve bu konuda ilave sınırlama getirme yetkisi Bakanlığa verildi; amaç BDDK'nın kredi kartı, alışveriş kredisi ve tüketici finansmanıyla yapılan satışlara ilişkin taksit süresi kararlarıyla perakendedeki diğer taksit yöntemleri arasında uyum sağlamak. Bakanlığın alacağı süre ve sınırlama kararları resmi internet sitesinde ilan edilecek ve ilgili üst meslek kuruluşlarına bildirilecek.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/perakende-ticarette-uygulanacak-ilke-ve-kurallar-hakkinda-yonetmelikte-degisiklik-gerceklestirildi-15-10-2026",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Yönetmelik değişikliği taksit sınırlarını şu an için değiştirmiyor, Bakanlığa bu konuda karar alma yetkisi tanıyor. Taksitli satış veya kampanya planlayan perakende işletmelere, Bakanlığın ilan edeceği süre ve sınırlama kararlarını kampanya takvimini kurmadan önce takip etmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "19 Ekim 2026",
    eklendiTarihi: "2026-10-21",
    baslik:
      "Türkiye-AB arasında Yetkilendirilmiş Yükümlü (YYS) statülerinin karşılıklı tanınmasında teknik çalışmalar son aşamaya geldi",
    ozet:
      "Ticaret Bakanlığı'nın 19 Ekim 2026 tarihli duyurusuna göre, Türkiye ile AB arasındaki Yetkilendirilmiş Yükümlü Statülerinin Karşılıklı Tanınması Anlaşması çerçevesinde, firmaların sertifika ve statü bilgilerinin taraf gümrük idareleri arasında elektronik ortamda paylaşılmasına yönelik teknik çalışmalar son aşamaya geldi. Yetkilendirilmiş yükümlü statüsüne sahip firmaların, bu anlaşmadan ve ileride imzalanacak benzer anlaşmalardan doğacak kolaylıklardan yararlanabilmesi için sertifika bilgilerinin paylaşılmasına YYS E-Başvuru Sistemi (uygulama.gtb.gov.tr/YYSEBasvuru) üzerinden onay vermesi gerekiyor; verilen onay aynı sistemden değiştirilebiliyor.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/yyslerimiz-icin-gumruklerde-ab-ile-karsilikli-tanima-donemi-basliyor",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: AB'ye düzenli ihracat yapan ve Yetkilendirilmiş Yükümlü statüsüne sahip işletmelere, onay metnini YYS E-Başvuru Sistemi üzerinden vakit kaybetmeden doldurmalarını öneririm; onay verilmediği sürece karşılıklı tanıma anlaşmasının sağlayacağı gümrük kolaylıklarından yararlanılamıyor.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "14 Ekim 2026",
    eklendiTarihi: "2026-10-22",
    baslik:
      "Türkiye-AB Gümrük Birliği güncellemesinde e-ticaret, kamu alımları, yatırım ve tarım başlıklarında ilerleme sağlandı",
    ozet:
      "Ticaret Bakanı Ömer Bolat, 14 Ekim 2026'da Brüksel'de yaptığı açıklamada Gümrük Birliği'nin güncellenmesi kapsamındaki dört temel başlıkta (e-ticaret, kamu alımları, yatırımlar ve tarım ürünleri) ilerleme kaydedildiğini bildirdi. Kamu alımlarında temmuzda TBMM'den geçen kanunun ardından ikili anlaşma için analiz sürecinin tamamlandığı ve teknik görüşmelerin başladığı belirtilirken, dijital ticarette Türkiye'nin AB'nin 1 Temmuz 2026'da uygulamaya koyduğu paket başına 3 avroluk tahsilattan muaf tutulduğu açıklandı. Bolat, resmi müzakereler için AB Konseyi'nin Avrupa Komisyonu'na henüz yetki vermediğini, ancak ilgili başlıklarda Komisyon'un yetkili birimleriyle görüşmelerin sürdüğünü aktardı.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakani-omer-bolat-gumruk-birliginin-guncellenmesinde-bazi-alanlarda-ilerleme-kaydedildigini-soyledi",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Resmi müzakere süreci AB Konseyi'nin yetkilendirmesine bağlı olduğundan süreç hâlâ teknik görüşme aşamasında; ancak e-ticarette paket başı tahsilat muafiyetinin sürmesi, AB'ye düşük değerli e-ihracat gönderisi yapan işletmeler için şimdiden somut bir avantaj. İhracatçı müşterilerimize bu dört başlıktaki gelişmeleri önümüzdeki aylarda yakından takip etmelerini öneririm.",
  },
  {
    kurum: "TCMB",
    tarih: "21 Ekim 2026 (Ekim 2026 verileri)",
    eklendiTarihi: "2026-10-23",
    baslik:
      "TCMB verileri: Reel kesim güveni ekimde geriledi, kapasite kullanım oranı hafif yükseldi",
    ozet:
      "Türkiye Cumhuriyet Merkez Bankası'nın 21 Ekim 2026'da açıkladığı İktisadi Yönelim İstatistikleri ve Reel Kesim Güven Endeksi çalışmasına göre, mevsimsellikten arındırılmış Reel Kesim Güven Endeksi ekim ayında 1,4 puan düşüşle 101,1'e geriledi; arındırılmamış endeks ise 102'den 99,8'e indi. Aynı dönemde imalat sanayinde kapasite kullanım oranı mevsimsellikten arındırılmış bazda 0,2 puan artışla yüzde 74,3'e çıktı. Anket, imalat sanayinde faaliyet gösteren 1.965 iş yerinin yanıtlarına dayanıyor; toplam yeni sipariş ve önümüzdeki üç aya dair üretim beklentisi kalemleri zayıflarken, mamul mal stoku, sabit sermaye yatırımı ile istihdam ve ihracat beklentisi kalemleri iyileşti.",
    kaynakUrl: "https://bloomberght.com/reel-kesim-guveni-ekim-de-geriledi-3792066",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Reel kesim güveninde görülen gerileme ile kapasite kullanım oranındaki hafif artışın birlikte gelmesi, imalatçı işletmelerin mevcut siparişi karşılamakta şu an zorlanmadığını ama önümüzdeki üç aya dair beklentisinin zayıfladığını gösteriyor. İmalatçı işletmelere yıl sonu üretim ve stok planlamasını bu ayrışmayı dikkate alarak yapmalarını öneririm.",
  },
  {
    kurum: "TCMB",
    tarih: "22 Ekim 2026",
    eklendiTarihi: "2026-10-23",
    baslik: "TCMB politika faizini 1 puan indirerek yüzde 36'ya çekti",
    ozet:
      "Türkiye Cumhuriyet Merkez Bankası, 22 Ekim 2026 tarihli Para Politikası Kurulu toplantısının ardından yayımladığı 2026-45 sayılı basın duyurusuyla bir hafta vadeli repo ihale faiz oranını yüzde 37'den yüzde 36'ya indirdi. Karar, Eylül ayı toplantısında faizin yüzde 37'de sabit tutulmasının ardından geldi.",
    kaynakUrl:
      "https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Duyurular/Basin/2026/DUY2026-45",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Tek puanlık bu indirim kredi maliyetlerinde hemen büyük bir rahatlama yaratmayabilir. İşletmelere yatırım ve kredi kararlarını tek bir PPK kararına göre değil, önümüzdeki aylardaki indirim eğiliminin sürüp sürmediğine göre planlamalarını öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "19 Ekim 2026",
    eklendiTarihi: "2026-10-24",
    baslik:
      "Ticaret Bakanlığı, İstanbul'da selden etkilenen esnafa 80 milyon TL nakdi destek sağlayacağını açıkladı",
    ozet:
      "Ticaret Bakanı Ömer Bolat, 14-15 Ekim 2026'daki şiddetli yağışlar nedeniyle selden etkilenen İstanbul esnafına 80 milyon TL'lik nakdi destek sağlanacağını duyurdu. Destek, TESKOMB aracılığıyla 19 Ekim Pazartesi günü İstanbul Valiliği emrine gönderilecek; etkilenen esnafın belirlenmesi ve ödemelerin yapılması Valilik koordinasyonunda yürütülecek.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakani-omer-bolat-istanbulda-selden-etkilenen-esnafa-80-milyon-lira-nakdi-destek-saglanacagini-acikladi",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Açıklamada esnaf başına ödenecek tutar, başvuru şartı veya ödeme tarihi gibi ayrıntılar henüz netleşmedi. Selden etkilenen işletmelere, süreci kendi ilçe esnaf odası veya TESKOMB'a bağlı kooperatifleri üzerinden takip etmelerini öneririm.",
  },
  {
    kurum: "Türk Eximbank",
    tarih: "23 Ekim 2026",
    eklendiTarihi: "2026-10-24",
    baslik:
      "Türk Eximbank, Kanada'nın ihracat destek kuruluşu EDC ile mutabakat zaptı imzaladı",
    ozet:
      "Türk Eximbank ile Kanada'nın resmi ihracat destek kuruluşu Export Development Canada (EDC) arasında, iki ülke arasındaki ihracat kredisi iş birliğini güçlendirmeyi amaçlayan bir mutabakat zaptı imzalandı. Anlaşma, Türk ve Kanadalı firmaların Afrika, Orta Doğu-Kuzey Afrika (MENA) ve Orta Asya gibi öncelikli bölgelerdeki üçüncü ülke pazarlarında ortak proje geliştirmesini destekliyor; imza, Türkiye-Kanada Serbest Ticaret Anlaşması müzakerelerinin 30 Kasım haftasında başlayacağının duyurulduğu görüşmeyle aynı güne denk geldi.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/turk-eximbank-ile-kanadanin-ihracat-destek-kurulusu-edc-arasinda-mutabakat-zapti-imzalandi",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Mutabakat zaptı henüz somut bir kredi veya sigorta ürünü vaat etmiyor, çerçeve iş birliği niteliğinde. Afrika, MENA veya Orta Asya'da ortak proje geliştirmeyi planlayan ihracatçı ve yatırımcı firmalara, bu iş birliğin hangi somut finansman araçlarına dönüştüğünü Türk Eximbank'tan takip etmelerini öneririm.",
  },
  {
    kurum: "KVKK",
    tarih: "16 Eylül 2026 (8 Ekim 2026'da Resmî Gazete'de yayımlandı)",
    eklendiTarihi: "2026-10-25",
    baslik:
      "KVKK, kurumsal e-posta ve iş iletişim kanallarının işveren tarafından denetlenmesine ilişkin ilke kararı yayımladı",
    ozet:
      "Kişisel Verileri Koruma Kurulu'nun 16 Eylül 2026 tarihli ve 2026/2035 sayılı ilke kararı, 8 Ekim 2026 tarihli ve 33394 sayılı Resmî Gazete'de yayımlandı. Karar, kurumsal e-posta hesaplarının yanı sıra kurum içi mesajlaşma uygulamaları, CRM/talep yönetim sistemleri ve toplantı platformlarındaki sohbet/kayıt alanlarını da somut olaya göre kapsıyor; iletişim aracının işverene ait olmasının çalışanın tüm yazışmalarına sınırsız erişim hakkı vermediğini, trafik/log kaydı incelemesinin de kişisel veri işleme sayıldığını belirtiyor. İçeriğe erişim, yalnızca trafik verisi denetiminin yetersiz kaldığı istisnai hallerde mümkün; çalışanın önceden somut şekilde bilgilendirilmesi şartı aranıyor ve gizli izleme yöntemleri hukuka aykırı sayılıyor.",
    kaynakUrl:
      "https://www.kvkk.gov.tr/Icerik/6625/Kisisel-Verileri-Koruma-Kurulu-nun-Yeni-Yayinlanan-Karar-Ozetleri",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Çalışanlara kurumsal e-posta veya iletişim aracı tahsis eden işletmelere, denetim yetkisini personel el kitabında tek bir genel cümleyle değil; hangi aracın, hangi kapsamda ve hangi şartlarda denetleneceğini somut şekilde açıklayan bir aydınlatma metniyle desteklemelerini öneririm. Mevcut IT/BT denetim uygulamalarını bu kararla kıyaslamak faydalı olur.",
  },
  {
    kurum: "TCMB",
    tarih: "19 Ekim 2026 (Ağustos 2026 verileri)",
    eklendiTarihi: "2026-10-25",
    baslik:
      "Ağustos 2026 cari işlemler hesabı 4 milyar 53 milyon dolar fazla verdi",
    ozet:
      "Strateji ve Bütçe Başkanlığı'nın 19 Ekim 2026'da yayımladığı Ödemeler Dengesi verilerine göre, Türkiye'nin cari işlemler hesabı ağustos ayında 4 milyar 53 milyon dolar fazla verdi; piyasa beklentisi bu fazlanın 3-3,8 milyar dolar aralığında olacağı yönündeydi. Altın ve enerji hariç cari işlemler hesabı ağustosta 8 milyar 205 milyon dolar fazla kaydederken, 12 aylık kümülatif cari açık 42,1 milyar dolara, Ocak-Ağustos dönemi açığı ise 31,5 milyar dolara ulaştı. Aynı dönemde doğrudan yatırımlarda 141 milyon dolar net giriş, portföy yatırımlarında 1 milyar 34 milyon dolar net çıkış görüldü.",
    kaynakUrl: "https://www.sbb.gov.tr/?p=65334",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Tek aylık fazlanın beklentilerin üzerinde gelmesi olumlu, ama 12 aylık kümülatif açığın hâlâ 42 milyar dolar seviyesinde kalması tabloyu dengeliyor. İşletmelere döviz ve finansman planlamasını yıllıklandırılmış trende bakarak yapmalarını, tek bir aylık veriye göre karar almamalarını öneririm.",
  },
  {
    kurum: "Hazine ve Maliye Bakanlığı",
    tarih: "15 Ekim 2026",
    eklendiTarihi: "2026-10-26",
    baslik:
      "Merkezi yönetim bütçesi eylülde 532,2 milyar TL açık verdi, dokuz aylık açık 1,84 trilyon TL'ye çıktı",
    ozet:
      "Hazine ve Maliye Bakanlığı'nın 15 Ekim 2026'da yayımladığı Eylül 2026 Aylık Bütçe Gerçekleşme Raporu'na göre, merkezi yönetim bütçesi eylül ayında 532,2 milyar TL açık verdi; bütçe giderleri 1 trilyon 785,4 milyar TL'ye, bütçe gelirleri ise 1 trilyon 253,1 milyar TL'ye ulaştı. Faiz dışı denge aynı ay 269,2 milyar TL açık kaydederken, Ocak-Eylül dönemi toplam bütçe açığı 1 trilyon 840,3 milyar TL'ye, faiz dışı fazla ise 410,8 milyar TL'ye ulaştı.",
    kaynakUrl: "https://kmyd.hmb.gov.tr/2026-eylul-ayi-butce-gerceklesme-sonuclari",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Eylül ayındaki açığın yılın en yüksek aylık açığı olması, kamu harcamalarının gelirlerden daha hızlı arttığı bir döneme işaret ediyor. İşletmelere yıl sonu bütçe ve nakit akışı planlarını yalnızca enflasyon ve faiz beklentisine göre değil, kamu maliyesindeki bu seyri de dikkate alarak gözden geçirmelerini öneririm.",
  },
  {
    kurum: "TÜBİTAK",
    tarih: "7 Ekim 2026",
    eklendiTarihi: "2026-10-26",
    baslik:
      "TÜBİTAK 2209-A ve 2209-B Üniversite Öğrencileri Araştırma Projeleri Destekleme Programları'nın 2026 yılı çağrıları açıldı",
    ozet:
      "TÜBİTAK, ön lisans ve lisans öğrencilerine araştırma ve proje yönetimi deneyimi kazandırmayı hedefleyen 2209-A Üniversite Öğrencileri Araştırma Projeleri Destekleme Programı ile öğrenci projelerini sanayinin ihtiyaçlarına yönlendiren 2209-B Üniversite Öğrencileri Sanayiye Yönelik Araştırma Projeleri Desteği Programı'nın 2026 yılı çağrılarını açtı. Başvurular 7 Ekim-11 Kasım 2026 (saat 17.30) arasında TÜBİTAK Yönetim Bilgi Sistemi üzerinden alınıyor; kuruluş yetkilisi e-imza işlemlerinin 23 Kasım 2026'ya kadar tamamlanması gerekiyor.",
    kaynakUrl:
      "https://tubitak.gov.tr/tr/duyuru/2209-universite-ogrencileri-arastirma-projeleri-destekleme-programi-ve-2209-b-universite-ogrencileri-sanayiye-yonelik-arastirma-projeleri-destegi-programi-2026-yili-cagrilari-acildi",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: 2209-B özellikle sanayi kuruluşlarıyla iş birliği içinde yürütülen öğrenci projelerini destekliyor. Ar-Ge departmanı küçük olan KOBİ'lere, üniversiteyle somut bir sanayi sorununu bu program çerçevesinde bir öğrenci projesine dönüştürmeyi değerlendirmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "8 Ekim 2026 (16 Ekim 2026'da duyuruldu)",
    eklendiTarihi: "2026-10-27",
    baslik:
      "Reklam Kurulu 374. toplantısında sosyal medya hesaplarına reklam etiketi ihlali nedeniyle durdurma cezası",
    ozet:
      "Ticaret Bakanlığı Reklam Kurulu, 8 Ekim 2026 tarihli 374. toplantısında 161 dosyayı görüştü; 136 dosya hakkında durdurma cezası uygulanmasına, toplamda 17 milyon 176 bin 744 TL idari para cezası kesilmesine karar verdi. Kurul, resen incelemeye aldığı 32 sosyal medya hesabının paylaşımlarında reklam veya iş birliği olduğunu belirtme yükümlülüğüne uymadığını tespit ederek bu hesaplara durdurma cezası uyguladı. Bakanlığın açıklamasına göre 2026'nın ilk dokuz ayında değerlendirilen 33 binin üzerinde başvuru sonucunda toplam 249 milyon TL'yi aşan idari para cezası kesildi.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakanligi-aldatici-reklamlara-karsi-denetimlerini-kararlilikla-surduruyor",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Kurul artık yalnızca marka hesaplarını değil, içerik üreticisi hesaplarını da resen inceleyip reklam etiketi eksikliğini doğrudan cezalandırıyor. Sosyal medyada içerik üreticisiyle iş birliği yapan işletmelere, paylaşımlarda 'reklamdır' veya 'iş birliğidir' ibaresinin net şekilde yer aldığını düzenli olarak kontrol etmelerini öneririm.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "19 Ekim 2026",
    eklendiTarihi: "2026-10-27",
    baslik:
      "Ankara Temelli'de Rönesans Holding ve Digital Realty iş birliğiyle 4,1 milyar dolarlık veri merkezi yatırımının temeli atıldı",
    ozet:
      "Sanayi ve Teknoloji Bakanı Mehmet Fatih Kacır, Ankara'nın Temelli bölgesindeki Başkent Organize Sanayi Bölgesi'nde kurulacak veri merkezinin temel atma törenine katıldı. İlk etapta 22 megavat kapasiteli tesise 450 milyon dolar altyapı ve bina yatırımı yapılacak; sonraki aşamada 900 milyon dolarlık gelişmiş soğutma sistemi ve bilişim altyapısı eklenecek. Tüm etaplar tamamlandığında bölgedeki toplam sabit sermaye yatırımı 4,1 milyar dolara ulaşacak. Bakan Kacır, bu yatırım ile İstanbul'daki benzer bir yatırımla hedeflenen toplam 200 megavatlık kapasitenin, Türkiye'nin 2030 için belirlediği 1 gigavatlık veri merkezi hedefinin beşte birine denk geldiğini belirtti.",
    kaynakUrl:
      "https://www.foreks.com/haber/detay/6ad6183686baa614dfece4db/AA/tr/bakan-kacir-ankara-temelli-veri-merkezi-temel-atma-toreni-nde-konustu-19-10-26/",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Yatırımın kapasitesi etaplar halinde büyüyecek, bu da bölgedeki bulut ve veri merkezi hizmet arzının önümüzdeki yıllarda kademeli artacağı anlamına geliyor. Veri merkezi veya bulut altyapısına bağımlı büyüme planı yapan teknoloji şirketlerine, bu tür yatırımların bölgesel enerji ve hizmet maliyetlerine olası etkisini zaman içinde takip etmelerini öneririm.",
  },
  {
    kurum: "TOBB",
    tarih: "18 Eylül 2026 (Ocak-Ağustos 2026 verileri)",
    eklendiTarihi: "2026-10-27",
    baslik:
      "TOBB verileri: Yılın ilk 8 ayında kurulan şirket sayısı yüzde 6,4 artışla 75.814'e çıktı",
    ozet:
      "Türkiye Odalar ve Borsalar Birliği'nin (TOBB) açıkladığı verilere göre, 2026 yılının Ocak-Ağustos döneminde kurulan şirket sayısı bir önceki yılın aynı dönemine göre yüzde 6,4 artışla 71.224'ten 75.814'e yükseldi; kooperatiflerle birlikte toplam kuruluş sayısı 76.793'e ulaştı. Kurulan şirketlerin 68.253'ü limited, 7.559'u anonim şirket oldu; limited şirketler toplam sermayenin yüzde 70,1'ini oluşturdu. Aynı dönemde kapanan şirket sayısı yüzde 1,1 azalışla 18.284'te kaldı.",
    kaynakUrl:
      "https://www.dunya.com/ekonomik-veriler/tobb-acikladi-8-ayda-75-bin-814-sirket-kuruldu-haberi-840514",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Yeni kurulan şirket sayısındaki artışa karşın kapanan şirket sayısının aynı oranda gerilememesi, pazara girişin kolaylaştığı ama sürdürülebilirliğin hâlâ zorlu olduğu bir dönemi işaret ediyor. Yeni kurulan şirketlere, büyüme hedeflerini ilk yıldan itibaren somut bir iş planına ve nakit akışı projeksiyonuna bağlamalarını öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "22 Ekim 2026",
    eklendiTarihi: "2026-10-28",
    baslik:
      "TÜİK Tüketici Güven Endeksi ekimde son 38 ayın en sert düşüşüyle 84,8'e geriledi",
    ozet:
      "Türkiye İstatistik Kurumu ile TCMB'nin birlikte yürüttüğü Tüketici Eğilim Anketi'ne göre, mevsimsellikten arındırılmış Tüketici Güven Endeksi eylülde 91,9 iken ekimde aylık bazda yüzde 7,7 azalarak 84,8'e geriledi. Hanenin mevcut maddi durumu alt endeksi yüzde 9,3, gelecek 12 aya ilişkin genel ekonomik durum beklentisi yüzde 9, dayanıklı tüketim malı harcama düşüncesi ise yüzde 5,6 düştü; anketin dört alt kaleminin tamamında gerileme görüldü.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/10/22/tuketici-guven-endeksi-84-8-oldu/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Tüketici güveninde bu kadar geniş tabanlı bir düşüş, özellikle dayanıklı tüketim malı ve yüksek bilinçli alışveriş kararlarına bağlı sektörlerde talebi yakından etkileyebilir. İşletmelere yıl sonu satış ve stok planlamasını bu beklenti daralmasını da hesaba katarak gözden geçirmelerini öneririm.",
  },
  {
    kurum: "TOBB",
    tarih: "23 Ekim 2026 (Ocak-Eylül 2026 verileri)",
    eklendiTarihi: "2026-10-28",
    baslik:
      "TOBB verileri: Eylül'de yeni şirket kuruluşu yıllık bazda geriledi, 9 aylık artış yüzde 5,4'e yavaşladı",
    ozet:
      "Türkiye Odalar ve Borsalar Birliği'nin açıkladığı verilere göre, 2026'nın Ocak-Eylül döneminde kurulan şirket sayısı bir önceki yılın aynı dönemine göre yüzde 5,4 artışla 80.983'ten 85.320'ye yükseldi; bu oran Ocak-Ağustos dönemindeki yüzde 6,4'lük artışa göre bir yavaşlamaya işaret ediyor. Eylül ayında kurulan şirket sayısı 9.506 olup geçen yılın aynı ayına kıyasla yüzde 2,6 azaldı; aynı ay kapanan şirket sayısı ise yıllık bazda yüzde 5,3 geriledi. Kurulan şirketlerin toplam sermayesi eylülde 52,1 milyar TL'ye ulaşarak ağustosa göre yüzde 58,2 arttı.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/10/23/kurulan-sirket-sayisi-9-ayda-yuzde-5-4-artti/",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Yıllık bazda görülen bu aylık gerileme, kuruluş hızındaki ivmenin önceki aylara göre zayıfladığına işaret ediyor. Yeni şirket kurma kararını önümüzdeki çeyreğe bırakan girişimcilere, sermaye yapısı ve nakit akışı planlarını bu yavaşlamayı da göz önünde bulundurarak hazırlamalarını öneririm.",
  },
  {
    kurum: "TCMB",
    tarih: "22 Ekim 2026",
    eklendiTarihi: "2026-10-29",
    baslik:
      "TCMB, beş toplantı sonrasında politika faizini yüzde 37'den yüzde 36'ya indirdi",
    ozet:
      "Türkiye Cumhuriyet Merkez Bankası Para Politikası Kurulu, 22 Ekim 2026 toplantısında bir hafta vadeli repo ihale faiz oranını (politika faizi) yüzde 37'den yüzde 36'ya düşürdü; gecelik borç verme faizi yüzde 40'tan yüzde 39'a, borçlanma faizi ise yüzde 35,5'ten yüzde 34,5'e çekildi. Karar, Eylül toplantısında faizin sabit tutulmasının ardından geldi; Kurul, enflasyondaki yukarı yönlü risklere karşı ihtiyatlı duruşunu sürdüreceğini, gelecek adımların büyüklük ve zamanlamasının veri setine bağlı kalacağını belirtti.",
    kaynakUrl:
      "https://www.capital.com.tr/haberler/tum-haberler/merkez-bankasinin-ekim-2026-faiz-karari-belli-oldu",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: İndirimin büyüklüğü sınırlı olsa da yönün değişmesi, kredi kullanmayı planlayan KOBİ'ler için olumlu bir sinyal. Kurul'un ihtiyatlı dil kullanımı art arda hızlı indirimler gelmeyebileceğini gösteriyor; finansman kararlarını tek bir toplantıya göre değil birkaç aylık eğilime göre planlamalarını öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "Eylül 2026 (5 Ekim 2026'da açıklandı)",
    eklendiTarihi: "2026-10-29",
    baslik:
      "Eylül ihracatı yıllık bazda yüzde 15,4 artışla Cumhuriyet tarihinin en yüksek ikinci aylık rakamına ulaştı",
    ozet:
      "Ticaret Bakanlığı'nın geçici dış ticaret verilerine göre, Eylül 2026 ihracatı bir önceki yılın aynı ayına göre yüzde 15,4 artışla 25,98 milyar dolara çıkarak Cumhuriyet tarihinin en yüksek ikinci aylık ihracat rakamına ulaştı. Aynı ayda ithalat yüzde 5,9 artışla 31,21 milyar dolar olurken, dış ticaret açığı yüzde 24,8 azalışla 5,2 milyar dolara geriledi. Ocak-Eylül dönemi toplam ihracat yüzde 5,2 artışla 211 milyar dolara ulaştı.",
    kaynakUrl:
      "https://www.sbb.gov.tr/2026-yili-eylul-ayi-gecici-dis-ticaret-verileri-aciklandi/",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: İhracattaki bu sıçrama sevindirici, ama ithalatın da artış göstermesi dış ticaret açığındaki iyileşmeyi tek bir aya bakarak kalıcı bir eğilim gibi okumamak gerektiğini gösteriyor. İhracatçı KOBİ'lere bu momentumu yeni pazar ve ürün çeşitlendirme planlarına yansıtmalarını öneririm.",
  },
  {
    kurum: "Hazine ve Maliye Bakanlığı",
    tarih: "15 Ekim 2026 (Eylül 2026 verileri)",
    eklendiTarihi: "2026-10-30",
    baslik:
      "Merkezi yönetim bütçe açığı Eylül'de geçen yıla göre yüzde 72 artarak 532,2 milyar TL'ye çıktı",
    ozet:
      "Hazine ve Maliye Bakanlığı'nın 15 Ekim 2026'da yayımladığı Eylül 2026 Aylık Bütçe Gerçekleşme Raporu'na göre, Eylül'de merkezi yönetim bütçe giderleri 1 trilyon 785,4 milyar TL, bütçe gelirleri 1 trilyon 253,1 milyar TL olarak gerçekleşti ve bütçe açığı 532,2 milyar TL'ye ulaştı; bu tutar geçen yılın aynı ayındaki 309,6 milyar TL'lik açığa göre yüzde 72 artışa işaret ediyor. Faiz dışı denge Eylül'de 269,2 milyar TL açık verirken, Ocak-Eylül döneminde toplam bütçe açığı 1 trilyon 840,3 milyar TL'ye ulaştı.",
    kaynakUrl:
      "https://ms.hmb.gov.tr/uploads/sites/23/2026/10/Eylul-2026-Aylik-Butce-Gerceklesme-Raporu-ce3064fa26249b7e.pdf",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Bütçe açığındaki bu sıçrama, kamu harcamalarının gelirlerden daha hızlı büyüdüğünü gösteriyor ve orta vadede vergi mevzuatında yeni düzenleme ihtimalini gündemde tutuyor. İşletmelere yıl sonu ve 2027 bütçe planlamasını yaparken bu eğilimi de hesaba katmalarını öneririm.",
  },
  {
    kurum: "TÜBİTAK",
    tarih: "16 Eylül 2026 (son başvuru tarihi 2 Ekim 2026'ya uzatıldı)",
    eklendiTarihi: "2026-10-30",
    baslik:
      "TÜBİTAK 1711 Yapay Zeka Ekosistem Çağrısı'nda başvuru süresi konsorsiyum talepleri üzerine uzatıldı",
    ozet:
      "TÜBİTAK, Teknoloji ve Yenilik Destek Programları Başkanlığı (TEYDEB) yürütümündeki 1711 Yapay Zeka Ekosistem 2026 Yılı Çağrısı'nın başvuru süresini, sektörden gelen ve konsorsiyum oluşturma süreçlerinin devam ettiğine ilişkin talepler üzerine 16 Eylül 2026 tarihli duyuruyla 2 Ekim 2026 saat 23:59'a kadar uzattı. Çağrı kapsamında yapay zeka çözümüne ihtiyaç duyan bir müşteri kuruluş, en az bir teknoloji sağlayıcı şirket, bir üniversite veya kamu araştırma merkezi ve TÜBİTAK Yapay Zeka Enstitüsü'nden oluşan bir konsorsiyumun başvurusu bekleniyor.",
    kaynakUrl:
      "https://tubitak.gov.tr/tr/duyuru/1711-yapay-zeka-ekosistem-2026-yili-cagrisi-basvuru-suresi-guncellendi",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Bu dönemin başvurusu kapanmış olsa da, konsorsiyum şartının her yıl aynı hazırlık süresini gerektirdiğini görüyorum. Yapay zeka çözümüne ihtiyaç duyan ve bir teknoloji sağlayıcıyla iş birliği kurabilecek firmalara, bir sonraki çağrı dönemine konsorsiyum ortaklarını şimdiden belirleyerek hazırlanmalarını öneririm.",
  },
  {
    kurum: "SPK",
    tarih: "3 Ekim 2026 (30 Ekim 2026 seans sonuna kadar geçerli)",
    eklendiTarihi: "2026-10-30",
    baslik:
      "SPK, kredili işlemlerde esnetilmiş özkaynak oranı tedbirini 30 Ekim'e kadar uzattı",
    ozet:
      "Sermaye Piyasası Kurulu, Borsa İstanbul'da 17 Eylül 2026'da yaşanan fon piyasası dalgalanmasının ardından getirdiği, kredili sermaye piyasası işlemlerinde özkaynak oranının esnetilerek uygulanmasına ilişkin tedbirin süresini 3 Ekim 2026 tarihli kurul kararıyla 30 Ekim 2026 seans sonuna kadar uzattı. Tedbir, ilk kez Eylül ayındaki fon krizinin ardından devreye alınmış ve o tarihten bu yana kademeli olarak uzatılmıştı.",
    kaynakUrl:
      "https://www.dunya.com/ekonomi/spkdan-kredili-islemler-icin-yeni-karar-sure-30-ekime-uzatildi-haberi-842452",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Tedbirin art arda uzatılması, piyasadaki kırılganlığın henüz tam geçmediğine işaret ediyor. Kredili işlem kullanan veya halka arza hazırlanan şirketlere, bu tür geçici tedbirlerin süresini düzenli takip etmelerini ve finansman planlarını tek bir tedbirin kalıcı olacağı varsayımıyla kurmamalarını öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "27 Ekim 2026 (Eylül 2026 verileri)",
    eklendiTarihi: "2026-10-31",
    baslik:
      "TÜİK: Eylül 2026'da işsizlik oranı 0,5 puan artışla yüzde 8,4'e yükseldi",
    ozet:
      "Türkiye Cumhurbaşkanlığı Strateji ve Bütçe Başkanlığı'nın 27 Ekim 2026'da açıkladığı TÜİK verilerine göre mevsim etkisinden arındırılmış işsizlik oranı Eylül'de bir önceki aya göre 0,5 puan artarak yüzde 8,4'e yükseldi; işsiz sayısı 198 bin kişi artışla 2 milyon 967 bine çıktı. İstihdam edilenlerin sayısı 49 bin kişi azalarak 32 milyon 445 bine, istihdam oranı yüzde 48,3'e geriledi; 15-24 yaş grubunda işsizlik oranı 1,6 puan artışla yüzde 14,8'e yükselirken geniş tanımlı atıl işgücü oranı yüzde 31,2 oldu.",
    kaynakUrl: "https://www.sbb.gov.tr/?p=65538",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Ağustos'taki gerilemenin ardından işsizliğin tekrar yükselmesi, istihdam piyasasının dalgalı bir seyir izlediğini gösteriyor. İşe alım ve ücret planlarını tek bir aylık veriye göre değil, birkaç aylık eğilime bakarak kurmalarını öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "8 Ekim 2026",
    eklendiTarihi: "2026-10-31",
    baslik:
      "Dış Ticaret Beklenti Anketi: 2026 son çeyrek için ihracat beklentisi 100'ün altına indi, ithalat beklentisi yükseldi",
    ozet:
      "Ticaret Bakanlığı'nın 1-16 Eylül 2026 döneminde 1.228 firmayla gerçekleştirdiği Dış Ticaret Beklenti Anketi'nin 2026 yılı 4. çeyrek sonuçlarına göre İhracat Beklenti Endeksi önceki çeyreğe kıyasla 4,6 puan düşüşle 96,9'a inerek 100 referans değerinin altına geçti. İthalat Beklenti Endeksi ise 12,7 puan artışla 115,4'e çıktı; ankete göre firmaların ihracatta en çok hedeflediği ülkeler ABD, Avustralya ve Almanya oldu.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakanligi-dis-ticaret-beklenti-anketini-yayimladi",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: İhracat beklentisinin kötümser bölgeye geçerken ithalat beklentisinin yükselmesi, dördüncü çeyrek bütçesini yalnızca son ay rakamlarına göre kuran ihracatçı işletmeler için ayrı bir sinyal. Sipariş ve nakit akışı planlarını bu anket sonuçlarıyla birlikte gözden geçirmelerini öneririm.",
  },
  {
    kurum: "TÜBİTAK",
    tarih: "13 Ekim 2026",
    eklendiTarihi: "2026-11-01",
    baslik:
      "BiGG Yatırım Programı 2026 yılı 1. çağrısında 91 girişimciye Mükemmeliyet Mührü verildi",
    ozet:
      "TÜBİTAK, Türkiye'nin ilk yatırım tabanlı girişimcilik destek programı olan BiGG Yatırım Programı'nın 2026 yılı birinci çağrısının sonuçlarını 13 Ekim 2026'da açıkladı. Çağrıya 2.844 girişimci iş fikriyle başvurdu; 104 uygulayıcı kuruluştan hızlandırma desteği alan 1.291 adaydan 436'sının iş planı olgunlaştırılarak değerlendirildi ve toplam 91 girişimci Mükemmeliyet Mührü almaya hak kazandı. Mührü alan girişimciler TÜBİTAK BiGG Fonu ile sözleşme imzalayıp şirketlerini kurarak teknoloji odaklı iş planlarını yürütecek; program kapsamında kurulan şirket sayısı bu turla birlikte 2.770'e ulaştı.",
    kaynakUrl:
      "https://tubitak.gov.tr/tr/duyuru/bigg-yatirim-2026-yili-1-cagrisinin-sonuclari-belli-oldu",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Mükemmeliyet Mührü almak yatırımın kendisi değil, TÜBİTAK BiGG Fonu'nun detaylı incelemesine giden bir ön onay. Mührü alan girişimcilere şirket kuruluşunu TÜBİTAK'ın yönlendirmesini bekleyerek, TOBB'un sağladığı kolaylıklardan yararlanacak şekilde planlamalarını öneririm.",
  },
  {
    kurum: "TÜBİTAK",
    tarih: "21 Ekim 2026 (26 Ekim 2026'da duyuruldu)",
    eklendiTarihi: "2026-11-01",
    baslik:
      "TÜBİTAK 1509 kapsamında Eureka Network Türkiye-İspanya 2026 çağrısı açıldı",
    ozet:
      "TÜBİTAK, Uluslararası Sanayi Ar-Ge Projeleri Destekleme Programı (1509) kapsamında Eureka Network Türkiye-İspanya 2026 yılı çağrısını 21 Ekim 2026'da açtı. Sermaye şirketi statüsündeki Türk firmalarının İspanya'dan en az bir şirketle birlikte başvurabildiği çağrıda, akıllı üretim ve endüstriyel dijitalleşme, enerji ve akıllı altyapı, akıllı hareketlilik, drone ve lojistik ile tarım-gıda öncelikli alanlar arasında sayılıyor; ancak tüm tematik alanlara açık. Başvuru süreci iki aşamalı: önce ortakların birlikte sunduğu uluslararası EUREKA başvurusu, ardından TÜBİTAK 1509'a ulusal başvuru yapılıyor. Uluslararası çağrı 3 Mart 2027'de kapanacak.",
    kaynakUrl:
      "https://tubitak.gov.tr/tr/duyuru/eureka-network-turkiye-ispanya-2026-yili-cagrisi-acildi",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: İspanya'dan bir sanayi ortağı bulabilen firmalara, başvuru süresi uzun görünse de önce EUREKA'nın uluslararası aşamasını ortaklarıyla birlikte zamanında tamamlamalarını öneririm; ulusal 1509 başvurusu bu aşamayı geçen projeler için açılıyor.",
  },
  {
    kurum: "TCMB",
    tarih: "22 Ekim 2026",
    eklendiTarihi: "2026-11-02",
    baslik:
      "TCMB, Ocak 2026'dan sonra ilk kez faiz indirdi: Politika faizi yüzde 36'ya çekildi",
    ozet:
      "Türkiye Cumhuriyet Merkez Bankası Para Politikası Kurulu, 22 Ekim 2026 tarihli toplantısında bir hafta vadeli repo ihale faiz oranını 100 baz puan indirerek yüzde 37'den yüzde 36'ya düşürdü. Kurul ayrıca gecelik borç verme faizini yüzde 40'tan yüzde 39'a, gecelik borçlanma faizini yüzde 35,5'ten yüzde 34,5'e çekti; bu karar, Ocak 2026'daki indirimden sonra beş toplantı boyunca sabit kalan faizde ilk değişiklik oldu.",
    kaynakUrl:
      "https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Duyurular/Basin/2026/DUY2026-45",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Tek bir indirim henüz kalıcı bir eğilim anlamına gelmiyor. Yıl başından beri sabit faize göre bütçe yapan işletmelere, finansman ve yatırım kararlarını bu yeni seviyeyle, aralık toplantısını da bekleyerek yeniden değerlendirmelerini öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "30 Ekim 2026 (Ekim 2026 verileri)",
    eklendiTarihi: "2026-11-02",
    baslik:
      "TÜİK: Ekonomik Güven Endeksi Ekim'de yüzde 3,9 düşüşle yeniden 100 eşiğinin altına indi",
    ozet:
      "TÜİK'in 30 Ekim 2026'da açıkladığı verilere göre Ekonomik Güven Endeksi, Eylül'deki 101,3 seviyesinden yüzde 3,9 düşüşle 97,3'e geriledi ve yeniden 100 referans değerinin altına indi. Beş alt endeksten üçü geriledi; en sert düşüş yüzde 7,7 ile tüketici güveninde yaşanırken (91,9'dan 84,8'e), reel kesim (imalat sanayi) güveni yüzde 1,4 düşüşle 101,1'e, hizmet sektörü güveni yüzde 2,4 düşüşle 109,2'ye indi; perakende ticaret ve inşaat sektörlerinde ise sınırlı artış görüldü.",
    kaynakUrl:
      "https://www.forbes.com.tr/haberler/ekonomik-guven-endeksi-ekim-ayinda-97-3-seviyesine-geriledi",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Endeksin yeniden eşiğin altına inmesi, özellikle tüketici güvenindeki sert düşüş nedeniyle iç talebe dayalı işletmelerin yıl sonu satış öngörülerini temkinli güncellemesi gerektiğine işaret ediyor; tek bir ayın verisine değil birkaç aylık eğilime göre karar vermelerini öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "3 Kasım 2026",
    eklendiTarihi: "2026-11-03",
    baslik:
      "TÜİK Ekim 2026 enflasyon verilerini açıkladı: Yıllık TÜFE yüzde 29,77'ye geriledi",
    ozet:
      "Türkiye İstatistik Kurumu'nun 3 Kasım 2026'da açıkladığı verilere göre tüketici fiyatları ekimde aylık yüzde 2,58, yıllık bazda yüzde 29,77 arttı; aylık artış, piyasa beklentisi olan yüzde 2,20'nin üzerinde gerçekleşti. Aynı dönemde üretici fiyatları (Yİ-ÜFE) aylık yüzde 1,65, yıllık yüzde 27,41 arttı.",
    kaynakUrl:
      "https://www.gzt.com/ekonomi/2026-ekim-enflasyonu-yuzde-kac-oldu-tuik-aylik-ve-yillik-enflasyon-verileri-aciklandi-4275027",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Aylık artışın piyasa beklentisinin üzerinde kalması, yıl sonu enflasyon hedefine ulaşmanın göründüğünden daha zor olabileceğine işaret ediyor. İşletmelere kasım ve aralık ayı fiyat ve bütçe revizyonlarını tek bir aylık rakama değil, son üç ayın eğilimine göre yapmalarını öneririm.",
  },
  {
    kurum: "KOSGEB",
    tarih: "12 Ekim 2026 (son başvuru 31 Ekim 2026)",
    eklendiTarihi: "2026-11-03",
    baslik:
      "KOSGEB Girişimci Destek Programı İş Geliştirme Desteği'nde 2026 yılı 3. dönem başvuruları 31 Ekim'de kapandı",
    ozet:
      "KOSGEB, Girişimci Destek Programı kapsamındaki İş Geliştirme Desteği'nin 2026 yılı üçüncü dönem başvurularını 12-31 Ekim 2026 tarihleri arasında aldı. Program, kuruluşu üzerinden en fazla 3 yıl geçmiş; imalat, bilgisayar programlama, bilişim altyapısı, veri işleme ve Ar-Ge alanlarında faaliyet gösteren işletmelere harcamalarının yüzde 80'i oranında, faizsiz ve 2.250.000 TL'ye kadar geri ödemeli destek sağladı; genç, kadın, engelli, gazi veya şehit yakını girişimcilerde bu tutar 2,5 milyon TL'ye çıktı. Teknogirişim rozeti olan işletmelerde 3 yıllık kuruluş şartı aranmadı.",
    kaynakUrl:
      "https://www.yatirimx.com.tr/ekonomi/kosgebden-girisimcilere-25-milyon-tllik-destek-son-tarih-31-ekim/26530",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Bu dönemi kaçıran veya henüz 3 yılını doldurmamış girişimcilere, KOSGEB'in bu desteği yılda üç dönem halinde açtığını hatırlatıp bir sonraki döneme Teknogirişim rozeti veya girişimcilik eğitimi sertifikası gibi ön şartları şimdiden tamamlayarak hazırlanmalarını öneririm.",
  },
  {
    kurum: "KVKK",
    tarih: "10 Eylül 2026'da kamuoyuna duyuruldu",
    eklendiTarihi: "2026-11-03",
    baslik:
      "KVKK, müşteri bilgilerini internet sitesinde herkesin erişimine açık bırakan bir giyim mağazasına 200 bin TL idari para cezası verdi",
    ozet:
      "Kişisel Verileri Koruma Kurulu, bir müşterinin vermediği bir siparişe ait bildirim alması üzerine yaptığı şikayeti değerlendirdi ve ilgili giyim mağazasının internet sitesinde müşterilerin ad, soyad, üyelik ve telefon bilgilerinin sınırsız bir kitlenin erişimine açık şekilde yer aldığını tespit etti. Kurul, veri sorumlusunun kişisel verilerin güvenliğini sağlayacak uygun teknik ve idari tedbirleri almadığına karar vererek 200 bin TL idari para cezası uyguladı.",
    kaynakUrl:
      "https://www.ekonomist.com.tr/gundem/vermedigi-siparisin-mesaji-geldi-giyim-magazasina-200-bin-tl-ceza-78576",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Online satış yapan işletmelere, üyelik ve sipariş bilgilerinin yer aldığı panel veya sayfaların dışarıdan erişime tamamen kapalı olduğunu düzenli aralıklarla test etmelerini öneririm; bu tür ihlaller çoğunlukla kötü niyetten değil, basit bir yetkilendirme veya erişim ayarı hatasından kaynaklanıyor.",
  },
  {
    kurum: "Hazine ve Maliye Bakanlığı",
    tarih: "30 Ekim 2026",
    eklendiTarihi: "2026-11-04",
    baslik:
      "Hazine, Kasım 2026-Ocak 2027 döneminde 912,4 milyar TL iç borçlanma planladığını açıkladı",
    ozet:
      "Hazine ve Maliye Bakanlığı, 30 Ekim 2026'da açıkladığı üç aylık iç borçlanma stratejisine göre Kasım 2026-Ocak 2027 döneminde 946,9 milyar TL'lik iç borç servisine karşılık 912,4 milyar TL iç borçlanma yapmayı planlıyor. Aylık dağılımda Kasım için 123,4 milyar TL, Aralık için 117,5 milyar TL borçlanma öngörülürken, Ocak 2027 706,9 milyar TL'lik borç servisiyle dönemin en yoğun ayı olacak; bu tutarın 456,5 milyar TL'si piyasadan, 165 milyar TL'si doğrudan satışlardan, 50 milyar TL'si kamuya satışlardan karşılanacak.",
    kaynakUrl:
      "https://www.bloomberght.com/hazine-912-4-milyar-liralik-ic-borclanmaya-gidecek-3792951",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Ocak ayındaki borçlanma yoğunluğu, yıl başında kamu kağıtlarına olan talebi ve faiz ortamını etkileyebilir. Kredi veya tahvil bazlı finansman planlayan işletmelere, yıl başı faiz beklentilerini bu takvimle birlikte değerlendirmelerini öneririm.",
  },
  {
    kurum: "Türk Patent",
    tarih: "31 Ekim 2026 (33416 sayılı Resmî Gazete)",
    eklendiTarihi: "2026-11-04",
    baslik:
      "TÜRKPATENT, KOBİ'lerin ilk patent başvurularına %75, yapay zeka alanındaki başvurulara %50 ücret indirimi getirdi",
    ozet:
      "Türk Patent ve Marka Kurumu'nun 2026 yılı ücret tarifesinde yaptığı ve 31 Ekim 2026 tarihli, 33416 sayılı Resmî Gazete'de yayımlanan değişiklikle, ilk kez patent başvurusunda bulunan ve KOBİ vasfı belgesine sahip işletmelerin başvuru, araştırma ve inceleme raporu ücretlerinde %75 indirim uygulanacak. Yapay zeka alanındaki (G06N IPC sınıfı) patent başvurularında ise acil araştırma raporu düzenleme ücretinde %50 indirim getirildi; işlemler TÜRKPATENT Elektronik Başvuru Sistemi (EPATS) üzerinden yürütülüyor.",
    kaynakUrl:
      "https://www.turkpatent.gov.tr/haberler/kobilerin-ilk-patent-basvurularina-ve-yapay-zeka-alanindaki-acil-arastirma-raporlarina-indirim",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: İlk patent başvurusunu erteleyen KOBİ'lere, bu yüzde 75'lik ücret indirimi nedeniyle başvuruyu şimdi değerlendirmelerini öneririm. Yapay zeka alanında ürün geliştiren girişimler için acil araştırma raporu indirimi de tescil sürecini hızlandırmak isteyenlere bir fırsat olabilir.",
  },
  {
    kurum: "KOSGEB",
    tarih: "3 Kasım 2026",
    eklendiTarihi: "2026-11-04",
    baslik:
      "KOSGEB, sel ve taşkın felaketinden etkilenen KOBİ'lere faiz/kâr payı desteği duyurdu",
    ozet:
      "KOSGEB, 2026 yılında sel veya taşkından etkilenip valiliklerce hasar tespiti yapılan mikro ve küçük ölçekli işletmelere yönelik Acil Durumlar Desteği kapsamında düşük faizli kredi imkanı açıkladı. Küçük işletmeler 1 milyon TL'ye, mikro işletmeler 500 bin TL'ye kadar işletme sermayesi kredisi kullanabiliyor; 24 ay vadeli, 6 ay ödemesiz bu kredinin faiz/kâr payının tamamı KOSGEB tarafından karşılanıyor ve harcama belgesi aranmıyor. Başvurular, resmi hasar tespitine dayanılarak 31 Aralık 2026'ya kadar anlaşmalı bankalar üzerinden alınacak.",
    kaynakUrl:
      "https://www.kosgeb.gov.tr/site/tr/genel/detay/9505/kosgebden-sel-ve-taskin-felaketlerinden-etkilenen-kobilere-faizkr-payi-destegi",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Sel veya taşkından zarar gören mikro ve küçük işletmelere, hasar tespiti belgelerini valilik ve ilgili kurumlardan vakit kaybetmeden tamamlamalarını öneririm; anlaşmalı banka protokolleri henüz netleşmediği için belgeleri hazır bulundurmak süreci hızlandırabilir.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "3 Temmuz 2025 (Resmi Gazete)",
    eklendiTarihi: "2026-11-04",
    baslik:
      "Teknogirişim Rozeti: Teknoloji ve yenilik odaklı girişimlerin belgelendirilmesi yönetmeliği",
    ozet:
      "Sanayi ve Teknoloji Bakanlığı'nın Teknoloji ve Yenilik Odaklı Girişimlerin Belirlenmesi ve Belgelendirilmesine Dair Yönetmeliği 3 Temmuz 2025 tarihli Resmi Gazete'de yayımlandı. Başvurular teknogirisim.sanayi.gov.tr portalı üzerinden alınıyor. Girişimin kuruluşundan itibaren en fazla 15 yıl geçmiş olması gerekiyor, rozet verildiği tarihten itibaren 3 yıl geçerli ve olumsuz karara karşı bildirimden itibaren 15 iş günü içinde itiraz edilebiliyor. Rozet, KOSGEB Yapay Zeka Kredisi başvurusunun şartları arasında yer alıyor.",
    kaynakUrl: "https://teknogirisim.sanayi.gov.tr",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: KOSGEB Yapay Zeka Kredisi'ne başvurmayı düşünen girişimler için rozet, sürecin ilk adımı haline geldi; bu nedenle kuruluş yılınızı ve yenilik odağınızı baştan değerlendirmenizi öneririm. Başvuru adımlarını ve kimlerin uygun olabileceğini hazırladığım rehberde anlattım: /blog/teknogirisim-rozeti-nedir-kimler-alabilir-nasil-alinir-2026",
  },
  {
    kurum: "TÜİK",
    tarih: "22 Ekim 2026",
    eklendiTarihi: "2026-11-05",
    baslik:
      "TÜİK: Tüketici Güven Endeksi Ekim'de son 38 ayın en sert düşüşüyle 84,8'e geriledi",
    ozet:
      "TÜİK ve TCMB'nin birlikte yürüttüğü Tüketici Eğilim Anketi'ne göre Tüketici Güven Endeksi, Eylül'deki 91,9 puandan Ekim'de 84,8'e inerek aylık bazda yüzde 7,7 geriledi; bu düşüş son 38 ayın en sert aylık gerilemesi olarak kaydedildi. Endeksi oluşturan dört alt göstergenin tamamında azalış görüldü: hanenin mevcut maddi durumu yüzde 9,3 düşüşle 68,3'e, gelecek 12 aya ilişkin genel ekonomik durum beklentisi ise yüzde 9 düşüşle 81,7'ye indi.",
    kaynakUrl:
      "https://www.capital.com.tr/haberler/tum-haberler/tuketici-guven-endeksi-ekimde-aylik-bazda-yuzde-77-azalarak-848-oldu",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Tüketici güvenindeki bu sert düşüş, özellikle iç pazara satış yapan işletmelerin dördüncü çeyrek talep tahminlerini yeniden gözden geçirmesini gerektirebilir. Bütçe ve stok planlarını yalnızca geçmiş ayların satış trendine değil, bu güven kaybına da bakarak kurmalarını öneririm.",
  },
  {
    kurum: "KGK",
    tarih: "2 Kasım 2026",
    eklendiTarihi: "2026-11-05",
    baslik:
      "KGK, 2026-2030 Stratejik Planı'nı yayımladı: risk temelli denetim gözetimi ve yapay zekâ destekli dijital dönüşüm hedefleniyor",
    ozet:
      "Kamu Gözetimi, Muhasebe ve Denetim Standartları Kurumu (KGK), 660 sayılı KHK'nın 9/1-j maddesi kapsamında hazırladığı 2026-2030 Stratejik Planı'nı 2 Kasım 2026'da kurumsal internet sitesine ekleyerek yayımladı. Plan, beş temel amaç ve 18 hedef altında raporlama standartlarının güncellenmesini, risk temelli denetim gözetimini, mesleki yetkinliğin artırılmasını ve yapay zekâ destekli risk analiziyle dijital dönüşümü kapsıyor. Denetim raporlarının 60 gün içinde zaman damgalı elektronik ortamda saklanması şimdilik bir hedef olarak yer alıyor, planın kendisi bu uygulamayı henüz zorunlu kılmıyor.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/11/02/kgk-2026-2030-stratejik-planinin-yayimlandi/",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Bağımsız denetime tabi şirketlere, planın işaret ettiği risk temelli gözetim ve dijital raporlama yönündeki eğilimi şimdiden takip etmelerini öneririm. XBRL tabanlı raporlama ve elektronik saklama gibi hedefler zamanla zorunluluğa dönüşebilir; bu konuyu denetim firmasıyla erken konuşmak faydalı olabilir.",
  },
  {
    kurum: "İSO",
    tarih: "2 Kasım 2026 (Ekim 2026 verileri)",
    eklendiTarihi: "2026-11-06",
    baslik:
      "İSO Türkiye İmalat PMI Ekim'de 47,3'e geriledi, endeks 31 aydır 50 eşiğinin altında",
    ozet:
      "İstanbul Sanayi Odası'nın S&P Global ile birlikte yayımladığı Türkiye İmalat PMI, Ekim 2026'da Eylül'deki 47,9 seviyesinden 47,3'e geriledi; endeks böylece 31 aydır 50 referans eşiğinin altında kalmaya devam etti. Takip edilen 10 sektörden sadece biri Ekim'de üretimini artırabildi, girdi maliyetlerindeki artış ise birçok sektörde hızlandı.",
    kaynakUrl:
      "https://www.capital.com.tr/haberler/tum-haberler/iso-turkiye-imalat-pmi-ekimde-473e-geriledi",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Endeksin aylardır 50 eşiğinin altında seyretmesi, imalat tarafında talep daralmasının süregen bir sorun haline geldiğini gösteriyor. Üretim ve stok planlarını yalnızca kendi sipariş defterinize göre değil, bu tür sektör genelindeki eğilimlere bakarak da gözden geçirmenizi öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "28 Ekim 2026 (Eylül 2026 verileri)",
    eklendiTarihi: "2026-11-06",
    baslik:
      "Eylül 2026 dış ticaret açığı yıllık %25,8 daraldı, ihracat ithalatın önüne geçti",
    ozet:
      "TÜİK ve Ticaret Bakanlığı verilerine göre Eylül 2026'da ihracat yıllık %15,3 artışla 25,97 milyar dolara, ithalat %5,6 artışla 31,13 milyar dolara ulaştı. Dış ticaret açığı bir önceki yılın aynı ayına göre %25,8 azalarak 5,16 milyar dolara geriledi; ihracatın ithalatı karşılama oranı da %76,4'ten %83,4'e yükseldi.",
    kaynakUrl:
      "https://www.sbb.gov.tr/2026-yili-eylul-ayi-dis-ticaret-verileri-aciklandi/",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Karşılama oranındaki iyileşme olumlu bir sinyal, ancak dokuz aylık toplam açığın hâlâ geçen yıla göre yüksek seyrettiğini de göz önünde bulundurmak gerekiyor. İhracatçı firmalara tek bir aylık rakama değil, yıl başından bu yana olan eğilime göre karar vermelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "8 Ekim 2026",
    eklendiTarihi: "2026-11-06",
    baslik:
      "Reklam Kurulu 374. toplantısında 136 dosyaya durdurma, toplam 17,2 milyon TL idari para cezası",
    ozet:
      "Ticaret Bakanlığı Reklam Kurulu, 8 Ekim 2026 tarihli 374. toplantısında 161 dosyayı görüştü; 136 dosyanın mevzuata aykırı olduğunu tespit ederek reklam durdurma kararı aldı ve toplam 17 milyon 176 bin 744 TL idari para cezası uyguladı. İncelemelerde gerçeğe aykırı indirim kampanyaları, sosyal medya fenomenlerinin gizli reklamları ve kuyumculuk sektöründeki tanıtımlar öne çıktı.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/10/16/aldatici-reklamlara-17-2-milyon-tl-ceza/",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Gizli reklam ve gerçeğe aykırı indirim başlıklarının art arda gelen toplantılarda tekrar etmesi, bu konuların artık rastgele değil sistematik olarak denetlendiğini gösteriyor. Sosyal medya fenomenleriyle çalışan veya kampanya dönemlerinde indirim ilanı yayınlayan işletmelere, onay sürecini bu iki başlığa göre bir kez daha kontrol etmelerini öneririm.",
  },
  {
    kurum: "TCMB",
    tarih: "22 Ekim 2026",
    eklendiTarihi: "2026-11-07",
    baslik:
      "TCMB politika faizini beş toplantı sonra ilk kez indirdi: %37'den %36'ya",
    ozet:
      "Türkiye Cumhuriyet Merkez Bankası Para Politikası Kurulu, 22 Ekim 2026 tarihli toplantısında bir hafta vadeli repo ihale faizini 100 baz puan indirerek %37'den %36'ya çekti; gecelik borç verme faizi %40'tan %39'a, borçlanma faizi ise %35,5'ten %34,5'e indirildi. Kurul, kararı son dönem enflasyon verileri ve öncü göstergelerin ana eğilimdeki gerilemeyi teyit etmesine dayandırdı; enflasyon görünümünde kalıcı bir bozulma olması halinde adımların geri çevrilebileceğini de vurguladı.",
    kaynakUrl:
      "https://www.capital.com.tr/haberler/tum-haberler/merkez-bankasinin-ekim-2026-faiz-karari-belli-oldu",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Beş toplantı sonra gelen bu ilk indirim kademeli bir gevşeme sürecinin başlangıcı olabilir, ancak Kurul'un 'toplantı bazlı ve ihtiyatlı' vurgusu önümüzdeki aylarda hızlı bir düşüş beklenmemesi gerektiğini gösteriyor. Finansman kararlarını tek bir toplantıya değil, bu kademeli sürece göre planlamanızı öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "3 Kasım 2026",
    eklendiTarihi: "2026-11-07",
    baslik:
      "Ekim 2026 enflasyonu yıllık %29,77'ye çıktı, dört aylık düşüş serisi sona erdi",
    ozet:
      "TÜİK'in 3 Kasım 2026'da açıkladığı verilere göre tüketici fiyat endeksi Ekim'de aylık %2,58, yıllık %29,77 arttı; böylece eylül ayındaki %29,73 seviyesinin ardından dört aylık gerileme eğilimi kesintiye uğradı. Yıllık artışa en çok ulaştırma (%36,39) ile konut, su, elektrik ve gaz grubu (%40,24) katkı yaparken, yurt içi üretici fiyatlarında yıllık artış %27,41 olarak kaydedildi.",
    kaynakUrl:
      "https://www.capital.com.tr/haberler/tum-haberler/tuik-2026-yili-ekim-ayi-enflasyon-rakamlarini-acikladi",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Dört aylık düşüş serisinin kesilmesi tek başına trendin tersine döndüğü anlamına gelmiyor, ama özellikle ulaştırma ve konut/enerji kalemlerindeki yüksek artış, fiyatlama ve bütçe kararlarında bu iki grubu ayrıca izlemeyi gerektiriyor.",
  },
  {
    kurum: "Gelir İdaresi Başkanlığı",
    tarih: "11 Ekim 2026 (33397 sayılı Resmî Gazete)",
    eklendiTarihi: "2026-11-08",
    baslik:
      "VUK 596 Sıra No'lu Genel Tebliğ: Zorunlu e-Tebligat'a geçiş için başvuru süresi 30 Kasım 2026'da doluyor",
    ozet:
      "Hazine ve Maliye Bakanlığı'nın 11 Ekim 2026 tarihli ve 33397 sayılı Resmî Gazete'de yayımladığı 596 Sıra No'lu Vergi Usul Kanunu Genel Tebliği, elektronik tebligat sisteminin usul ve esaslarını yeniden düzenledi ve 456 Sıra No'lu Tebliğ'i yürürlükten kaldırdı. Tebliğ öncesinde sisteme dahil olmamış, zorunluluk kapsamındaki kurumlar vergisi mükellefleri ile gerçek usulde vergilendirilen gelir vergisi mükelleflerinin başvurusu için son tarih 30 Kasım 2026 olarak belirlendi; elektronik tebligat, sisteme ulaştığı tarihi izleyen beşinci günün sonunda yapılmış sayılıyor.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/10/11/vergi-usul-kanunu-genel-tebligi-sira-no-596-vuk-596/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Henüz e-Tebligat sistemine kayıtlı olmayan kurumlar vergisi veya gerçek usul gelir vergisi mükellefi işletmelere, bu başvuruyu 30 Kasım'ı beklemeden şimdiden tamamlamalarını öneririm; son haftaya bırakmak mali müşavirlik ofislerinde yığılmaya neden olabilir.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "3 Kasım 2026",
    eklendiTarihi: "2026-11-08",
    baslik:
      "Bakan Kacır: KOSGEB'in KOBİ'lere sağladığı finansman desteği 2026'da 69,3 milyar TL'ye çıktı",
    ozet:
      "Sanayi ve Teknoloji Bakanı Mehmet Fatih Kacır, TBMM Plan ve Bütçe Komisyonu'ndaki bakanlık bütçesi görüşmelerinde KOSGEB üzerinden KOBİ'lere sağlanan finansman desteğinin 2024'te 13,7 milyar TL, 2025'te 34,7 milyar TL iken 2026'da 69,3 milyar TL'ye yükseldiğini açıkladı. Kacır, son bir yılda 52.047 KOBİ'nin desteklendiğini, girişimcilik desteğinin ise 6.339 işletmeye 1,67 milyar TL ulaştığını belirtti.",
    kaynakUrl:
      "https://www.foreks.com/haber/detay/6ae94f5c58b1b941c2096bb8/AA/tr/sanayi-ve-teknoloji-bakani-kacir-bakanliginin-butce-gorusmelerinde-milletvekillerinin-sorularini-yanitladi-03-11-26/",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Finansman desteğindeki bu hızlı artış KOSGEB kredi ve hibe başvurularının önümüzdeki dönemde daha yoğun değerlendirileceğine işaret ediyor; başvuru dosyasını eksiksiz ve erken hazırlamak, artan başvuru hacminde öne geçmek isteyen KOBİ'ler için daha da önemli hale geliyor.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "3 Kasım 2026",
    eklendiTarihi: "2026-11-08",
    baslik:
      "Bakan Kacır: Yapay zekâ alanındaki patent başvuruları 2022'den 2026'ya 66'dan 607'ye çıktı",
    ozet:
      "Sanayi ve Teknoloji Bakanı Mehmet Fatih Kacır, TBMM Plan ve Bütçe Komisyonu'ndaki bakanlık bütçesi görüşmelerinde Türkiye'de yapay zekâ alanındaki patent başvurularının 2022'de 66 iken 2026'da 607'ye yükseldiğini açıkladı. Kacır, TÜBİTAK'ın 2021'den bu yana 4.229 yapay zekâ projesine ve 7.951 araştırmacıya toplam 18 milyar TL destek sağladığını da belirtti.",
    kaynakUrl:
      "https://www.foreks.com/haber/detay/6ae94f5c58b1b941c2096bb8/AA/tr/sanayi-ve-teknoloji-bakani-kacir-bakanliginin-butce-gorusmelerinde-milletvekillerinin-sorularini-yanitladi-03-11-26/",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Patent başvurusu sayısındaki bu artış, yapay zekâ alanında çalışan girişimlerin artık ürün geliştirmeyi sınai mülkiyet koruması olmadan sürdürmenin riskli olduğunun daha fazla farkında olduğunu gösteriyor; TÜBİTAK destekli bir yapay zekâ projesi yürüten işletmelere, çıktıyı tescil etmeyi proje takvimine erken dahil etmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "3 Kasım 2026",
    eklendiTarihi: "2026-11-09",
    baslik:
      "Ekim 2026 ihracatı %8,1 arttı, dış ticaret açığı %11,4 azalarak 6,7 milyar dolara geriledi",
    ozet:
      "Ticaret Bakanlığı'nın 3 Kasım 2026'da açıkladığı geçici dış ticaret verilerine göre Ekim 2026'da ihracat yıllık %8,1 artışla 25,885 milyar dolara, ithalat %3,4 artışla 32,584 milyar dolara ulaştı; toplam dış ticaret hacmi %5,4 artarak 58,468 milyar dolara çıktı. Dış ticaret açığı bir önceki yılın aynı ayına göre %11,4 azalarak 6,7 milyar dolara gerilerken, ihracatın ithalatı karşılama oranı %79,4'e yükseldi.",
    kaynakUrl: "https://ticaret.gov.tr/haberler/2026-yili-ekim-ayi-dis-ticaret-verileri",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: İhracatın ithalatı karşılama oranındaki artış olumlu bir sinyal, ama yılın ilk on ayında yıllıklandırılmış açığın hâlâ büyüdüğünü de hatırlatmak isterim; ihracatçı işletmelere tek bir aylık rakama göre değil, kendi döviz pozisyonlarına göre bütçe kurmalarını öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "8 Ekim 2026 (16 Ekim 2026'da duyuruldu)",
    eklendiTarihi: "2026-11-09",
    baslik:
      "Reklam Kurulu 374. toplantısında indirim reklamlarına 17,2 milyon TL ceza, 32 sosyal medya hesabı resen incelemeye alındı",
    ozet:
      "Ticaret Bakanlığı Reklam Kurulu, 8 Ekim 2026 tarihli 374. toplantısında 161 dosyayı görüştü; 136 dosya hakkında durdurma cezasıyla birlikte toplam 17.176.744 TL idari para cezası uygulanmasına karar verdi. Kurul, bazı kampanyalarda %75 gibi gerçeği yansıtmayan indirim oranları ile kampanya öncesi son 10 günün en düşük fiyatının esas alınmaması gibi ihlalleri tespit etti; reklam/tanıtım ibaresi kullanmayan 32 sosyal medya hesabı ile yüksek oranlı indirim vaat eden bazı kuyumcu reklamları da resen incelemeye alındı.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakanligi-aldatici-reklamlara-karsi-denetimlerini-kararlilikla-surduruyor",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Yıl sonu kampanya sezonuna giren e-ticaret ve perakende işletmelerine, indirim görsellerindeki üstü çizili fiyatın gerçekten kampanya öncesi son 10 günün en düşük fiyatı olup olmadığını ve sosyal medya paylaşımlarında 'reklamdır/tanıtımdır' ibaresinin yer alıp almadığını tekrar kontrol etmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "19 Ekim 2026",
    eklendiTarihi: "2026-11-10",
    baslik:
      "Türkiye-AB Yetkilendirilmiş Yükümlü statülerinin karşılıklı tanınması son aşamaya geldi",
    ozet:
      "Ticaret Bakanlığı'nın 19 Ekim 2026 tarihli duyurusuna göre, Türkiye ile Avrupa Birliği arasında Yetkilendirilmiş Yükümlü (YYS) statülerinin karşılıklı tanınmasına ilişkin teknik çalışmalar son aşamaya ulaştı. Düzenleme, YYS sahibi firmaların sertifika ve statü bilgilerinin taraf ülkelerin gümrük idareleri arasında elektronik ortamda paylaşılmasını kapsıyor; YYS sahibi firmaların bu paylaşıma onay vermesi YYS E-Başvuru Sistemi üzerinden yapılabiliyor.",
    kaynakUrl: "https://www.alomaliye.com/2026/10/19/yysde-ab-ile-karsilikli-tanima-icin-son-asama/",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: AB'ye düzenli ihracat yapan ve YYS sertifikasına sahip firmalara, sertifika bilgilerinin paylaşımına ilişkin onayı E-Başvuru Sistemi üzerinden şimdiden vermelerini öneririm; karşılıklı tanıma yürürlüğe girdiğinde gümrük işlemlerinde hız kazanmak için bu onay bir ön koşul olacak.",
  },
  {
    kurum: "TÜBİTAK",
    tarih: "4 Kasım 2026",
    eklendiTarihi: "2026-11-10",
    baslik:
      "TÜBİTAK 2244 Sanayi Doktora Programı 2026 yılı çağrısı açıldı",
    ozet:
      "TÜBİTAK, sanayide ihtiyaç duyulan doktoralı araştırmacı istihdamını teşvik eden 2244 Sanayi Doktora Programı'nın 2026 yılı çağrısını 4 Kasım 2026'da açtı. Başvurular TÜBİTAK Yönetim Bilgi Sistemi (TYBS) üzerinden 22 Aralık 2026 saat 17.30'a kadar alınıyor; tam zamanlı bursiyerlere aylık 35.000 TL, kısmi zamanlı bursiyerlere aylık 9.500 TL burs veriliyor ve mezuniyet sonrası özel sektör kuruluşuna en fazla 36 ay istihdam desteği sağlanıyor. Burs ve istihdam desteği dönemleri dahil proje süresi en fazla 72 ay.",
    kaynakUrl:
      "https://tubitak.gov.tr/tr/duyuru/2244-sanayi-doktora-programi-2026-yili-cagrisi-acildi-0",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Üniversite ile ortak Ar-Ge yürüten veya doktoralı mühendis/araştırmacı istihdam etmeyi planlayan sanayi şirketlerine, 22 Aralık'a kadar süren bu başvuru penceresini kaçırmadan üniversite tarafındaki akademik danışmanla başvuru dosyasını birlikte hazırlamalarını öneririm; istihdam desteğinin 36 ay sürmesi bursiyerin mezuniyet sonrası şirkette kalmasını teşvik eden önemli bir unsur.",
  },
  {
    kurum: "KGK",
    tarih: "30 Ekim 2026 (5 Kasım 2026'da, 33421 sayılı Resmî Gazete'de yayımlandı)",
    eklendiTarihi: "2026-11-10",
    baslik:
      "KGK, sürdürülebilirlik denetim ekiplerinin yetkilendirilmesine ilişkin muafiyet süresini bir yıl uzattı",
    ozet:
      "Kamu Gözetimi Kurumu'nun (KGK) 30 Ekim 2026 tarihli Kurul Kararı, 5 Kasım 2026 tarihli ve 33421 sayılı Resmî Gazete'de yayımlanarak sürdürülebilirlik denetimlerinde ekip oluşturmaya ilişkin yetkilendirme muafiyetini bir yıl uzattı. Karara göre 1 Ocak 2028'den önce sona eren hesap dönemlerine ilişkin denetimlerde, sorumlu denetçi ile birlikte en az iki denetçinin sürdürülebilirlik alanında yetkili olması koşuluyla, ekipteki diğer üyeler için yetkilendirme şartı aranmayabiliyor.",
    kaynakUrl:
      "https://www.bloomberght.com/surdurulebilirlik-denetiminde-muafiyet-suresi-bir-yil-uzatildi-3793570",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: TSRS kapsamında sürdürülebilirlik raporlaması ve denetimi hazırlığı yapan şirketlere, bu ek sürenin denetim ekibi bulma baskısını hafiflettiğini ama ortadan kaldırmadığını hatırlatmak isterim; yetkili denetçi sayısının piyasada halen sınırlı olduğunu göz önünde bulundurup süreci son yıla bırakmamalarını öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "10 Kasım 2026",
    eklendiTarihi: "2026-11-11",
    baslik:
      "Yeşil Mutabakat Eylem Planı (2026-2030) Resmî Gazete'de yayımlandı",
    ozet:
      "10 Kasım 2026 tarihli ve 33426 sayılı Resmî Gazete'de 2026/12 sayılı Cumhurbaşkanlığı Genelgesi ile yayımlanan Yeşil Mutabakat Eylem Planı (2026-2030), Ticaret Bakanlığı koordinasyonunda güncellendi ve Antalya'daki COP31 vesilesiyle açıklandı. Plan 11 ana başlık, 41 hedef ve 142 eylemden oluşuyor; karbon fiyatlandırması, sanayinin yeşil ve dijital dönüşümü, döngüsel ekonomi, sürdürülebilir enerji/ulaşım/tarım, yeşil finansman, iklim değişikliğine uyum ve uluslararası iş birlikleri gibi başlıkları kapsıyor. Gerekçe olarak Türkiye'nin en büyük ticaret ortağı AB'nin Avrupa Yeşil Mutabakatı ve ilgili mevzuat değişiklikleri gösteriliyor.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/yesil-mutabakat-eylem-plani-20262030-yayimlandi",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: AB'ye ihracat yapan sanayi ve tarım firmalarına, planın karbon fiyatlandırması ve döngüsel ekonomi başlıklarını yakından takip etmelerini öneririm; AB'nin sınırda karbon düzenlemesi gibi uygulamalara uyum artık isteğe bağlı bir adım değil, ihracat sözleşmelerinin önkoşulu haline geliyor.",
  },
  {
    kurum: "KGK",
    tarih: "22 Ekim 2026 (27 Ekim 2026'da duyuruldu)",
    eklendiTarihi: "2026-11-11",
    baslik:
      "KGK, 2026 yılı sürdürülebilirlik raporlaması muafiyetlerini güncelledi; bankalar kapsam dışı istisnasını kaybetti",
    ozet:
      "Kamu Gözetimi Kurumu'nun 22 Ekim 2026 tarihli ve 33408 sayılı Resmî Gazete'de yayımlanan 46753 sayılı Kurul Kararı, 2026 yılı raporlama dönemine ilişkin sürdürülebilirlik raporlarının hazırlanmasında uygulanacak muafiyetleri yeniden düzenledi. Karar, Tasarruf Mevduatı Sigorta Fonu bünyesindekiler hariç bankaları daha önce tanınan istisnadan çıkararak 2026 için zorunlu raporlama kapsamına aldı. TSRS'yi ilk kez uygulayan işletmelere sürdürülebilirlik raporunu finansal rapordan daha sonra yayımlama ve iklim dışı risklere ilişkin karşılaştırmalı bilgileri 2027 raporlarına bırakma kolaylığı ise sürüyor.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/10/28/2026-yili-surdurulebilirlik-raporlamasi-muafiyetlerine-iliskin-kurul-kararlari-hakkinda-duyuru/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Daha önce istisna kapsamında olduğunu düşünen banka dışı mali kuruluşlara, kendi durumlarının bu kararla ayrıca değerlendirilmesi gerektiğini hatırlatmak isterim; TSRS raporlama takvimini yıl sonuna kadar beklemeden şimdiden netleştirmelerini öneririm.",
  },
  {
    kurum: "KOSGEB",
    tarih: "3 Kasım 2026",
    eklendiTarihi: "2026-11-11",
    baslik:
      "KOSGEB'den sel ve taşkın felaketlerinden etkilenen mikro ve küçük işletmelere faiz/kâr payı desteği",
    ozet:
      "KOSGEB, sel ve taşkın felaketlerinden etkilenen mikro ve küçük ölçekli işletmelere yönelik Acil Durumlar Desteği kapsamında 1 milyon TL'ye kadar kredi imkanı sunduğunu 3 Kasım 2026'da duyurdu. Destek, bu işletmelerin kredi kullanımındaki faiz veya kâr payı yükünü hafifletmeyi amaçlıyor; başvuru koşulları ve kapsanan bölgeler için işletmelerin KOSGEB'in resmi duyurusunu incelemesi gerekiyor.",
    kaynakUrl:
      "https://www.kosgeb.gov.tr/site/tr/genel/detay/9505/kosgebden-sel-ve-taskin-felaketlerinden-etkilenen-kobilere-faizkr-payi-destegi",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Sel veya taşkından zarar gören işletmelere, başvurmadan önce zarar tespit tutanağı ve ilgili belgeleri eksiksiz hazırlamalarını öneririm; acil durum destekleri genellikle standart kredi başvurularından daha hızlı işliyor ama belge eksikliğine karşı daha az toleranslı.",
  },
  {
    kurum: "TOBB",
    tarih: "23 Ekim 2026 (2026 yılı ilk 9 ay verileri)",
    eklendiTarihi: "2026-11-11",
    baslik:
      "TOBB verileri: 2026'nın ilk 9 ayında kurulan şirket sayısı %5,4 arttı, eylülde tasfiyeler hız kazandı",
    ozet:
      "TOBB'un Eylül 2026 Kurulan ve Kapanan Şirket İstatistikleri bültenine göre, 2026'nın Ocak-Eylül döneminde kurulan şirket sayısı bir önceki yılın aynı dönemine göre %5,4 artışla 85.320'ye, kurulan kooperatif sayısı ise %25,1 artışla 1.048'e çıktı; aynı dönemde kapanan şirket sayısı %1,5 azalışla 20.496'da kaldı. Eylül ayında tek başına kurulan şirket sayısı yıllık %2,6 azalışla 9.506'ya inerken, tasfiyeye giren şirket sayısı yıllık %19,6 artışla 3.696'ya yükseldi; kurulan şirketlerin %38,8'i İstanbul'da tescil edildi.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/10/23/kurulan-sirket-sayisi-9-ayda-yuzde-5-4-artti/",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Kuruluş sayısındaki artışın sürmesine karşın tasfiyeye giren şirket sayısının yıllık yaklaşık beşte bir artması, yeni kurulan şirketlerin ilk yıllarında finansal disiplin ve nakit yönetimine daha fazla önem vermesi gerektiğine işaret ediyor; büyüme hedefini sağlam bir bütçe ve değerleme çalışmasıyla desteklemelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "28 Ekim 2026",
    eklendiTarihi: "2026-11-12",
    baslik:
      "Ticaret Bakanlığı, Kasım indirim kampanyalarını yakın takibe aldı: ihlallerde ceza 39,9 milyon TL'ye kadar çıkabiliyor",
    ozet:
      "Ticaret Bakanlığı, 28 Ekim 2026 tarihli duyurusuyla Kasım ayında düzenlenen indirim kampanyalarını hem resen başlattığı incelemeler hem de tüketici şikayetleri üzerinden yakından takip ettiğini açıkladı. Bakanlık; var olmayan indirim iddiası, kampanya öncesi son 10 günün en düşük fiyatının referans alınmaması, kampanya başlangıç/bitiş tarihinin belirtilmemesi ve art arda indirim oranlarının (örneğin %70+%10+%5) gerçek indirimi yanıltıcı şekilde göstermesi gibi uygulamaları ihlal olarak sayıyor; mecraya ve ihlalin niteliğine göre 99.339 TL ile 39.916.524 TL arasında idari para cezası uygulanabileceğini duyurdu.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/kasim-ayi-indirim-kampanyalari-ticaret-bakanliginin-yakin-takibinde",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Kasım kampanya sezonuna giren e-ticaret ve perakende işletmelerine, üstü çizili fiyatın gerçekten kampanya öncesi son 10 günün en düşük fiyatı olup olmadığını ve art arda uygulanan indirim oranlarının nihai fiyatı net şekilde yansıtıp yansıtmadığını yayına almadan önce bir kez daha kontrol etmelerini öneririm; ceza aralığının üst sınırı hiç küçümsenecek bir tutar değil.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "29 Ekim 2026",
    eklendiTarihi: "2026-11-12",
    baslik:
      "2027 Yıllık Programı'nda imalat sanayi için yeşil ve dijital 'ikiz dönüşüm' hedefleri: dijital dönüşüm desteklerinde güncel rakamlar paylaşıldı",
    ozet:
      "Anadolu Ajansı'nın 29 Ekim 2026 tarihli haberine göre, 2027 Yılı Cumhurbaşkanlığı Yıllık Programı kapsamında imalat sanayisinde yeşil ve dijital dönüşümün birlikte ele alınacağı, kimya, ilaç, makine, elektrikli teçhizat, otomotiv, elektronik ve raylı sistem araçları gibi öncelikli sektörlerde yapay zekâ, büyük veri ve ileri otomasyonun üretime entegrasyonunun teşvik edileceği, KOBİ'lere dijital olgunluk değerlendirmesi konusunda danışmanlık verileceği belirtildi. Haberde Eylül 2026 itibarıyla güncel rakamlar da paylaşıldı: KOBİ Dijital Dönüşüm Destek Programı'nda 284 başvuru (3,5 milyar TL) onaylandı, 139 işletme toplam 1,4 milyar TL kredi kullandı; Dijital Dönüşüm Programı'na ise 85 işletme toplam yaklaşık 21 milyar TL yatırımla başvurdu.",
    kaynakUrl:
      "https://www.foreks.com/haber/detay/6ae320d4422c786f3f7ac697/AA/tr/sanayide-dijital-ve-yesil-donusume-yapay-zeka-destegi-29-10-26/",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Haberde aktarılan tedbirlerin bir kısmı henüz yıllık program düzeyinde bir hedef, yürürlükte somut bir başvuru şartı değil; yine de üretimine yapay zekâ ve otomasyon entegre etmeyi planlayan imalatçı KOBİ'lere, mevcut KOBİ Dijital Dönüşüm Destek Programı'nı değerlendirmelerini ve Avrupa Dijital İnovasyon Merkezleri gibi danışmanlık kanallarını takip etmelerini öneririm.",
  },
  {
    kurum: "KGK",
    tarih: "2 Kasım 2026",
    eklendiTarihi: "2026-11-12",
    baslik:
      "KGK 2026-2030 Stratejik Planı yayımlandı: risk temelli gözetim ve yapay zekâ destekli denetime geçiş hedefleniyor",
    ozet:
      "Kamu Gözetimi Kurumu, 2 Kasım 2026'da yayımladığı 2026-2030 Stratejik Planı'yla beş temel amaç ve 18 hedef belirledi: uluslararası standartlarla uyum, mesleki yetkinlik ve yetkilendirme sisteminin güçlendirilmesi, risk temelli gözetimin yaygınlaştırılması, denetim ve raporlama süreçlerinin dijitalleştirilmesi ile kurumsal kapasitenin artırılması. Planda, finansal ve sürdürülebilirlik raporlarındaki tutarsızlıkların tespitinde yapay zekâ ve otomatik doğrulama araçlarının kullanılacağı, denetim sözleşme ve raporlarının XBRL tabanlı taksonomilerle dijital ortama taşınacağı belirtiliyor.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/11/02/kgk-2026-2030-stratejik-planinin-yayimlandi/",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Plandaki hedeflerin bir kısmı henüz yürürlüğe giren bir yükümlülük değil, yol haritası niteliğinde; bağımsız denetime tabi olan veya kurumsallaşma sürecindeki şirketlere, risk temelli gözetim ve dijitalleşme yönündeki bu eğilimi denetim firmalarıyla ilişkilerini planlarken şimdiden göz önünde bulundurmalarını öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "10 Kasım 2026",
    eklendiTarihi: "2026-11-13",
    baslik:
      "Sanayi üretimi eylülde yıllık %2,6 arttı, yüksek teknoloji ürünlerinde sıçrama görüldü",
    ozet:
      "TÜİK'in 10 Kasım 2026'da yayımladığı verilere göre takvim etkisinden arındırılmış sanayi üretimi eylülde yıllık %2,6, mevsim ve takvim etkisinden arındırılmış üretim ise aylık %2,1 arttı; bu, nisandan sonraki ilk yıllık artışa işaret etti. Alt sektörlerde yüksek teknoloji ürünleri yıllık %31,1 ve aylık %26,1'lik sıçramayla öne çıkarken, imalat sanayi yıllık %2,6, sermaye malı üretimi ise yıllık %7,2 arttı.",
    kaynakUrl:
      "https://www.forbes.com.tr/haberler/sanayi-uretimi-eylulde-yuzde-2-6-artis-gosterdi",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Yüksek teknoloji ürünlerindeki bu sıçramanın kalıcı bir eğilim mi yoksa tek aylık bir dalgalanma mı olduğunu önümüzdeki aylarda göreceğiz. Teknoloji ağırlıklı üretim yapan imalatçı firmalara, bu alt sektördeki talep artışını kapasite ve yatırım planlarına yansıtıp yansıtmayacaklarını değerlendirmelerini öneririm.",
  },
  {
    kurum: "TÜBİTAK",
    tarih: "4 Kasım 2026",
    eklendiTarihi: "2026-11-13",
    baslik: "TÜBİTAK 2244 Sanayi Doktora Programı 2026 yılı çağrısı açıldı",
    ozet:
      "TÜBİTAK, sanayide doktoralı araştırmacı istihdamını ve üniversite-sanayi iş birliğini teşvik eden 2244 Sanayi Doktora Programı'nın 2026 yılı çağrısını 4 Kasım 2026'da açtı. Başvurular, TÜBİTAK Yönetim Bilgi Sistemi (TYBS) üzerinden 22 Aralık 2026 tarihine kadar çevrim içi olarak alınıyor.",
    kaynakUrl:
      "https://tubitak.gov.tr/tr/duyuru/2244-sanayi-doktora-programi-2026-yili-cagrisi-acildi-0",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Ar-Ge yoğunluğu yüksek, doktoralı araştırmacı istihdam etmeyi planlayan imalat ve mühendislik firmalarına, programın üniversite iş birliği şartlarını başvuru takvimine göre erken netleştirmelerini öneririm; 22 Aralık son tarihi düşünüldüğünde hazırlık süresi sınırlı.",
  },
  {
    kurum: "SPK",
    tarih: "26 Ekim 2026",
    eklendiTarihi: "2026-11-13",
    baslik:
      "SPK, yatırım fonlarında portföy ve yatırım sınırlamalarına tam uyum süresini 31 Ocak 2027'ye uzattı",
    ozet:
      "Sermaye Piyasası Kurulu, 26 Ekim 2026 tarihli duyurusuyla Yatırım Fonlarına İlişkin Rehber'in 4.3. maddesindeki uyum takvimini değiştirdi. Önceki düzenlemede 31 Ekim ve 30 Kasım 2026'da kademeli, 31 Aralık 2026'da ise tam uyum öngörülüyordu; yeni düzenlemeyle kademeli uyum hükümleri kaldırılarak portföy ve yatırım sınırlamalarına tam uyum tarihi 31 Ocak 2027'ye taşındı. Kurul, değişikliği piyasalardaki son dönem gelişmelerini dikkate alarak yaptığını belirtti.",
    kaynakUrl:
      "https://bloomberght.com/spk-fon-rehberi-nde-uyum-takvimini-guncelledi-3792508",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Fon piyasasındaki güven kaybının ardından gelen bu ek sürenin asıl faydası fonu yöneten kurumlara; portföyünde bu fonlardan bulunduran şirket ve bireysel yatırımcıların da likidite planlamasını eski değil yeni takvime göre yapması gerekiyor.",
  },
  {
    kurum: "TÜİK",
    tarih: "3 Kasım 2026",
    eklendiTarihi: "2026-11-14",
    baslik:
      "TÜİK Ekim 2026 enflasyon verileri: yıllık TÜFE %29,77'ye çıktı, dört aylık düşüş serisi sona erdi",
    ozet:
      "TÜİK'in 3 Kasım 2026'da açıkladığı verilere göre tüketici fiyat endeksi (TÜFE) ekimde aylık %2,58, yıllık %29,77 arttı. Yıllık enflasyon mayısta %32,61 iken eylülde %29,73'e kadar gerilemişti; ekimdeki artışla bu dört aylık düşüş serisi sona erdi. Aynı dönemde yurt içi üretici fiyat endeksi (Yİ-ÜFE) yıllık %27,41, aylık %1,65 arttı.",
    kaynakUrl:
      "https://www.capital.com.tr/haberler/tum-haberler/tuik-2026-yili-ekim-ayi-enflasyon-rakamlarini-acikladi",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Tek bir aylık verideki artış başlı başına bir trend değişikliği anlamına gelmeyebilir. Yıl sonu bütçe ve fiyatlandırma kararlarını sadece ekim rakamına değil, son bir kaç aylık ortalamaya göre kurmalarını öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "3 Kasım 2026",
    eklendiTarihi: "2026-11-14",
    baslik:
      "Ekim 2026 ihracatı yıllık %8,1 arttı, dış ticaret açığı %11,4 daraldı",
    ozet:
      "Ticaret Bakanı Ömer Bolat'ın 3 Kasım 2026'da açıkladığı geçici verilere göre Ekim 2026 ihracatı yıllık bazda %8,1 artışla 25,9 milyar dolara, ithalat %3,4 artışla 32,6 milyar dolara ulaştı. Dış ticaret açığı %11,4 azalarak 6,7 milyar dolara geriledi; ihracatın ithalatı karşılama oranı %79,4 ile geçen yılın aynı ayına göre 3,4 puan arttı. Ocak-Ekim döneminde toplam ihracat %5,5 artışla 236,8 milyar dolara ulaştı.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakani-omer-bolat-ekim-ayi-dis-ticaret-verilerini-acikladi",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: İthalattaki artışın ihracattan daha sınırlı kalması dış ticaret açığını küçültüyor, ama bazı sektörlerde girdi tedarikinin de yavaşladığına işaret edebilir. İhracatçı müşterilerimize kendi tedarik zincirlerindeki hareketliliği bu makro tabloyla birlikte değerlendirmelerini öneririm.",
  },
  {
    kurum: "TOBB",
    tarih: "3 Kasım 2026",
    eklendiTarihi: "2026-11-15",
    baslik:
      "TOBB Nefes Kredisi'nde 50 milyar TL'lik yeni dilim: üst limit 5 milyon TL'ye çıktı",
    ozet:
      "TOBB'un Kredi Garanti Fonu ve sekiz bankayla yürüttüğü Nefes Kredisi'nde 50 milyar TL'lik yeni bir dilimin başvuruları 3 Kasım 2026'da başladı. KOBİ'ler firma başına 5 milyon TL'ye kadar, 6 ay anapara ödemesiz ve en fazla 48 ay vadeli kredi için başvurabiliyor; önceki dilimlerde daha düşük tutarla kredi kullanan işletmeler de toplam tutarı 5 milyon TL'ye tamamlayacak şekilde ek kredi kullanabiliyor. Haziran 2026'da başlayan programda bugüne kadar toplam yaklaşık 45 milyar TL kullandırılmıştı.",
    kaynakUrl:
      "https://www.cnbce.com/haberler/tobb-nefes-kredisi-basvurulari-3-kasimda-basliyor-kredi-limiti-5-milyon-lira-h40732",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: İlk dilimde daha düşük bir tutarla başvurup limitin tamamını kullanmayan işletmelere, bu yeni dilimde kalan farkı tamamlama hakkını bankalarıyla görüşürken hatırlatmalarını öneririm; bu ayrıntı başvuru sırasında çoğu zaman sorulmuyor.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "7 Kasım 2026",
    eklendiTarihi: "2026-11-15",
    baslik:
      "Bakan Kacır: Türkçe büyük dil modeli BİLGE'nin ilk sürümü çok yakında geliştiricilere açılacak",
    ozet:
      "Sanayi ve Teknoloji Bakanı Mehmet Fatih Kacır, 7 Kasım 2026'da TRT World Forum 2026'daki 'Yapay Zeka Çağında Sorumluluğu Yönetmek' oturumunda, yerli büyük dil modeli BİLGE'nin ilk sürümünün çok yakında geliştiricilerin kullanımına açılacağını açıkladı. Kacır, Türkiye Yapay Zeka Eylem Planı kapsamında 2030'a kadar 5 milyon vatandaşa yapay zeka okuryazarlığı kazandırılması, 10 bin ileri düzey uzman ve 100 bin profesyonel yetiştirilmesi ile en az 2 bin kamu veri setinin açılmasının hedeflendiğini; bugüne kadar 82 bin üniversite öğrencisine yapay zeka becerisi kazandırıldığını ve ulusal süper bilgisayar altyapısından 9 bin araştırmacının yararlandığını belirtti.",
    kaynakUrl:
      "https://www.foreks.com/haber/detay/6aef2d554b1852391445e37d/AA/tr/sanayi-ve-teknoloji-bakani-kacir-trt-world-forum-2026-da-konustu-07-11-26/",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: BİLGE henüz geliştiricilere açılmadığı için somut bir entegrasyon planı yapmak için biraz erken. Türkçe odaklı yerli bir dil modeli üzerine ürün geliştirmeyi düşünen yazılım şirketlerine, modelin ilk sürümünün erişime açılmasını yakından takip etmelerini öneririm; yerli dilde doğruluk ve maliyet açısından bir avantaj sunabilir.",
  },
  {
    kurum: "TÜİK",
    tarih: "11 Kasım 2026 (Eylül 2026 verileri)",
    eklendiTarihi: "2026-11-15",
    baslik:
      "TÜİK: Perakende satış hacmi eylülde yavaşladı, toptan ticarette daralma sürdü",
    ozet:
      "Türkiye İstatistik Kurumu'nun 11 Kasım 2026'da yayımladığı Ticaret Satış Hacim Endeksi'ne göre eylül 2026'da perakende ticaret satış hacmi aylık yüzde 0,1, yıllık yüzde 7,7 arttı; bu artış ağustostaki yüzde 1,4'lük aylık orana göre belirgin şekilde yavaşladı. Toplam ticaret satış hacmi ise yıllık yüzde 5,6, aylık yüzde 0,7 geriledi; bu gerilemede toptan ticaretteki yüzde 10,9'luk yıllık daralma etkili oldu.",
    kaynakUrl:
      "https://www.cnbce.com/veriler/tuik-duyurdu-perakende-satis-hacmi-eylulde-yavasladi-h41530",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Perakende satışlardaki büyümenin hız kesmesi, yıl sonu kampanya ve stok planlaması yapan perakendecilerin talep tahminlerini aşırı iyimser kurmaması gerektiğine işaret ediyor. Toptan ticaretteki daralmanın tedarikçi ve dağıtıcı firmaları perakendecilerden daha fazla etkilediğini de göz önünde bulundurmalarını öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "11 Kasım 2026",
    eklendiTarihi: "2026-11-16",
    baslik:
      "Türkiye ile AB arasında elektronik imzaların karşılıklı tanınması için iş birliği süreci başladı",
    ozet:
      "Ticaret Bakanlığı'nın 11 Kasım 2026 tarihli duyurusuna göre, 9 Kasım 2026'da Moldova'nın Kişinev kentinde düzenlenen AB-Orta Asya Dijital Bağlantı Platformu toplantısında Avrupa Komisyonu ile elektronik imzaların karşılıklı tanınmasına yönelik bir niyet beyanı açıklandı. Süreç Ticaret Bakanlığı, Ulaştırma ve Altyapı Bakanlığı ile Bilgi Teknolojileri ve İletişim Kurumu (BTK) koordinasyonunda yürütülecek; ilgili kurumların katılımıyla bir Ulusal Çalışma Grubu oluşturularak hukuki, idari ve teknik gereklilikler değerlendirilecek. Amaç, Türk ihracatçıların AB'nin dijital ticaret ve mevzuat sistemlerine (ürün uygunluğu, sürdürülebilirlik, izlenebilirlik, gümrük süreçleri) erişimini kolaylaştırmak ve sınır ötesi dijital işlemleri (örneğin ticaret finansmanı) desteklemek.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/turkiye-ab-ticaretinde-dijital-entegrasyon-icin-onemli-adim-elektronik-imzalarin-karsilikli-taninmasina-yonelik-is-birligi-sureci-basliyor",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Süreç henüz niyet beyanı aşamasında, karşılıklı tanımanın hukuken ve teknik olarak ne zaman tamamlanacağı belli değil. Yine de AB'ye yönelik dijital ihracat veya kamu ihalelerine uzaktan katılım planlayan firmalara, Ulusal Çalışma Grubu'nun ilerleyen aylardaki açıklamalarını takip etmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "10 Kasım 2026",
    eklendiTarihi: "2026-11-16",
    baslik:
      "Yeşil Mutabakat Eylem Planı (2026-2030) Resmî Gazete'de yayımlandı",
    ozet:
      "Cumhurbaşkanlığının 2026/12 sayılı genelgesiyle, 10 Kasım 2026 tarihli ve 33426 sayılı Resmî Gazete'de güncellenen Yeşil Mutabakat Eylem Planı (2026-2030) yayımlandı. Ticaret Bakanlığı koordinasyonunda hazırlanan plan; karbon fiyatlandırması, sanayide yeşil ve dijital dönüşüm, döngüsel ekonomi, sürdürülebilir enerji, ulaştırma, tarım, yeşil finansman, iklime uyum ve adil geçiş başlıkları altında 11 ana başlık, 41 hedef ve 142 eylem içeriyor. Plan, COP31 Antalya sürecine paralel olarak yayımlandı; kamu kurumlarının kendi sorumluluğundaki başlıklarda yıllık ilerleme raporu sunması öngörülüyor.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/yesil-mutabakat-eylem-plani-20262030-yayimlandi",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Planın hedeflerinin büyük kısmı henüz somut bir başvuru şartı değil, orta vadeli bir yol haritası niteliğinde. AB'ye ihracat yapan veya sınırda karbon düzenlemesinden etkilenen imalatçı firmalara, planın sanayide yeşil dönüşüm başlığı altında açılacak destek ve uyum programlarını yakından izlemelerini öneririm.",
  },
  {
    kurum: "TCMB",
    tarih: "12 Kasım 2026",
    eklendiTarihi: "2026-11-17",
    baslik:
      "TCMB Enflasyon Raporu 2026-IV: Yıl sonu enflasyon tahmini %28'den %29,5'e yükseltildi",
    ozet:
      "TCMB Başkanı Fatih Karahan'ın 12 Kasım 2026'da İstanbul'da düzenlenen bilgilendirme toplantısında tanıttığı Enflasyon Raporu 2026-IV'e göre, 2026 yıl sonu enflasyon tahmini yüzde 28'den yüzde 29,5'e yükseltildi. 2027 yıl sonu tahmini yüzde 21'e, 2028 yıl sonu tahmini ise yüzde 13,5'e revize edildi; revizyonda ithalat fiyatları varsayımındaki artış ile ortalama petrol fiyatı tahmininin 87,8 dolardan 97,2 dolara çıkarılması belirleyici oldu. Karahan, enflasyonun ana eğilimindeki iyileşmenin belirginleştiğini, ancak arz yönlü şoklar nedeniyle düşüşün hız kaybettiğini belirtti.",
    kaynakUrl:
      "https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Yayinlar/Raporlar/Enflasyon+Raporu/2026/Enflasyon+Raporu+2026+-+IV",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Tek bir raporun tahmin revizyonu kesin bir sonuç garantisi vermez, ama yıl sonu bütçe ve fiyatlandırma planı hazırlayan işletmelere, maliyet varsayımlarını yüzde 28 değil güncellenen yüzde 29,5 bandına göre yeniden gözden geçirmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "4 Kasım 2026",
    eklendiTarihi: "2026-11-17",
    baslik:
      "Ticaret Bakanı Bolat: 2027'de ihracat desteklerine ayrılan kaynak 65 milyar TL'ye çıkacak",
    ozet:
      "Ticaret Bakanı Ömer Bolat, TBMM Plan ve Bütçe Komisyonu'ndaki 2027 yılı bütçe sunumunda, mal ve hizmet ihracatına yönelik desteklere ayrılan kaynağın 2027'de 65 milyar TL'ye çıkacağını açıkladı; bu tutar 2026'daki mal ihracatı desteği olan 32,8 milyar TL'nin belirgin şekilde üzerinde. Bolat, Türk Eximbank'ın 2026'da 59 milyar doları aşan kredi ve sigorta desteği sağlamayı hedeflediğini, ihracatçılara yönelik günlük reeskont kredisi limitinin 5 milyar TL'ye çıkarıldığını ve 114 ülkede 167 merkezde 220 ticaret müşaviri ve ataşesiyle firmaların yanında olduklarını belirtti.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakanliginin-2027-yili-butcesi-tbmm-plan-ve-butce-komisyonunda",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Bütçe kalemindeki bu artış henüz somut bir başvuru şartına dönüşmüş değil, bir bütçe taahhüdü. Yine de ihracat destek ve finansman taleplerini 2027 planlamasına göre kuran firmalara, reeskont kredisi limitindeki yükselişi ve Eximbank kredi hedefini bankalarıyla şimdiden görüşmelerini öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "3 Kasım 2026 (Ekim 2026 verileri)",
    eklendiTarihi: "2026-11-18",
    baslik:
      "TÜİK: Yıllık enflasyon Ekim'de %29,77'ye yükseldi, dört aylık düşüş serisi sona erdi",
    ozet:
      "Türkiye İstatistik Kurumu'nun 3 Kasım 2026'da açıkladığı verilere göre tüketici fiyat endeksi (TÜFE) ekimde aylık %2,58, yıllık %29,77 arttı; böylece art arda dört aydır süren yıllık enflasyon düşüşü kesintiye uğradı. Aynı dönemde yurt içi üretici fiyat endeksi (Yİ-ÜFE) aylık %1,65, yıllık %27,41 artış gösterdi; gıda ve alkolsüz içecekler grubunda aylık artış %3,50 oldu.",
    kaynakUrl:
      "https://www.capital.com.tr/haberler/tum-haberler/tuik-2026-yili-ekim-ayi-enflasyon-rakamlarini-acikladi",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Tek aylık bir sapma trend değişikliği anlamına gelmez, ama dört aylık düşüş serisinin kesilmesi yıl sonu bütçesini düşük enflasyon varsayımıyla kuran işletmeler için bir uyarı niteliğinde. Maliyet ve fiyatlandırma planlarını bu güncel oranla yeniden kontrol etmelerini öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "12 Kasım 2026 (Eylül 2026 verileri)",
    eklendiTarihi: "2026-11-18",
    baslik:
      "TÜİK: İhracatta miktar artarken ithalat miktarı geriledi, dış ticaret haddi düştü",
    ozet:
      "TÜİK'in 12 Kasım 2026'da yayımladığı Dış Ticaret Endeksleri'ne göre eylül 2026'da ihracat miktar endeksi yıllık %7,8 artarken ithalat miktar endeksi %6,3 geriledi. İthalat birim değer endeksi yıllık %12,7, ihracat birim değer endeksi ise %7,0 yükseldi; bu farkın etkisiyle dış ticaret haddi geçen yılın aynı ayındaki 92,0 seviyesinden 88,0'e indi, yani Türkiye aynı miktarda ihracat karşılığında nispeten daha az ithalat yapabilir hale geldi.",
    kaynakUrl:
      "https://www.sabah.com.tr/ekonomi/ihracatta-yuzde-78lik-artis-turkiyenin-dis-ticaretinde-eylul-hareketliligi-7700119",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Dış ticaret haddindeki gerileme, ithal girdiye bağımlı ihracatçıların kâr marjını miktar artışına rağmen aşındırabileceğine işaret ediyor. İthal hammadde/ara malı kullanan ihracatçı firmalara, fiyatlandırma ve tedarik sözleşmelerini bu maliyet baskısına göre gözden geçirmelerini öneririm.",
  },
  {
    kurum: "TÜBİTAK",
    tarih: "9 Kasım 2026",
    eklendiTarihi: "2026-11-18",
    baslik:
      "TÜBİTAK 1507 ve 1707 KOBİ Ar-Ge destek çağrılarının başvuru süreleri uzatıldı",
    ozet:
      "TÜBİTAK, KOBİ Ar-Ge Başlangıç Destek Programı'nın (1507) 2026 yılı 2. çağrısı ile Siparişe Dayalı Ar-Ge Projeleri için KOBİ Destekleme Programı'nın (1707) 2026 yılı 3. çağrısında başvuru takvimini uzattı. 1507'de kuruluş bazlı ön kayıt son tarihi 23 Kasım, proje önerisi gönderim son tarihi 25 Kasım 2026 oldu; 1707'de bu tarihler sırasıyla 25 ve 27 Kasım 2026'ya çekildi. Sistem hatası nedeniyle başvuru yapılamayan kuruluşlar için dilekçeyle başvuru son tarihi 1507'de 2 Aralık, 1707'de 4 Aralık 2026 olarak belirlendi.",
    kaynakUrl:
      "https://tubitak.gov.tr/en/announcement/1507-sme-rd-start-support-programme-and-1707-sme-support-programme-order-based-rd-projects-2026-application-periods-extended",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Süre uzatımı genellikle başvuru hazırlığını son haftaya bırakan işletmelere ikinci bir şans gibi görünse de, proje önerisinin e-imzayla gönderileceğini ve e-imza süresinin çağrı kapanışına kadar geçerli olup olmadığının önceden kontrol edilmesi gerektiğini hatırlatmak isterim; son günlerde bu küçük ayrıntı başvuruyu baştan aksatabiliyor.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "3 Kasım 2026 (Ekim 2026 verileri)",
    eklendiTarihi: "2026-11-19",
    baslik:
      "Ekim ihracatı yıllık %8,1 arttı, dış ticaret açığı 6,7 milyar dolara geriledi",
    ozet:
      "Ticaret Bakanı Ömer Bolat'ın 3 Kasım 2026'da açıkladığı geçici verilere göre ekim ihracatı yıllık %8,1 artışla 25,9 milyar dolara çıkarak Cumhuriyet tarihinin en yüksek ekim ayı rakamına ulaştı; ithalat %3,4 artışla 32,6 milyar dolar oldu. Dış ticaret açığı bir önceki yılın aynı ayına göre %11,4 azalarak 6,7 milyar dolara geriledi, ihracatın ithalatı karşılama oranı %76'dan %79,4'e yükseldi. Ocak-Ekim döneminde ihracat %5,5 artışla 236,8 milyar dolara ulaştı ve son 12 aylık ihracat 282 milyar dolarlık yıllık hedefin üzerinde, 285,6 milyar dolar olarak gerçekleşti.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakani-omer-bolat-ekim-ayi-dis-ticaret-verilerini-acikladi",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: İhracat rakamının rekor kırması, her sektör ve her firma için aynı tabloyu göstermiyor; bakanlık da 26 sektörün ancak 13'ünde ekim artışı görüldüğünü belirtiyor. İhracatçı firmalara, kendi sektörlerinin bu ortalamanın üstünde mi altında mı kaldığını bakanlığın sektörel bültenleriyle karşılaştırmalarını öneririm.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "7 Kasım 2026",
    eklendiTarihi: "2026-11-19",
    baslik:
      "Bakan Kacır: Yerli büyük dil modeli BİLGE'nin ilk sürümü yakında geliştiricilerin kullanımına açılacak",
    ozet:
      "Sanayi ve Teknoloji Bakanı Mehmet Fatih Kacır, 7 Kasım 2026'da İstanbul'da düzenlenen TRT World Forum'da yaptığı konuşmada, TÜBİTAK BİLGEM tarafından geliştirilen Türkçe büyük dil modeli BİLGE'nin ilk sürümünün çok yakında geliştiricilerin kullanımına sunulacağını açıkladı. Kacır, amacın girişimcilerin, araştırmacıların ve şirketlerin bu model üzerine kendi ürünlerini geliştirebilmesi olduğunu belirtti; erişim koşulları ve kesin tarih için duyuruların Bakanlık ve TÜBİTAK'ın resmi kanallarından yapılacağı bildirildi.",
    kaynakUrl:
      "https://www.foreks.com/haber/detay/6aef2d554b1852391445e37d/AA/tr/sanayi-ve-teknoloji-bakani-kacir-trt-world-forum-2026-da-konustu-07-11-26/",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Henüz kesin bir açılış tarihi ve erişim modeli duyurulmadı; yerli bir dil modeli üzerine ürün geliştirmeyi planlayan yazılım şirketlerine şimdiden Bakanlık ve TÜBİTAK'ın resmi duyuru kanallarını takibe almalarını öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "12 Kasım 2026",
    eklendiTarihi: "2026-11-19",
    baslik:
      "Reklam Kurulu 375. toplantısında 119 dosyada durdurma cezası verdi, toplam ceza 35,9 milyon TL",
    ozet:
      "Ticaret Bakanlığı Reklam Kurulu'nun 12 Kasım 2026'da yaptığı 375. toplantısında ele alınan 141 dosyadan 119'unda mevzuata aykırılık tespit edilerek reklamların durdurulmasına ve toplam 35 milyon 866 bin 446 TL idari para cezası uygulanmasına karar verildi. Kararlarda özellikle kanıtlanamayan sürekli yüksek oranlı indirim iddiaları, taahhütlü mobil tarife reklamlarının tüketici beklentisini karşılamaması ve taksit koşullarının eksik belirtilmesi öne çıktı.",
    kaynakUrl:
      "https://www.sabah.com.tr/ekonomi/aldatici-reklama-gecit-yok-ticaret-bakanligindan-359-milyon-tl-idari-para-cezasi-7703448",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: İndirim ve taahhüt içeren kampanyalarda iddianın ispatlanabilir olması artık bir dizayn detayı değil, doğrudan idari para cezası riski. Kampanya metinlerini yayınlamadan önce hukuk/pazarlama ekiplerinin bu tür iddiaları kanıtlayacak belgeyi elinde bulundurup bulundurmadığını kontrol etmelerini öneririm.",
  },
  {
    kurum: "Gelir İdaresi Başkanlığı",
    tarih: "10 Kasım 2026",
    eklendiTarihi: "2026-11-20",
    baslik:
      "VUK Genel Tebliği (Sıra No: 597): Vergi dairesi başına 5 milyon TL ve üzeri borcu olanlar Aralık'ta ilan edilecek",
    ozet:
      "10 Kasım 2026 tarih ve 33426 sayılı Resmî Gazete'de yayımlanan 597 sıra no'lu Vergi Usul Kanunu Genel Tebliği'ne göre, bir vergi dairesine 5 milyon TL ve üzerinde kesinleşmiş vergi ve ceza borcu olan mükellefler kamuya açıklanacak. Kapsama 31 Aralık 2025 itibarıyla vadesi gelip 20 Kasım 2026'ya kadar ödenmeyen borçlar ile 1 Haziran 2025-31 Mayıs 2026 arasında kesinleşen tarhiyatlar giriyor; yapılandırılmış borçlar kapsam dışı. İlan, 1-15 Aralık 2026'da vergi dairelerinin ilan panolarında, 16-30 Aralık 2026'da ise GİB'in internet sitesinde yapılacak.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/11/10/vergi-usul-kanunu-genel-tebligi-sira-no-597/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: 5 milyon TL sınırının her vergi dairesi için ayrı ayrı uygulanması, birden fazla vergi dairesine kayıtlı borcu olan şirketlerin toplam borcu daha yüksek olsa bile listeye girmemesine yol açabiliyor; yine de her vergi dairesindeki bakiyeyi 20 Kasım'a kadar ayrı ayrı kontrol etmelerini öneririm.",
  },
  {
    kurum: "KOSGEB",
    tarih: "16 Kasım 2026",
    eklendiTarihi: "2026-11-20",
    baslik:
      "KOSGEB'in Sanayide Temiz ve Döngüsel Ekonomi çağrısında imalat KOBİ'lerine 7 milyon TL'ye kadar destek",
    ozet:
      "KOSGEB, Yeşil Sanayi Destek Programı kapsamında imalat sektöründeki KOBİ'lere yönelik Sanayide Temiz ve Döngüsel Ekonomi Teklif Çağrısı'nı 16 Kasım 2026'da başvuruya açtı. Toplam 3 milyar TL bütçeli çağrıda enerji, su ve hammadde verimliliği, atık geri kazanımı ve döngüsel üretim konularındaki projelere, proje bütçesinin yüzde 70'i oranında ve proje başına 7 milyon TL'ye kadar destek sağlanacak; ön başvurular 9 Aralık 2026'ya kadar alınıyor, desteklenecek işletmeler 31 Mart 2027'de ilan edilecek.",
    kaynakUrl: "https://www.alomaliye.com/?p=194411",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Başvuru şartları arasında işletmenin bilanço veya net satış hasılatının proje toplam bütçesinden büyük olması gibi bir ön koşul da var; bu nedenle 7 milyon TL'lik üst tavan her başvuran için otomatik olarak geçerli değil. İmalat KOBİ'lerine ön başvuru öncesinde kendi bilanço büyüklüklerini planladıkları proje bütçesiyle karşılaştırmalarını öneririm.",
  },
  {
    kurum: "KGK",
    tarih: "5 Kasım 2026",
    eklendiTarihi: "2026-11-21",
    baslik:
      "Bağımsız denetçilik sınavları 23 Kasım 2026'dan itibaren elektronik ortamda yapılacak",
    ozet:
      "Kamu Gözetimi, Muhasebe ve Denetim Standartları Kurumu'nun (KGK) 5 Kasım 2026 tarihli duyurusuna göre bağımsız denetçilik ve sürdürülebilirlik denetçiliği sınavları 23 Kasım 2026'dan itibaren kağıt ortamından elektronik ortama (e-sınav) geçiyor. Sınavların operasyonel ve teknik süreçlerini KGK ile imzalanan protokol çerçevesinde SPL (Sermaye Piyasası Lisanslama Sicil ve Eğitim Kurulu A.Ş.) yürütecek; başvuru, seans seçimi ve ödeme SPL Başvuru Sistemi üzerinden yapılacak ve sınavlar İstanbul (iki merkez), Ankara, İzmir, Gaziantep, Antalya, Samsun ve Erzurum'daki sekiz elektronik sınav merkezinde gerçekleştirilecek. Sınav konularının belirlenmesi, sonuçların kesinleştirilmesi ile yetkilendirme ve tescil işlemleri KGK'da kalmaya devam ediyor.",
    kaynakUrl:
      "https://www.muhasebetr.com/guncelmevzuat/mevzuat_oku.php?mevzuat_id=7255",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Bu değişiklik doğrudan bir KOBİ yükümlülüğü değil, bağımsız denetçi adaylarını ilgilendiriyor; ama sınav takviminin sıklaşması orta vadede piyasadaki denetçi arzını etkileyebilir. Bağımsız denetime tabi olan veya tabi olmaya yaklaşan şirketlere, denetçi/denetim şirketi seçimini yıl sonu yoğunluğuna bırakmadan şimdiden planlamalarını öneririm.",
  },
  {
    kurum: "EY",
    tarih: "3 Kasım 2026 (Ocak-Ağustos 2026 verileri)",
    eklendiTarihi: "2026-11-21",
    baslik:
      "EY-Parthenon Türkiye: 2026'nın ilk sekiz ayında 117 M&A işleminde açıklanan değer 9 milyar doları aştı",
    ozet:
      "EY-Parthenon Türkiye'nin derlediği verilere göre 2026 yılının Ocak-Ağustos döneminde Türkiye'de açıklanan değeri bulunan 117 birleşme ve satın alma işlemi gerçekleşti; bu işlemlerin toplam açıklanan değeri 9 milyar doları aştı. Piyasa genelinde işlem sayısının bir önceki yıla göre azaldığı, ancak 100 milyon doların üzerindeki büyük ölçekli anlaşmaların toplam hacmi yukarı çektiği gözlemleniyor.",
    kaynakUrl:
      "https://www.ekonomist.com.tr/makale/satin-alma-ve-birlesmede-sayi-degil-hacim-buyudu-80493",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: İşlem sayısının azalıp hacminin büyümesi, alıcıların daha seçici davrandığı ve küçük/orta ölçekli bir şirketin satış sürecine girerken değerleme hazırlığına eskisinden daha fazla özen göstermesi gerektiği anlamına gelebilir. Yıl sonuna kadar şirketini değerlendirmeyi planlayan sahiplere, finansal ve operasyonel verilerini şimdiden düzene koymalarını öneririm.",
  },
  {
    kurum: "SPK",
    tarih: "13 Kasım 2026",
    eklendiTarihi: "2026-11-22",
    baslik:
      "SPK, kredili işlemlerde özkaynak oranı esnekliğini 31 Aralık 2026'ya kadar uzattı",
    ozet:
      "Sermaye Piyasası Kurulu Karar Organı'nın 27 Ekim 2026 tarih ve 76/1918 sayılı kararıyla getirdiği, kredili sermaye piyasası işlemlerinde özkaynak oranının esnetilerek uygulanmasına imkân tanıyan tedbir, 13 Kasım 2026 tarih ve 83/1985 sayılı kararla 31 Aralık 2026 seans sonuna kadar uzatıldı. Düzenleme, marjin ile işlem yapan yatırımcılar için özkaynak/teminat oranı hesaplamasında yıl sonuna kadar geçerli bir esneklik sağlıyor.",
    kaynakUrl:
      "https://www.foreks.com/haber/detay/6afa78b895131d72027ddcec/FRKS/tr/tekrar-spk-kredili-islemlerde-ozkaynak-oranina-iliskin-tedbirin-suresini-yil-sonuna-kadar-uzatti-16-11-26/",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Bu tedbir doğrudan kredili (marjin) işlem yapan yatırımcıları ilgilendiriyor; halka açık şirket yöneticilerine ve yatırımcı ilişkileri ekiplerine, piyasadaki işlem hacmini etkileyebilecek bu tür düzenlemeleri yıl sonu sermaye piyasası planlamalarında dikkate almalarını öneririm.",
  },
  {
    kurum: "Türk Eximbank",
    tarih: "18 Kasım 2026",
    eklendiTarihi: "2026-11-22",
    baslik:
      "Türk Eximbank, Japonya'nın NEXI'siyle reasürans anlaşması imzaladı; iş birliği ağı 16 kuruma çıktı",
    ozet:
      "Türk Eximbank, Tokyo'da düzenlenen Berne Union Yıllık Toplantısı kapsamında Japonya'nın resmi ihracat kredi kuruluşu NEXI ile 18 Kasım 2026'da bir reasürans anlaşması imzaladı. 2017 tarihli mutabakat zaptına dayanan anlaşma, Türk ve Japon firmalarının üçüncü ülkelerdeki projelerine tek başvuru noktasından ortak destek verilmesini sağlıyor; bu adımla Türk Eximbank'ın reasürans iş birliği ağındaki kuruluş sayısı 16'ya yükseldi.",
    kaynakUrl:
      "https://www.bloomberght.com/turk-eximbank-ve-nexi-den-reasurans-anlasmasi-3795003",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Üçüncü ülke projelerinde Türk ve Japon firmalarının aynı sigorta/finansman çatısı altında buluşabilmesi, Afrika ve Orta Asya'daki büyük projelere tedarikçi olmak isteyen ihracatçılar için bir fırsat olabilir. Bu tür ortak finansman yapılarını, proje teklifini hazırlamadan önce Eximbank'ın ilgili birimiyle değerlendirmelerini öneririm.",
  },
  {
    kurum: "Hazine ve Maliye Bakanlığı",
    tarih: "16 Kasım 2026 (Ekim 2026 verileri)",
    eklendiTarihi: "2026-11-23",
    baslik:
      "Merkezi yönetim bütçesi Ekim'de 481,1 milyar TL açık verdi, faiz giderleri yıllık %91,4 arttı",
    ozet:
      "Hazine ve Maliye Bakanlığı'nın 16 Kasım 2026'da yayımladığı Ekim 2026 Aylık Bütçe Gerçekleşme Raporu'na göre merkezi yönetim bütçesi ekimde 481,1 milyar TL açık verdi; bütçe giderleri 1 trilyon 779,4 milyar TL'ye, bütçe gelirleri ise 1 trilyon 298,3 milyar TL'ye ulaştı. Faiz dışı açık 179,8 milyar TL olurken faiz harcamaları 301,3 milyar TL'ye çıktı. Ocak-Ekim döneminde toplam bütçe açığı 2 trilyon 321,4 milyar TL'ye ulaştı, yıl için öngörülen 2 trilyon 712,7 milyar TL'lik açığın yüzde 85,6'sı on ayda gerçekleşmiş oldu.",
    kaynakUrl:
      "https://www.sabah.com.tr/ekonomi/merkezi-yonetim-butcesinde-ekim-tablosu-7702746",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Yıllık hedefin onda sekizinin yılın ilk on ayında tükenmesi, kalan iki ayda ek bir vergi düzenlemesi veya harcama kısıtlaması ihtimalini gündemde tutuyor. İşletmelere 2027 bütçelerini kurarken bu riski göz ardı etmemelerini öneririm.",
  },
  {
    kurum: "TRAI",
    tarih: "18 Ekim 2026",
    eklendiTarihi: "2026-11-23",
    baslik:
      "TRAI Girişim Haritası: Türkiye'deki yapay zekâ girişimi sayısı ilk kez 500'ü geçti",
    ozet:
      "Türkiye Yapay Zeka İnisiyatifi'nin (TRAI) Ekim 2026 güncellemesine göre haritaya kayıtlı yapay zekâ girişimi sayısı, nisandaki 482'den 504'e yükseldi; 43 yeni girişim eklenirken faaliyetini sonlandıran 21 girişim haritadan çıkarıldı. Yeni eklenen girişimlerin en yoğun olduğu kategori, nisanda 5 girişimden Ekim'de 10 girişime çıkan etken yapay zekâ (agentic AI) oldu; hukuk teknolojileri ve İK teknolojileri kategorilerinde de belirgin artış görüldü. Girişimlerin büyük çoğunluğu İstanbul merkezli.",
    kaynakUrl:
      "https://www.foreks.com/haber/detay/6ad4de3758b1b941c208c4c7/FRKS/tr/turkiye-de-yapay-zeka-girisimi-sayisi-504-e-yukseldi-18-10-26/",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Etken yapay zekâ ve hukuk teknolojileri gibi dar alanlarda hızla yeni girişimlerin ortaya çıkması, bu alanlarda henüz oturmuş bir pazar lideri bulunmadığını gösteriyor. Hukuk, muhasebe veya İK süreçlerini yazılımla dönüştürmeyi değerlendiren hizmet şirketlerine bu haritayı rakip/ortak analizi için takip etmelerini öneririm.",
  },
  {
    kurum: "KOSGEB",
    tarih: "4 Kasım 2026",
    eklendiTarihi: "2026-11-30",
    baslik:
      "KOSGEB, 2026 sel ve taşkınlarından etkilenen küçük işletmelere 1 milyon TL'ye kadar faizsiz kredi desteği açtı",
    ozet:
      "Sanayi ve Teknoloji Bakanı Mehmet Fatih Kacır'ın 4 Kasım 2026'da yaptığı açıklamaya göre, 2026 yılında sel ve taşkın felaketlerinden etkilenen illerdeki küçük işletmelere 1 milyon TL'ye, mikro işletmelere ise 500 bin TL'ye kadar KOSGEB kredisi kullandırılacak. Kredinin faiz veya kâr payı giderinin tamamı KOSGEB tarafından karşılanacak; vade 24 ay, ilk 6 ay ödemesiz dönem olarak belirlendi. Başvuru için işletmenin ilgili valilikçe tespit edilmiş sel/taşkın zararının belgelenmesi gerekiyor.",
    kaynakUrl:
      "https://www.dunya.com/ekonomi/bakan-kacir-sel-magduru-isletmelere-faizsiz-kredi-verilecek-haberi-846338",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Destekten yararlanmanın ön şartı, zararın valilik tarafından resmi olarak tespit edilmiş olması; bu belge olmadan başvuru ilerlemiyor. Sel veya taşkından etkilenen bölgedeki işletmelere, hasar tespit sürecini KOSGEB başvurusundan önce tamamlamalarını öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "10 Kasım 2026 (Eylül 2026 verileri)",
    eklendiTarihi: "2026-11-30",
    baslik:
      "TÜİK: Sanayi üretimi Eylül'de yıllık %2,6, aylık %2,1 arttı; imalat, madencilik ve enerjinin tamamında artış görüldü",
    ozet:
      "TÜİK'in 10 Kasım 2026'da yayımladığı Sanayi Üretim Endeksi, Eylül 2026'ya göre sanayi üretiminin bir önceki yılın aynı ayına göre %2,6, bir önceki aya göre %2,1 arttığını gösterdi. İmalat sanayi yıllık %2,6 ve aylık %2,3 ile en yüksek aylık artışın görüldüğü sektör oldu; madencilik ve taş ocakçılığı yıllık %1,2, elektrik-gaz-buhar üretimi ise yıllık %4,0 büyüdü. Sermaye malı imalatındaki yıllık %7,2'lik artış, yatırım malı üretimindeki canlanmaya işaret ediyor.",
    kaynakUrl: "https://www.alomaliye.com/2026/11/10/sanayi-uretiminde-cifte-artis/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Hem yıllık hem aylık bazda üç ana sektörün birden artış göstermesi nisandan beri ilk kez görülüyor. Tek bir aylık veriden kalıcı bir trend çıkarmak için henüz erken, ama imalat ve sermaye malı tarafındaki canlanmayı 2027 bütçe/üretim planlamasında bir referans noktası olarak değerlendirmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "31 Ekim 2026",
    eklendiTarihi: "2026-12-01",
    baslik:
      "Ticaret Bakanlığı, Marka ve Turquality Desteğine İlişkin Genelge'de kapsamlı değişiklik yaptı",
    ozet:
      "Ticaret Bakanlığı'nın 31 Ekim 2026'da duyurduğu güncellemeyle Marka ve Turquality Desteğine İlişkin Genelge'ye yeni destek unsurları eklendi: danışmanlık kapsamında satın alınacak veya kiralanacak yazılım ürün/hizmetleri için Teknolojik Ürün Belgesi (TÜR Belgesi) şartı getirildi, hedef pazar başına verilen 5 yıllık destek süresinin sonuna kullanılmayan yıllar bir defaya mahsus eklenebilecek, Türk ihraç ürünleri fuarlarına katılım yüzde 75 oranında ve destek üst limitinden muaf şekilde desteklenecek. Ayrıca yurt dışındaki alıcı ve kamu temsilcilerinin Türkiye'de ağırlanmasına yönelik tanıtım faaliyetleri ile bayi/distribütör satış noktalarında marka odaklı teşhir alanları oluşturulması da destek kapsamına alındı.",
    kaynakUrl:
      "https://www.bloomberght.com/turk-markalarinin-rekabet-gucunu-artiracak-destekler-uygulamaya-alindi-3792982",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Danışmanlık kapsamında yazılım alımı planlayan Turquality/Marka Destek Programı firmalarına, tedarikçinin TÜR Belgesi'ne sahip olup olmadığını satın alma öncesi kontrol etmelerini öneririm; aksi halde o kalem destek kapsamı dışında kalabilir. Yurt dışı bayi/distribütör ağı olan firmalara da teşhir alanı desteğini mevcut genelge metniyle birlikte değerlendirmelerini öneririm.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "2 Kasım 2026",
    eklendiTarihi: "2026-12-01",
    baslik:
      "Bakan Kacır: İmalat sanayinde kurumlar vergisi yüzde 12,5'e indirildi, son bir yılda 10.285 teşvikli yatırım tamamlandı",
    ozet:
      "Sanayi ve Teknoloji Bakanı Mehmet Fatih Kacır, TBMM Plan ve Bütçe Komisyonu'ndaki 2027 yılı bütçe sunumunda imalat sanayinde kurumlar vergisi oranının yüzde 12,5'e indirildiğini açıkladı. Kacır, son bir yılda tamamlanan teşvikli yatırım proje sayısının 10.285'e, bu projelerin toplam tutarının 1 trilyon 263 milyar TL'ye ulaştığını, teşvik edilen yatırımlarla son bir yılda 231.685 kişilik istihdam oluştuğunu belirtti. İmalat sanayi katma değerinin son bir yılda yüzde 9,7 artışla 259 milyar dolara çıktığını, Ar-Ge harcamasının GSYH'ye oranının yüzde 1,55'e yükseldiğini de sözlerine ekledi.",
    kaynakUrl:
      "https://www.foreks.com/haber/detay/6ae89133422c786f3f7aee1f/FRKS/tr/yenileme-bakan-kacir-imalat-sanayi-katma-degerimiz-son-bir-yilda-yuzde-9-7-artarak-259-milyar-dolara-yukseldi-02-11-26/",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: İmalat sanayinde kurumlar vergisi oranının yüzde 12,5'e inmesi ciddi bir maliyet avantajı olabilir, ama bu indirimin hangi faaliyet ve kazanç türlerini kapsadığı şirketten şirkete değişebilir. İmalat faaliyeti olan işletmelere, kendi durumlarının bu indirimin şartlarını karşılayıp karşılamadığını mali müşavirleriyle teyit etmelerini öneririm.",
  },
  {
    kurum: "SPK",
    tarih: "12-13 Kasım 2026",
    eklendiTarihi: "2026-12-02",
    baslik:
      "Borsada üç farklı yapısal hamle: Investco Holding'den halka arz, Ata Turizm'den birleşme, Loras Holding'den sermaye tavanı başvurusu",
    ozet:
      "Kamuyu Aydınlatma Platformu'na yapılan bildirimlere göre Investco Holding, yüzde 100 bağlı ortaklığı REM Girişim Sermayesi Yatırım Ortaklığı için 12 Kasım 2026'da SPK'ya halka arz başvurusunda bulundu. Ata Turizm, yüzde 100 bağlı ortaklıkları Gökyüzü Balonculuk ve Kapadokya Balonculuk'u tasfiyesiz ve kolaylaştırılmış usulle kendi bünyesinde birleştirmek için SPK'ya başvurdu; Loras Holding ise kayıtlı sermaye tavanını 1,2 milyar TL'den 15 milyar TL'ye çıkarmak üzere SPK ve Ticaret Bakanlığı'na başvuru kararı aldı.",
    kaynakUrl:
      "https://www.cnbce.com/borsa/3-sirketten-spkya-basvuru-halka-arz-birlesme-ve-sermaye-tavani-hamleleri-h41787",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Üç başvuru da henüz SPK onay sürecinde, kesinleşmiş bir işlem değil. Grup şirketleri arasında birleşme veya kayıtlı sermaye tavanı artırımı planlayan holding yapılarına, bu başvuruların hangi usul üzerinden ilerlediğini kendi yapılarıyla karşılaştırmalarını öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "19 Kasım 2026 (2025 ETBİS verileri ve 2027 sektör değerlendirmesi)",
    eklendiTarihi: "2026-12-02",
    baslik:
      "Türkiye'de e-ticaret hacmi 2025'te 4,57 trilyon TL'ye çıktı, 2027'de 8,5 trilyon TL'yi aşması bekleniyor",
    ozet:
      "Ticaret Bakanlığı'nın ETBİS verilerine göre Türkiye'de e-ticaret hacmi 2025'te bir önceki yıla göre yüzde 52,2 artışla 4,57 trilyon TL'ye, işlem sayısı ise 5,94 milyar adede ulaştı. 19 Kasım 2026'da paylaşılan bir sektör değerlendirmesinde, Orta Vadeli Program'ın 2027 için öngördüğü yüzde 4,2'lik büyüme ve e-ticaretin toplam ticaret içindeki payının yüzde 19,3'e çıkması hedefi baz alınarak, pazar hacminin 2026'da 6,3-6,5 trilyon TL'ye, 2027'de ise 8,5 trilyon TL'nin üzerine çıkabileceği öngörülüyor.",
    kaynakUrl:
      "https://www.foreks.com/haber/detay/6afeadb44b18523914465594/PICNEWS/tr/e-ticaret-pazarinda-2027-icin-85-trilyon-tl-beklentisi-19-11-26/",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Bu büyüme oranları resmi bir veri değil, sektör değerlendirmesine dayanan bir öngörü. Yıllık satış planlamasını tek bir tahmine bağlamadan, eğitim/danışmanlık ve elektronik gibi internet harcamalarında yüksek büyüme gösteren kategorilerdeki eğilimi kendi e-ticaret kanalınızın verileriyle karşılaştırmanızı öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "12 Kasım 2026",
    eklendiTarihi: "2026-12-03",
    baslik:
      "Reklam Kurulu 375. toplantısında 141 dosyayı karara bağladı: 119 durdurma, 35,9 milyon TL ceza",
    ozet:
      "Ticaret Bakanlığı Reklam Kurulu'nun 12 Kasım 2026 tarihli 375. toplantısında incelenen 141 dosyanın 119'unda durdurma kararı verildi, toplam 35 milyon 866 bin 446 TL idari para cezası kesildi; 22 dosyada ise tanıtımların mevzuata aykırı olmadığına karar verildi. Toplantıda en çok öne çıkan konu, kanıtlanamayan ve sürekli hale gelen indirim vaatleriydi; bu kapsamda bir firmaya 5 milyon TL ceza verilip reklamları durduruldu. Mobil tarife taahhüt süreleri, taksit bilgilendirmeleri ve çevrim içi tüketici değerlendirmeleri de denetim başlıkları arasında yer aldı.",
    kaynakUrl:
      "https://www.sabah.com.tr/ekonomi/aldatici-reklama-gecit-yok-ticaret-bakanligindan-359-milyon-tl-idari-para-cezasi-7703448",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Kurulun özellikle 'sürekli indirim' vaatlerine odaklanması dikkat çekici; bir ürünü fiilen hiç normal fiyattan satmadan sürekli 'indirimli' göstermek artık somut bir ceza riski taşıyor. İndirim kampanyası yürüten işletmelere, iddia ettikleri indirim oranını ispatlayabilecek fiyat geçmişi kayıtlarını tutmalarını öneririm.",
  },
  {
    kurum: "Hazine ve Maliye Bakanlığı",
    tarih: "24 Kasım 2026",
    eklendiTarihi: "2026-12-03",
    baslik:
      "VUK Genel Tebliği (Sıra No: 599) yayımlandı: 2026 yılı yeniden değerleme oranı %27,83 olarak belirlendi",
    ozet:
      "Hazine ve Maliye Bakanlığı'nın (Gelir İdaresi Başkanlığı) 24 Kasım 2026 tarihli, 33440 sayılı Resmî Gazete'de yayımlanan 599 sıra no'lu Vergi Usul Kanunu Genel Tebliği'yle 2026 yılı yeniden değerleme oranı %27,83 olarak tespit edildi. Oran, TÜİK'in Yurt İçi Üretici Fiyat Endeksi'ndeki Ekim ayı değişimine göre hesaplandı ve 2026 yılının son geçici vergi dönemi için de geçerli olacak.",
    kaynakUrl:
      "https://www.muhasebetr.com/muhasebeyazilari/guncelmevzuat/mevzuat_oku.php?mevzuat_id=7263",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Bu oran sadece amortismana esas değerleri değil, doğrudan gider yazılabilecek demirbaş/sabit kıymet sınırı gibi pek çok eşiği de belirliyor. Yıl sonuna yaklaşırken büyük tutarlı bir demirbaş veya ekipman alımı planlayan işletmelere, alım tarihini mali müşavirleriyle birlikte 2026/2027 sınırlarına göre değerlendirmelerini öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "3 Aralık 2026",
    eklendiTarihi: "2026-12-04",
    baslik:
      "TÜİK Kasım 2026 enflasyon verilerini açıkladı: Yıllık TÜFE yüzde 30,08'e yükseldi",
    ozet:
      "Türkiye İstatistik Kurumu'nun 3 Aralık 2026'da açıkladığı verilere göre tüketici fiyatları kasımda aylık yüzde 1,11 arttı, yıllık enflasyon ekimdeki yüzde 29,77'den yüzde 30,08'e yükseldi. Gıda ve alkolsüz içecekler grubunda yıllık artış yüzde 31,50 olurken, konut-su-elektrik-gaz grubunda yüzde 39,82, ulaştırmada yüzde 35,03 artış kaydedildi; yılın ilk on bir ayındaki toplam fiyat artışı yüzde 28,94'e ulaştı.",
    kaynakUrl:
      "https://www.forbes.com.tr/ekonomi/kasim-ayi-enflasyonu-yuzde-1-11-yillik-enflasyon-yuzde-30-08-oldu",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Ekimden sonra ikinci ayda da yıllık enflasyonun yükselmesi, yıl sonu bütçe varsayımlarını düşük bir enflasyon senaryosuyla kuran işletmeler için bir uyarı niteliğinde. İşletmelere aralık ayı fiyat ve ücret revizyonlarını güncel oranla yeniden kontrol etmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "1 Aralık 2026",
    eklendiTarihi: "2026-12-04",
    baslik:
      "Ticaret Bakanlığı, e-İhracat Desteklerine İlişkin Genelge'de kapsamlı değişiklik yaptı",
    ozet:
      "Ticaret Bakanlığı'nın 1 Aralık 2026'da duyurduğu güncellemeyle firma başına ödenebilecek yıllık toplam e-ihracat destek tutarı, firmanın yıllık e-ihracat değerinin yüzde 50'si ile sınırlandı; bu düzenleme 1 Ocak 2027 ve sonrasındaki faaliyetlere ilişkin başvuruları kapsayacak. Çevrim İçi Mağaza ve Hedef Ülke e-Ticaret Paydaşlarından Alınan Hizmetler Desteği için gereken e-ihracat tutarı 1 milyon dolardan 500 bin dolara düşürüldü; destek ödemesi talep edilmeyen yıllar bir defaya mahsus olmak üzere destek süresinin sonuna eklenebilecek.",
    kaynakUrl:
      "https://bloomberght.com/e-ihracat-desteklerine-iliskin-esaslar-yeniden-duzenlendi-3796157",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Çevrim içi mağaza desteğindeki eşiğin 500 bin dolara düşmesi, daha önce bu desteğe erişemeyen küçük ölçekli e-ihracatçılar için bir fırsat olabilir. 2027'den itibaren devreye girecek yüzde 50'lik üst sınırı da dikkate alarak gelecek yılın destek bütçesini şimdiden planlamalarını öneririm.",
  },
  {
    kurum: "Rekabet Kurumu",
    tarih: "2 Kasım 2026 (soruşturma kararı 8 Ekim 2026 tarihli)",
    eklendiTarihi: "2026-12-04",
    baslik:
      "Rekabet Kurulu, Google'ın yapay zekâ destekli arama özelliklerine geçici tedbir uyguladı",
    ozet:
      "Rekabet Kurulu'nun 8 Ekim 2026 tarihli kararıyla, Google'ın Arama'daki Yapay Zekâ Önizlemeleri (AI Overviews) ve Yapay Zekâ Modu (AI Mode) özelliklerinin haber yayıncıları ve içerik üreticilerine giden trafiği olumsuz etkileyip etkilemediği ve 4054 sayılı Kanun'un 6. maddesini ihlal edip etmediği soruşturuluyor. Kurul, yayıncılara karşı ayrımcı ve sömürücü davranış şüphesinin kuvvetli olduğunu belirterek Google'dan içerik kullanım koşullarını ayrımcı olmayacak ve içeriğin ekonomik değerini yansıtacak şekilde düzenlemesini isteyen bir geçici tedbir uyguladı.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/11/02/googlein-yapay-zeka-hizmetlerine-sorusturma-ve-tedbir/",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Bu soruşturma doğrudan Google'ı ilgilendiriyor, ama arama trafiğine bağımlı çalışan içerik üreticisi ve yayıncı işletmeler için de önemli bir gelişme. Organik trafiğe dayalı bir iş modeli olan işletmelere, yapay zekâ destekli arama özelliklerinin sitelerine olan trafiği nasıl etkilediğini yakından takip etmelerini öneririm.",
  },
  {
    kurum: "İSO",
    tarih: "1 Aralık 2026 (Kasım 2026 verileri)",
    eklendiTarihi: "2026-12-05",
    baslik:
      "İSO Türkiye İmalat PMI Kasım'da 46,8'e geriledi, daralma 32. aya ulaştı",
    ozet:
      "İstanbul Sanayi Odası ve S&P Global'in birlikte yayımladığı İSO Türkiye İmalat PMI, Kasım 2026'da ekimdeki 47,3 puandan 46,8'e gerileyerek yedi ayın en düşük seviyesine indi; endeks 32 aydır art arda 50 eşiğinin altında kalıyor. Takip edilen 10 imalat sektörünün tamamında üretim azaldı. S&P Global ekonomisti Andrew Harker, zayıf talebin, keskin fiyat artışlarının ve tedarik zincirindeki aksamaların imalatçıların önündeki temel sorunlar olmaya devam ettiğini belirtti.",
    kaynakUrl:
      "https://www.bloomberght.com/imalat-gostergesi-yedi-ayin-en-dusuk-seviyesinde-3796150",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Endeksin 32 aydır 50 eşiğinin altında kalması, imalat tarafındaki talep zayıflığının artık geçici değil süreklilik kazanmış bir eğilim olduğunu gösteriyor. İmalat KOBİ'lerine 2027 üretim ve bütçe planlarını tek bir aylık veriye değil, bu uzun daralma eğilimine göre temkinli kurmalarını öneririm.",
  },
  {
    kurum: "Hazine ve Maliye Bakanlığı",
    tarih: "3 Aralık 2026",
    eklendiTarihi: "2026-12-06",
    baslik:
      "Tahsilat Genel Tebliği (Seri: B Sıra No: 21) yayımlandı: Vadesi geçmiş vergi borçları yüzde 18 faizle 72 aya kadar taksitlendirilebilecek",
    ozet:
      "Hazine ve Maliye Bakanlığı'nın (Gelir İdaresi Başkanlığı) 3 Aralık 2026 tarihli, 33449 sayılı Resmî Gazete'de yayımlanan Tahsilat Genel Tebliği'yle 30 Kasım 2026 itibarıyla vadesi geldiği halde ödenmemiş vergi borçları için yıllık yüzde 18 tecil faiziyle taksitlendirme imkanı getirildi. Taksit süresi borçlunun durumuna göre değişiyor: bilanço veya işletme hesabı esasına göre defter tutan mükellefler likidite oranlarına bağlı olarak 48, 60 veya 72 ay arasında taksit seçebiliyor, KDV borçlarında taksit süresi 36 ay ile sınırlı. Özel tüketim vergisi ve banka sigorta muameleleri vergisi bu düzenleme kapsamı dışında tutuldu; başvuru için son tarih 5 Şubat 2027, ilk taksitler Şubat 2027'de başlayacak.",
    kaynakUrl:
      "https://www.turmob.org.tr/arsiv/mbs/resmigazete/33449-33449-1.pdf",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Yüzde 18'lik tecil faizi, Haziran 2026'daki önceki tebliğdeki orana göre belirgin şekilde düşük; nakit akışı sıkışık olan işletmeler için bu başvuru penceresini değerlendirmelerini öneririm. Taksit süresinin bilanço esasına göre defter tutanlarda likidite oranına bağlı olması nedeniyle, başvuru öncesi mali müşavirle hangi taksit süresine hak kazanıldığının netleştirilmesi gerekiyor.",
  },
  {
    kurum: "TCMB",
    tarih: "24 Kasım 2026 (1 Aralık 2026'da yürürlüğe girdi)",
    eklendiTarihi: "2026-12-05",
    baslik:
      "TCMB, kredi kartı azami faiz oranlarını 37 ay sonra ilk kez indirdi",
    ozet:
      "Türkiye Cumhuriyet Merkez Bankası'nın 24 Kasım 2026'da açıkladığı düzenlemeyle kredi kartı azami faiz oranlarının hesabında kullanılan referans oran yüzde 3,11'den yüzde 2,94'e indirildi; yeni oranlar 1 Aralık 2026'dan itibaren uygulanıyor. Türk lirası kredi kartlarında aylık azami akdi faiz dönem borcu tutarına göre yüzde 3,08 ile yüzde 4,08 arasına, nakit avans ve kredili mevduat hesabında ise yüzde 4,08'e geriledi; yabancı para kartlarında da faiz tavanlarında indirim yapıldı. Düzenleme daha önce tahakkuk etmiş faizleri veya kart borcunun anaparasını etkilemiyor.",
    kaynakUrl:
      "https://www.foreks.com/haber/detay/6b054be3b384684682378a81/PICNEWS/tr/tcmb-kredi-karti-azami-faiz-oranlarini-dusurdu-yeni-oranlar-1-aralik-ta-yururluge-girecek-24-11-26/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: 37 ay sonra gelen bu ilk indirim küçük görünse de, kredi kartı veya KMH üzerinden kısa vadeli nakit yönetimi yapan işletmelere bir maliyet avantajı sağlayabilir. Yine de bu oranlar hâlâ yüksek seviyede; işletmelere kart ve KMH kullanımını banka kredisi gibi diğer finansman seçenekleriyle maliyet açısından karşılaştırarak planlamalarını öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "3 Aralık 2026",
    eklendiTarihi: "2026-12-07",
    baslik:
      "Kasım ihracatı yıllık yüzde 9,1 artışla 24,6 milyar dolara çıktı, Cumhuriyet tarihinin en yüksek kasım rakamı oldu",
    ozet:
      "Ticaret Bakanı Ömer Bolat'ın 3 Aralık 2026'da İzmir'de açıkladığı verilere göre kasım ihracatı yıllık yüzde 9,1 artışla 24 milyar 562 milyon dolara çıkarak Cumhuriyet tarihinin en yüksek kasım ayı rakamına ulaştı. Ocak-kasım döneminde ihracat yüzde 5,9 artışla 261,4 milyar dolara, yıllıklandırılmış mal ihracatı ise 287,7 milyar dolarla tüm zamanların en yüksek seviyesine çıktı. Kasım ithalatı enerji fiyatlarındaki artışın etkisiyle yüzde 14,7 artarak 34 milyar 988 milyon dolara yükseldi, dış ticaret açığı yüzde 30,2 büyüyerek 10,4 milyar dolara ulaştı; enerji hariç açık ise yüzde 24,1 azaldı.",
    kaynakUrl:
      "https://www.cnbce.com/haberler/ihracatta-tarihi-rekor-ithalatta-enerji-baskisi-bakan-bolat-rakamlari-acikladi-h43190",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: İhracat rakamı rekor kırarken ithalattaki enerji kaynaklı sıçrama ve büyüyen dış ticaret açığı gözden kaçmamalı. Enerji yoğun üretim yapan işletmelere maliyet ve fiyatlandırma planlarını bu ayrışmaya göre gözden geçirmelerini öneririm.",
  },
  {
    kurum: "SPK",
    tarih: "1 Aralık 2026",
    eklendiTarihi: "2026-12-07",
    baslik:
      "SPK, Polisan Holding'de yönetim kontrolü değişikliği sonrası zorunlu pay alım teklifini onayladı",
    ozet:
      "Sermaye Piyasası Kurulu'nun 1 Aralık 2026 tarihli bülteninde, Corex Ports and Terminals Dilovası Liman İşletmeleri'nin Polisan Holding'de yüzde 77,7268 oranındaki payı devralarak yönetim kontrolünü ele geçirmesi sonrası hazırlanan zorunlu pay alım teklifi bilgi formu onaylandı. Teklif fiyatı, 1 TL nominal pay başına 25,27 TL ile işlem tarihinden önceki iş günü TCMB döviz alış kuruyla hesaplanacak 0,54026945 ABD doları karşılığı TL tutarından yüksek olanı esas alacak. Aynı bültende Tarım Kredi Lojistik'in, sermayesinin tamamına sahip olduğu Tarım Kredi Tarım Ürünleri Lisanslı Depoculuk'u kolaylaştırılmış usulde devralmasına ilişkin birleşme başvurusu da onaylandı.",
    kaynakUrl:
      "https://www.cnbce.com/borsa/spkdan-yeni-kararlar-pay-satislari-milyarlik-ihraclar-ve-birlesme-onayi-g42979",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Zorunlu pay alım teklifi fiyatının TL ve döviz bazlı iki ayrı formülden yüksek olanına bağlanması, kontrol değişikliği sonrası azınlık pay sahiplerinin çıkış fiyatını kur hareketlerine karşı da koruyor. Benzer bir kontrol değişikliğine giren şirketlerin pay sahiplerine, teklif fiyatının hesaplanma yöntemini erken aşamada incelemelerini öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "30 Kasım 2026 (Ekim 2026 verileri)",
    eklendiTarihi: "2026-12-08",
    baslik:
      "TÜİK: Ekim 2026'da işsizlik oranı 0,1 puan düşüşle yüzde 8,3'e geriledi",
    ozet:
      "Türkiye Cumhurbaşkanlığı Strateji ve Bütçe Başkanlığı'nın 30 Kasım 2026'da açıkladığı TÜİK verilerine göre mevsim etkisinden arındırılmış işsizlik oranı Ekim'de bir önceki aya göre 0,1 puan azalarak yüzde 8,3'e geriledi; işsiz sayısı 29 bin kişi azalarak 2 milyon 937 bine indi. İstihdam edilenlerin sayısı 131 bin kişi artarak 32 milyon 582 bine, istihdam oranı yüzde 48,5'e yükseldi; işsizlik oranı erkeklerde yüzde 6,8, kadınlarda yüzde 11,1 olarak ölçüldü ve 15-24 yaş grubunda genç işsizlik oranı 0,5 puan düşüşle yüzde 14,4'e geriledi.",
    kaynakUrl: "https://www.sbb.gov.tr/2026-yili-ekim-ayi-isgucu-piyasasi-gelismeleri-aciklandi/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Eylül'deki sıçramanın ardından işsizliğin tekrar hafif gerilemesi, istihdam piyasasındaki dalgalı seyrin sürdüğünü gösteriyor. İşe alım planlayan işletmelere, tek bir aylık iyileşmeye güvenmeden kadın ve genç işsizliğindeki farklı seyri de ayrıca takip etmelerini öneririm.",
  },
  {
    kurum: "TCMB",
    tarih: "20 Kasım 2026 (Kasım 2026 verileri)",
    eklendiTarihi: "2026-12-08",
    baslik:
      "TCMB verileri: Reel kesim güveni Kasım'da hafif yükseldi, kapasite kullanım oranı geriledi",
    ozet:
      "Türkiye Cumhuriyet Merkez Bankası'nın 20 Kasım 2026'da açıkladığı İktisadi Yönelim İstatistikleri ve Reel Kesim Güven Endeksi çalışmasına göre, mevsimsellikten arındırılmış Reel Kesim Güven Endeksi Kasım'da ekimdeki 101,1'den 101,3'e yükseldi; arındırılmamış endeks ise 0,6 puan gerileyerek 99,2'ye indi. Aynı dönemde imalat sanayinde mevsimsellikten arındırılmış kapasite kullanım oranı yüzde 74,3'ten yüzde 74,1'e geriledi. Anket, imalat sanayinde faaliyet gösteren 1.960 iş yerinin 2-13 Kasım 2026 arasındaki yanıtlarına dayanıyor.",
    kaynakUrl: "https://bloomberght.com/reel-kesim-guveni-kasim-3795246",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Güven endeksindeki ufak artışa karşın kapasite kullanımının gerilemesi, imalatçı işletmelerde üretim hacminin beklentilerden daha yavaş seyrettiğine işaret ediyor. İmalat KOBİ'lerine yıl sonu stok ve üretim planlarını bu ayrışmayı göz önünde bulundurarak gözden geçirmelerini öneririm.",
  },
  {
    kurum: "Çalışma ve Sosyal Güvenlik Bakanlığı",
    tarih: "9 Aralık 2026",
    eklendiTarihi: "2026-12-09",
    baslik:
      "Asgari Ücret Tespit Komisyonu, 2027 yılı asgari ücreti için ilk toplantısını yaptı",
    ozet:
      "Çalışma ve Sosyal Güvenlik Bakanlığı'nın ev sahipliğinde, işçi tarafını temsilen Türk-İş'in ve işveren tarafını temsilen TİSK'in katıldığı Asgari Ücret Tespit Komisyonu, 9 Aralık 2026 Çarşamba günü saat 11.00'de ilk toplantısını yaptı. Komisyon kararlarını oy çokluğuyla alıyor; yeni asgari ücretin 31 Aralık'a kadar açıklanarak 1 Ocak 2027'den itibaren yürürlüğe girmesi bekleniyor.",
    kaynakUrl:
      "https://www.bloomberght.com/asgari-ucret-toplantisinin-ilk-tarihi-belli-oldu-3796295",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: İlk toplantıda henüz bir zam oranı açıklanmıyor, sadece görüşme takvimi kuruluyor. 2027 bütçesini kuran işletmelere, kararı beklerken farklı zam senaryolarını şimdiden hazırlamalarını ve bütçe sürecini durdurmamalarını öneririm.",
  },
  {
    kurum: "Hazine ve Maliye Bakanlığı",
    tarih: "24 Kasım 2026",
    eklendiTarihi: "2026-12-09",
    baslik:
      "598 Sıra No'lu VUK Genel Tebliği yayımlandı: e-Arşiv Fatura, e-Bilet ve yeni nesil ödeme kaydedici cihaz düzenlemeleri değişti",
    ozet:
      "Hazine ve Maliye Bakanlığı'nın (Gelir İdaresi Başkanlığı) 24 Kasım 2026 tarihli, 33440 sayılı Resmî Gazete'de yayımladığı 598 Sıra No'lu Vergi Usul Kanunu Genel Tebliği, 509 Sıra No'lu Tebliğ'de değişiklik yaparak e-Arşiv Fatura, e-Bilet ve e-Serbest Meslek Makbuzu uygulamalarını güncelliyor. e-Arşiv uygulamasına dahil olmayan mükellefler faturalarını izin verilen yeni nesil ödeme kaydedici cihazlar üzerinden de e-Arşiv Fatura olarak düzenleyebilecek; hekim, diş hekimi ve veteriner hekimler e-Serbest Meslek Makbuzu düzenleyen bu cihazları işyerinde bulundurduklarında ayrıca POS cihazı bulundurma zorunluluğundan muaf tutuluyor. Tebliğ 1 Ocak 2027'de yürürlüğe girecek.",
    kaynakUrl:
      "https://www.turmob.org.tr/arsiv/mbs/resmigazete/33440-vuk-509.pdf",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Değişikliğin büyük kısmı teknik bir güncelleme, ama serbest meslek faaliyeti yürüten hekim ve veteriner hekimlere getirilen POS cihazı muafiyeti somut bir maliyet avantajı. Yeni nesil ödeme kaydedici cihaz kullanan işletmelere, 1 Ocak 2027'ye kadar cihaz ve yazılım sağlayıcılarıyla uyum sürecini teyit etmelerini öneririm.",
  },
  {
    kurum: "Siber Güvenlik Başkanlığı",
    tarih: "18 Kasım 2026",
    eklendiTarihi: "2026-12-09",
    baslik:
      "Siber Güvenlik Başkanlığı, Siber Dayanıklılık ve Denetim Yönetmeliği taslaklarını görüşe açtı",
    ozet:
      "Siber Güvenlik Başkanlığı, 7545 sayılı Siber Güvenlik Kanunu'nun uygulanmasına yönelik Siber Dayanıklılık Yönetmeliği ve Denetim Yönetmeliği taslaklarını 18 Kasım 2026'da kamuoyunun görüşüne açtı; görüş bildirme süresi 3 Aralık 2026'da sona erdi. Siber Dayanıklılık Yönetmeliği taslağı, siber uzayda faaliyet gösteren kamu kurum ve kuruluşları ile gerçek ve tüzel kişileri kapsıyor; Başkanlık kuruluşları faaliyet alanı, hizmetlerin kritikliği ve siber risk düzeyine göre sınıflandırarak farklı yükümlülükler belirleyebilecek. Denetim Yönetmeliği taslağı ise Başkanlığın denetim, inceleme ve gözetim faaliyetlerine ilişkin usul ve esasları düzenliyor.",
    kaynakUrl:
      "https://www.erdem-erdem.av.tr/siber-dayaniklilik-yonetmeligi-ve-denetim-yonetmeligi-taslaklari-yayimlandi",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Taslak henüz kesinleşmedi ve kapsama giren işletme büyüklükleri şimdilik netleşmiş değil, ama 'gerçek ve tüzel kişi' tanımının genişliği dikkat çekici. Siber uzayda faaliyet gösteren yazılım ve teknoloji şirketlerine, yönetmeliğin kesinleşmiş halini ve kapsam/sınıflandırma kriterlerini yayımlandığında yakından incelemelerini öneririm.",
  },
  {
    kurum: "TÜBİTAK",
    tarih: "4 Kasım 2026",
    eklendiTarihi: "2026-12-10",
    baslik: "TÜBİTAK, 2244 Sanayi Doktora Programı 2026 yılı çağrısını açtı",
    ozet:
      "TÜBİTAK Bilim İnsanı Destek Programları Başkanlığı'nın (BİDEB) 4 Kasım 2026'da yayımladığı duyuruya göre 2244 Sanayi Doktora Programı'nın 2026 yılı çağrısı başvuruya açıldı; başvurular TÜBİTAK Yönetim Bilgi Sistemi (TYBS) üzerinden 22 Aralık 2026'ya kadar alınacak. Program, Ar-Ge veya tasarım merkezi bulunan, teknopark bünyesindeki ya da daha önce bir TÜBİTAK projesi tamamlamış şirketlerin bir üniversiteyle protokol imzalayarak doktora öğrencisi istihdam etmesini destekliyor; 1 Ocak 2026'dan itibaren tam zamanlı bursiyer desteği aylık 35.000 TL, yarı zamanlı bursiyer desteği aylık 9.500 TL olarak uygulanıyor.",
    kaynakUrl:
      "https://tubitak.gov.tr/tr/duyuru/2244-sanayi-doktora-programi-2026-yili-cagrisi-acildi-0",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Ar-Ge veya tasarım merkezi olan ya da teknoparkta yer alan şirketler için bu program, doktoralı bir araştırmacıyı bursla istihdam etmenin maliyetinin büyük kısmını TÜBİTAK'a taşıyor. Başvuru bir üniversiteyle protokol imzalanmasını gerektirdiğinden, 22 Aralık'a kadar kalan süreyi dar bulan şirketlere işbirliği yapacakları üniversiteyle şimdiden iletişime geçmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "12 Kasım 2026",
    eklendiTarihi: "2026-12-10",
    baslik:
      "Reklam Kurulu 375. toplantısında 119 dosyada durdurma, yaklaşık 35,9 milyon TL idari para cezası kararı aldı",
    ozet:
      "Ticaret Bakanlığı Reklam Kurulu'nun 12 Kasım 2026'da yaptığı 375. toplantısında değerlendirilen 141 dosyadan 119'unda durdurma cezası verildi, toplam 35 milyon 866 bin 446 TL idari para cezası kesildi. Toplantıda öne çıkan ihlaller arasında mağazaların tüm ürünlerde sürekli yüksek oranlı indirim iddiası taşıyan reklamlar ile mobil operatörlerin '12 ay taahhüt' kampanyalarında gerçek taahhüt koşullarının tüketici beklentisini karşılamaması yer aldı.",
    kaynakUrl:
      "https://www.dha.com.tr/gundem/reklam-kurulundan-mevzuata-aykiri-reklamlara-35-9-milyon-lira-ceza-2983180",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Sürekli indirim vurgusu yapan kampanyalar ve taahhütlü tarife reklamları, kurulun son dönemde yakından izlediği başlıklar arasında. Kampanya metnini yayına almadan önce fiyat ve indirim iddialarının süresini, taahhüt koşullarının ise reklamda açıkça ve tüketici beklentisiyle örtüşecek şekilde belirtildiğini kontrol etmelerini öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "3 Aralık 2026 (Kasım 2026 verileri)",
    eklendiTarihi: "2026-12-11",
    baslik: "TÜİK: Kasım 2026'da yıllık enflasyon yüzde 30,08'e yükseldi",
    ozet:
      "Türkiye İstatistik Kurumu'nun 3 Aralık 2026'da açıkladığı verilere göre tüketici fiyatları kasımda aylık yüzde 1,11, yıllık yüzde 30,08 arttı; yıllık enflasyon ekimdeki yüzde 29,77 seviyesinden yeniden yüzde 30'un üzerine çıktı. Aynı dönemde yıllık çekirdek enflasyon (B endeksi) yüzde 27,92, on iki aylık ortalamalara göre artış yüzde 31,13 olarak ölçüldü.",
    kaynakUrl:
      "https://www.capital.com.tr/haberler/tum-haberler/tuik-2026-yili-kasim-ayi-enflasyon-rakamlarini-acikladi",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Yıllık enflasyonun yeniden yüzde 30'un üzerine çıkması, 2027 bütçesini düşük bir enflasyon senaryosuyla kuran işletmeler için bir uyarı niteliğinde. Fiyatlandırma ve maliyet planlarını tek bir aylık veriye göre değil, son birkaç ayın eğilimine göre gözden geçirmelerini öneririm.",
  },
  {
    kurum: "TCMB",
    tarih: "10 Aralık 2026",
    eklendiTarihi: "2026-12-11",
    baslik: "TCMB yılın son PPK toplantısında politika faizini yüzde 36'da sabit tuttu",
    ozet:
      "Türkiye Cumhuriyet Merkez Bankası Para Politikası Kurulu, 10 Aralık 2026'daki yılın son toplantısında bir hafta vadeli repo ihale faizini yüzde 36'da, gecelik borç verme ve borçlanma faizlerini de değiştirmeden bıraktı. Karar metninde, aylık dalgalanmalara rağmen son verilerin enflasyonun ana eğilimindeki gerilemeyi doğruladığı ve sıkı para politikası duruşunun fiyat istikrarı sağlanana kadar sürdürüleceği belirtildi.",
    kaynakUrl:
      "https://www.gzt.com/ekonomi/tcmb-aralik-2026-faiz-karari-aciklandi-politika-faizi-yuzde-36da-4288108",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Faizin beklentiyle uyumlu şekilde sabit kalması piyasalarda sürpriz yaratmadı, ama 2027 bütçesini düşük faiz senaryosuyla kuran işletmeler için kredi maliyetlerinin yakın vadede hızla gerilemeyeceğini gösteriyor. Yatırım ve kredi kararlarını tek bir toplantıya göre değil, kurulun önümüzdeki aylarda yayımlayacağı toplantı özetlerini de takip ederek şekillendirmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "1 Aralık 2026",
    eklendiTarihi: "2026-12-11",
    baslik:
      "Ticaret Bakanlığı e-ihracat desteklerinde başvuru eşiğini düşürdü, yıllık destek tavanı getirdi",
    ozet:
      "Ticaret Bakanlığı'nın 1 Aralık 2026'da güncellediği E-İhracat Desteklerine İlişkin Genelge'yle Çevrim İçi Mağaza ve Hedef Ülke E-Ticaret Paydaşlarından Alınan Hizmetler Desteği için aranan yıllık e-ihracat tutarı 1 milyon dolardan 500 bin dolara düşürüldü. Aynı güncellemeyle 1 Ocak 2027'den itibaren gerçekleştirilecek faaliyetlere ilişkin başvurularda bir firmaya ödenebilecek yıllık toplam destek, o firmanın yıllık e-ihracat değerinin yüzde 50'siyle sınırlandırıldı; firmalar destek ödemesi almadıkları yılları bir defaya mahsus olmak üzere destek süresinin sonuna ekleyebilecek.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakanligi-e-ihracat-desteklerinin-daha-etkin-kullanilmasi-amaciyla-yeni-duzenlemeler-hayata-gecirdi",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Başvuru eşiğinin yarıya inmesi daha küçük hacimli e-ihracatçılara bu desteğe erişim imkanı açıyor, ama yüzde 50'lik yıllık tavan büyüyen firmalar için 2027'den itibaren bir sınır oluşturuyor. E-ihracat hacmi hızla büyüyen işletmelere, destek başvurularını 2027 öncesinde bu yeni tavanı göz önünde bulundurarak planlamalarını öneririm.",
  },
  {
    kurum: "Çalışma ve Sosyal Güvenlik Bakanlığı",
    tarih: "10 Aralık 2026",
    eklendiTarihi: "2026-12-12",
    baslik:
      "Çalışma Bakanlığı kadın, genç ve mesleki yeterlilik belgesi sahiplerine yönelik istihdam teşvikini 2028 sonuna uzattı",
    ozet:
      "Çalışma ve Sosyal Güvenlik Bakanı Vedat Işıkhan'ın 10 Aralık 2026'da yaptığı açıklamaya göre kadın, genç ve mesleki yeterlilik belgesi sahiplerinin istihdamına yönelik teşvikin süresi, Resmi Gazete'de yayımlanan düzenlemeyle 31 Aralık 2028'e uzatıldı; Cumhurbaşkanı kararıyla bu sürenin 2029 sonuna kadar da uzatılabileceği belirtildi. İŞKUR aracılığıyla uygulanan teşvik için 2027-2029 dönemine toplam 220,5 milyar TL kaynak ayrıldığı, bugüne kadar teşvik kapsamında istihdam edilenlerin yaklaşık yüzde 56'sının kadın olduğu açıklandı.",
    kaynakUrl:
      "https://www.foreks.com/haber/detay/6b1a651d5623134edb2d9ca4/AA/tr/istihdam-tesviki-icin-220-5-milyar-liralik-kaynak-ayrildi-10-12-26/",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Teşvik süresinin 2028 sonuna uzatılması, kadın ve genç istihdamını planlayan işletmeler için bordro maliyetlerini orta vadeli bütçelemeye dahil etme fırsatı sunuyor. İşe alım planlaması yapan işletmelere, teşvikten yararlanma şartlarını İŞKUR üzerinden güncel haliyle teyit etmelerini öneririm.",
  },
  {
    kurum: "SPK",
    tarih: "7 Aralık 2026",
    eklendiTarihi: "2026-12-12",
    baslik:
      "SPK halka açık şirketlerde pay bildirim eşiğini düşürdü, fiili dolaşım ve fon değerleme yöntemlerini yeniden belirledi",
    ozet:
      "Sermaye Piyasası Kurulu'nun 7 Aralık 2026'da yayımladığı basın duyurusuna göre halka açık şirketlerde doğrudan pay sahipliği bildirim eşiği yüzde 5'ten yüzde 3'e düşürüldü; serbest fonlar, girişim sermayesi yatırım fonları ve halka açık ortaklıklar üzerinden edinilen dolaylı paylarda yüzde 10'u aşan tutarların da kamuya açıklanması zorunlu tutuldu. Aynı duyuruyla fiili dolaşımdaki pay oranının hesaplanmasında daha önceki Kurul kararlarını birleştiren tek bir yöntem benimsendi, gayrimenkul ve girişim sermayesi yatırım fonlarının diğer fonların portföyünde net aktif değer esas alınarak değerlenmesi kuralı getirildi.",
    kaynakUrl:
      "https://spk.gov.tr/data/6b1645cf8f95db27a021efba/Bas%C4%B1n%20Duyurusu-07122026.pdf",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Bildirim eşiğinin yüzde 3'e düşmesi, halka açık şirketlerde pay sahipliğini yakından takip eden kurumsal yatırımcılar ve stratejik ortaklar için şeffaflık yükümlülüğünü genişletiyor. Halka açılma veya pay devri planlayan şirketlere, yeni fiili dolaşım ve bildirim kurallarını KAP açıklamalarına yansıtmadan önce danışmanlarıyla birlikte gözden geçirmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "3 Aralık 2026 (Kasım 2026 verileri)",
    eklendiTarihi: "2026-12-13",
    baslik:
      "Ticaret Bakanlığı: Kasım 2026 ihracatı yüzde 9,1 artışla 24,6 milyar dolara çıktı, dış ticaret açığı büyüdü",
    ozet:
      "Ticaret Bakanı Ömer Bolat'ın 3 Aralık 2026'da açıkladığı geçici dış ticaret verilerine göre kasım 2026 ihracatı bir önceki yılın aynı ayına göre yüzde 9,1 artışla 24,6 milyar dolara çıkarak Cumhuriyet tarihinin en yüksek kasım ihracatına ulaştı; aynı ayda ithalat yüzde 14,7 artışla 35 milyar dolara yükseldi ve dış ticaret açığı yüzde 30,2 genişledi. Ocak-Kasım döneminde toplam ihracat yüzde 5,9 artışla 261,4 milyar dolara ulaşırken, yıllıklandırılmış ihracat 287,7 milyar dolarla tüm zamanların en yüksek seviyesine çıktı.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakani-omer-bolat-kasim-ayi-dis-ticaret-verilerini-acikladi",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: İhracattaki artışın ithalattaki artışın gerisinde kalması dış ticaret açığını büyütüyor, bu da yurt dışı pazarlara açılan firmalar için döviz kuru ve girdi maliyeti planlamasının önemini artırıyor. İhracat hacmini büyüten işletmelere yıl sonu bütçelerinde bu açığın etkisini de değerlendirmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "4 Aralık 2026",
    eklendiTarihi: "2026-12-13",
    baslik:
      "Ticaret Bakanlığı, gümrükte risk tespitinde yapay zekâ ve makine öğrenmesi kullanımına mevzuat zemini kazandırdı",
    ozet:
      "Ticaret Bakanlığı'nın 4 Aralık 2026 tarihli ve 33450 sayılı Resmî Gazete'de yayımlanan Sonradan Kontrol ve Riskli İşlemlerin Kontrolü Yönetmeliğinde Değişiklik Yapılmasına İlişkin Yönetmeliği, 2008 tarihli yönetmeliğe yapay zekâ ve makine öğrenmesi gibi ileri veri analitiği tekniklerine ilk kez atıf yaparak riskli firma ve şüpheli işlemlerin tespitinde bu teknolojilerin kullanılmasına mevzuat dayanağı oluşturdu. Değişiklikle bölge müdürlüklerinin kontrol şubelerince yapılan beyanname incelemeleri 'ikincil kontrol' adıyla ilk kez tanımlandı ve Sonradan Kontrol Komisyonu'nun katılımcı sayısı artırıldı.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakanligi-2008-tarihli-sonradan-kontrol-ve-riskli-islemlerin-kontrolu-yonetmeliginde-yaptigi-degisiklikler-ile-gecmis-gumruk-ve-dis-ticaret-islemlerinin-kontrolunde-bircok-yeniligi-hayata-geciriyor",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Yönetmelik değişikliği, gümrük ve dış ticaret işlemlerinde risk tespitinin artık yalnızca örneklem bazlı değil veri analitiğine dayalı yapılabileceğini gösteriyor. Düzenli ithalat veya ihracat yapan işletmelere, geçmiş beyannamelerindeki tutarlılığı ve gümrük kayıtlarını bu değişiklik ışığında önceden gözden geçirmelerini öneririm.",
  },
  {
    kurum: "İSO",
    tarih: "1 Aralık 2026 (Kasım 2026 verileri)",
    eklendiTarihi: "2026-12-13",
    baslik: "İSO Türkiye İmalat PMI kasımda 46,8'e geriledi, daralma 32. aya ulaştı",
    ozet:
      "İstanbul Sanayi Odası'nın 1 Aralık 2026'da açıkladığı İSO Türkiye İmalat PMI, kasımda ekimdeki 47,3 seviyesinden 46,8'e gerileyerek son yedi ayın en düşük seviyesine indi; 50 eşik değerinin altında seyreden daralma eğilimi 32. aya ulaştı. Ekimde üretimini artırabilen tek sektör olan giyim ve deri ürünleri de kasımda hafif daralmaya girerek takip edilen 10 sektörün tamamında üretim geriledi, düşüş temmuzdan bu yana en hızlı yeni sipariş azalışıyla birlikte yaşandı.",
    kaynakUrl:
      "https://www.bloomberght.com/imalat-gostergesi-yedi-ayin-en-dusuk-seviyesinde-3796150",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Endeksin 32 aydır 50 eşiğinin altında kalması, imalat sektöründeki daralmanın artık geçici değil yapısal bir eğilim olarak görüldüğünü gösteriyor. İmalat KOBİ'lerine 2027 üretim ve stok planlarını yalnızca kendi sipariş defterlerine değil bu sektörel eğilime de bakarak gözden geçirmelerini öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "3 Aralık 2026 (Kasım 2026 verileri)",
    eklendiTarihi: "2026-12-14",
    baslik:
      "TÜİK: Kasım 2026'da yurt içi üretici fiyatları yıllık yüzde 28'e çıktı",
    ozet:
      "Türkiye İstatistik Kurumu'nun 3 Aralık 2026'da açıkladığı verilere göre Yurt İçi Üretici Fiyat Endeksi (Yİ-ÜFE) kasımda bir önceki aya göre yüzde 1,31, yıllık bazda ise yüzde 28,00 arttı. İmalat sanayinde yıllık artış yüzde 29,14 olarak ölçülürken, madencilik ve taş ocakçılığında yüzde 3,55'lik aylık artışla sektörler arasında en yüksek aylık yükseliş gerçekleşti. Aynı dönemde TÜFE yıllık yüzde 30,08 artmıştı; üretici ve tüketici fiyatları arasındaki fark son aylarda daralmaya devam ediyor.",
    kaynakUrl:
      "https://www.sbb.gov.tr/2026-yili-kasim-ayi-tuketici-ve-uretici-fiyat-gelismeleri-aciklandi/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Üretici fiyatlarındaki yıllık yüzde 28'lik artışın tüketici enflasyonunun bir miktar altında kalması, maliyet artışlarının henüz satış fiyatlarına tam yansımadığına işaret edebilir. İmalat sanayinde faaliyet gösteren işletmelere, girdi maliyetlerindeki bu artışı 2027 fiyatlandırma ve bütçe planlarına yansıtıp yansıtmadıklarını gözden geçirmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "3 Aralık 2026",
    eklendiTarihi: "2026-12-14",
    baslik:
      "Ticaret Bakanlığı, Ege Üniversitesi ve Ege İhracatçı Birlikleri İzmir'de İhracat Akademisi için protokol imzaladı",
    ozet:
      "Ticaret Bakanı Ömer Bolat'ın 3 Aralık 2026'da İzmir İktisat Kongre Merkezi'nde katıldığı törende Ticaret Bakanlığı İhracat Genel Müdürlüğü, Ege Üniversitesi ve Ege İhracatçı Birlikleri arasında İhracat Akademisi'nin Ege Üniversitesi bünyesinde kurulmasına ilişkin protokol imzalandı. Bolat, Ticaret Bakanlığı ile YÖK arasındaki iş birliği protokolü çerçevesinde bugüne kadar 12 ilde ve 15 üniversitede İhracat Akademisi çalışmalarının başladığını, toplam mezun sayısının 1.663'e ulaştığını açıkladı.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakani-omer-bolat-izmirde-ihracat-akademisi-protokol-imza-torenine-katildi",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: İhracat Akademisi gibi programlar, ihracata yeni başlayan ya da ihracatını büyütmek isteyen işletmelerin en çok zorlandığı konulardan biri olan nitelikli dış ticaret personeli ihtiyacına kısmen çözüm olabilir. Ege bölgesinde faaliyet gösteren işletmelere, programın başvuru ve eğitim takvimini üniversite ya da ihracatçı birliği üzerinden doğrudan teyit etmelerini öneririm.",
  },
  {
    kurum: "KVKK",
    tarih: "9 Aralık 2026",
    eklendiTarihi: "2026-12-14",
    baslik:
      "KVKK, aralarında LG Electronics, Deichmann ve Media Markt Türkiye'nin de bulunduğu çok sayıda şirketin veri ihlali bildirimini yayımladı",
    ozet:
      "Kişisel Verileri Koruma Kurumu'nun resmi internet sitesinde 9 Aralık 2026 tarihinde LG Electronics, Volt Lines Akıllı Ulaşım Teknolojileri, Deichmann Ayakkabıcılık, Media Markt Turkey Ticaret, Veriban Elektronik Veri İşleme ve B.Braun Medikal gibi farklı sektörlerden çok sayıda veri sorumlusuna ait veri ihlali bildirimi aynı anda kamuoyuna duyuruldu. Bildirimlerde ihlallerin büyük kısmının üçüncü taraf yazılım veya sunucu altyapıları üzerinden gerçekleştiği belirtiliyor, Kurul incelemelerin sürdüğünü açıkladı.",
    kaynakUrl: "https://www.kvkk.gov.tr/veri-ihlali-bildirimi",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Aynı gün içinde onu aşkın farklı sektörden şirketin veri ihlali bildiriminin birden yayımlanması, bu tür saldırıların tek bir şirkete özgü olmadığını, çoğu zaman paylaşılan üçüncü taraf yazılım veya altyapı sağlayıcılardan kaynaklanabildiğini gösteriyor. Müşteri verisi işleyen işletmelere, kendi tedarikçi ve entegrasyon zincirlerindeki üçüncü taraf yazılımların güvenlik durumunu da düzenli olarak gözden geçirmelerini öneririm.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "23 Kasım 2026",
    eklendiTarihi: "2026-12-15",
    baslik:
      "Sanayi ve Teknoloji Bakanlığı, sanayi uygulamaları için insansı robot geliştirme çağrısını başvuruya açtı",
    ozet:
      "Sanayi ve Teknoloji Bakanı Mehmet Fatih Kacır'ın 23 Kasım 2026'da duyurduğu Sanayi Uygulamaları İçin İnsansı Robot Geliştirme Çağrısı'yla, yapay zekâ destekli insansı robot geliştiren firmalara proje bütçesinin yüzde 50'si oranında hibe desteği sağlanacak. Başvurular rip.sanayi.gov.tr üzerinden 31 Aralık 2026'ya kadar alınıyor; çağrı, robot teknolojisindeki kritik bileşenlerde dışa bağımlılığı azaltmayı hedefliyor.",
    kaynakUrl: "https://www.milliyet.com.tr/haber/7706146/",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Bu çağrı büyük ölçekli bir Ar-Ge yatırımı ve en az iki ortaklı bir proje yapısı gerektiriyor, bu yüzden her ölçekte işletme için uygun değil. Robot teknolojisi veya endüstriyel otomasyon alanında proje geliştiren firmalara, son başvuru tarihi yaklaşırken başvuru portalı üzerinden şartları ve bütçe kalemlerini detaylıca incelemelerini öneririm.",
  },
  {
    kurum: "TOBB",
    tarih: "20 Kasım 2026 (Ekim 2026 verileri)",
    eklendiTarihi: "2026-12-15",
    baslik:
      "TOBB: Ekimde kurulan şirket sayısı yıllık yüzde 13,8 azaldı, kapanan şirket sayısı aylık yüzde 17 arttı",
    ozet:
      "TOBB'un 20 Kasım 2026'da açıkladığı verilere göre ekim ayında 9.056 şirket kuruldu; bu, geçen yılın aynı ayına göre yüzde 13,8'lik bir azalışa işaret ediyor. Kapanan şirket sayısı ise eylüle göre yüzde 17 artarak 2.589'a çıktı. Ocak-Ekim döneminde kümülatif olarak kurulan şirket sayısı yüzde 3,2 artarken kapanan şirket sayısı yüzde 1,8 azaldı; en fazla kuruluş ve kapanış toptan ve perakende ticaret sektöründe yaşandı.",
    kaynakUrl:
      "https://www.karar.com/guncel-haberler/tobb-ekimde-kapanan-sirket-sayisi-yuzde-17-artti-2085254",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Kümülatif tabloda kuruluş sayısı artıyor görünse de ekim ayının kendisinde hem kuruluş düşmüş hem kapanış hızlanmış. Yeni kurulan ya da büyüme aşamasındaki şirketlere, kendi sektöründeki bu tür aylık dalgalanmaları tek bir aya bakarak değil birkaç aylık seyri birlikte değerlendirerek yorumlamalarını öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "10 Aralık 2026 (Ekim 2026 verileri)",
    eklendiTarihi: "2026-12-15",
    baslik: "TÜİK: Sanayi üretimi Ekim'de yıllık yüzde 2,6 arttı, aylık yüzde 0,5 geriledi",
    ozet:
      "TÜİK'in 10 Aralık 2026'da açıkladığı Sanayi Üretim Endeksi'ne göre ekim ayında toplam sanayi üretimi bir önceki yılın aynı ayına göre yüzde 2,6 artarken, eylüle göre yüzde 0,5 geriledi. İmalat sanayi yıllık yüzde 2,9, elektrik-gaz-buhar üretimi yüzde 3,2 artış gösterirken, madencilik ve taş ocakçılığı hem yıllık yüzde 2,7 hem aylık yüzde 3,3 ile geriledi.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/12/10/sanayi-uretimi-ekimde-yillik-artti-aylik-geriledi/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Yıllık artışın bir önceki aya göre ivme kaybetmesi, imalat sanayi dışındaki madencilik gibi kalemlerdeki zayıflamadan kaynaklanıyor. İmalat ağırlıklı işletmelere, 2027 üretim ve bütçe planlarını hazırlarken bu ayrışmayı alt sektör bazında değerlendirmelerini öneririm.",
  },
  {
    kurum: "SPK",
    tarih: "7 Aralık 2026",
    eklendiTarihi: "2026-12-16",
    baslik:
      "SPK, pay sahipliği bildirim eşiğini yüzde 5'ten yüzde 3'e indirdi, borsada işlem gören şirketlere İngilizce kamuyu aydınlatma zorunluluğu getirdi",
    ozet:
      "Sermaye Piyasası Kurulu'nun 7 Aralık 2026 tarihli basın duyurusuna göre, borsada işlem gören şirketlerde doğrudan pay sahipliği açıklama eşiği yüzde 5'ten yüzde 3'e indirildi ve bu şirketler kamuyu aydınlatma açıklamalarını artık İngilizce olarak da yapmak zorunda. Aynı duyuruyla fiili dolaşım oranının hesaplanmasına ilişkin kurallar tek bir yöntemde birleştirildi, halka arz edilen payların asgari piyasa değeri Yıldız Pazar için 4 milyar TL'ye, Ana Pazar için 1 milyar TL'ye yükseltildi ve nitelikli yatırımcı olmak için aranan asgari finansal varlık tutarı 10 milyon TL'den 50 milyon TL'ye çıkarıldı.",
    kaynakUrl:
      "https://spk.gov.tr/data/6b1645cf8f95db27a021efba/Bas%C4%B1n%20Duyurusu-07122026.pdf",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Pay sahipliği bildirim eşiğinin düşürülmesi ve İngilizce aydınlatma zorunluluğu, özellikle halka açılmayı planlayan ya da yabancı yatırımcıyla görüşen şirketlerin kurumsal iletişim süreçlerini gözden geçirmesini gerektiriyor. Halka arz veya nitelikli yatırımcı eşiklerine yakın şirketlere, yeni rakamları büyüme planlarına şimdiden yansıtmalarını öneririm.",
  },
  {
    kurum: "KGK",
    tarih: "4 Kasım 2026 (23 Kasım 2026'dan itibaren yürürlükte)",
    eklendiTarihi: "2026-12-16",
    baslik:
      "KGK, bağımsız denetçilik ve sürdürülebilirlik denetçiliği sınavlarını elektronik ortama taşıdı",
    ozet:
      "Kamu Gözetimi Muhasebe ve Denetim Standartları Kurumu'nun 4 Kasım 2026 tarihli duyurusuna göre, bağımsız denetçilik ve sürdürülebilirlik denetçiliği sınavları 23 Kasım 2026'dan itibaren İstanbul, Ankara, İzmir, Gaziantep, Antalya, Samsun ve Erzurum'daki toplam sekiz merkezde elektronik ortamda yapılmaya başlandı; operasyonel süreçleri Sermaye Piyasası Lisanslama Sicil ve Eğitim Kuruluşu (SPL) yürütüyor. İlk aşamada Türkiye Muhasebe Standartları, Türkiye Denetim Standartları ile Kurumsal Yönetim İlkeleri ve Finansal Yönetim konularında e-sınavlara başlanırken, başarı ölçütü değişmedi: her konudan en az 60, konu notları ortalaması en az 70 puan gerekiyor.",
    kaynakUrl:
      "https://www.kgk.gov.tr/Portalv2Uploads/files/Duyurular/v2/e-Sinav/E-s%C4%B1nav_duyuru.pdf",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Sınav sürecinin elektronik ortama taşınması, başvuru ve seans seçiminin artık SPL'nin kendi sistemi üzerinden yapılacağı anlamına geliyor. Bağımsız denetçilik veya sürdürülebilirlik denetçiliği için başvuru hazırlığında olan mali müşavir ve denetim uzmanlarına, yeni sınav takvimini ve merkez seçeneklerini KGK ve SPL'nin resmi sitelerinden teyit etmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "10 Aralık 2026",
    eklendiTarihi: "2026-12-17",
    baslik:
      "Türkiye-Kanada Serbest Ticaret Anlaşması müzakerelerinin ilk turu tamamlandı",
    ozet:
      "Ticaret Bakanlığı'nın 10 Aralık 2026'da yaptığı açıklamaya göre, Türkiye ile Kanada arasındaki kapsamlı Serbest Ticaret Anlaşması müzakerelerinin ilk turu 30 Kasım-4 Aralık 2026 tarihlerinde Ankara'da tamamlandı. Görüşmelerde mal ticaretinde pazara giriş, sağlık ve bitki sağlığı önlemleri (SPS), finansal hizmetler, hukuki ve kurumsal hükümler ile uyuşmazlık çözümü başlıkları ele alındı; iki ülke arasındaki ticaret hacmi 2025'te 2,8 milyar dolara ulaştı ve müzakerelerin tüm başlıklarda 2027'de sürdürülmesi planlanıyor.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/turkiye-kanada-serbest-ticaret-anlasmasi-muzakerelerinin-ilk-turu-basariyla-tamamlandi",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Anlaşma henüz müzakere aşamasında, ama Kanada pazarına açılmayı değerlendiren ihracatçı ve yatırımcı firmaların süreci şimdiden takip etmeye başlamasını öneririm. Pazara giriş ve SPS başlıklarındaki ilerleme, ilerleyen dönemde hangi sektörlerin öncelikli olacağına dair erken bir sinyal olabilir.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "4 Aralık 2026",
    eklendiTarihi: "2026-12-17",
    baslik:
      "Gümrükte sonradan kontrol ve risk analizinde yapay zekâ kullanımına ilk kez mevzuat zemini oluşturuldu",
    ozet:
      "Ticaret Bakanlığı'nın 4 Aralık 2026 tarihli, 33450 sayılı Resmî Gazete'de yayımlanan değişikliğiyle Sonradan Kontrol ve Riskli İşlemlerin Kontrolü Yönetmeliği'nde risk kriterleri yeniden tanımlandı. Yeni düzenleme, gümrük işlemlerinde şüpheli kişi ve işlemlerin tespitinde veri madenciliği, yapay zekâ, makine öğrenmesi ve büyük veri analizi gibi ileri veri analitiği tekniklerinin kullanılmasına ilk kez açık bir mevzuat zemini oluşturuyor; değişiklik yayımlandığı gün yürürlüğe girdi.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakanligi-2008-tarihli-sonradan-kontrol-ve-riskli-islemlerin-kontrolu-yonetmeliginde-yaptigi-degisiklikler-ile-gecmis-gumruk-ve-dis-ticaret-islemlerinin-kontrolunde-bircok-yeniligi-hayata-geciriyor",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Geçmiş gümrük ve dış ticaret işlemlerinin artık veri analitiği destekli yöntemlerle daha geniş kapsamda incelenebileceği anlamına geliyor. Düzenli ithalat veya ihracat yapan işletmelere, geçmiş beyannamelerini ve destekleyici belgelerini bu değişiklik ışığında önceden gözden geçirmelerini öneririm.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "10 Aralık 2026",
    eklendiTarihi: "2026-12-17",
    baslik:
      "Teknoloji Hamlesi Programı'nda Elektronik, Makine ve Yapay Zekâ Teknolojileri Çağrısı açıldı",
    ozet:
      "Sanayi ve Teknoloji Bakanı Mehmet Fatih Kacır'ın 10 Aralık 2026'da duyurduğu Teknoloji Hamlesi Programı kapsamındaki Elektronik, Makine ve Yapay Zekâ Teknolojileri Çağrısı'nda, yapay zekâ, yeni nesil bilgi ve iletişim teknolojileri ile ileri üretim teknolojileri dahil 192 teknoloji alanında ve 781 üründe proje başvurusu alınıyor. Başvurular hamle.gov.tr üzerinden 12 Şubat 2027'ye kadar sürecek; Bakan, önceki çağrılarla bugüne kadar 212 projeye toplam 190,9 milyar TL'lik yatırımın harekete geçirildiğini belirtti.",
    kaynakUrl: "https://www.milliyet.com.tr/7718718",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Çağrının kapsamı yalnızca büyük ölçekli üretim yatırımlarıyla sınırlı değil, yapay zekâ alanında somut bir ürün veya prototipi olan firmaları da ilgilendirebilir. Bu alanda çalışan şirketlere, başvuru koşullarını ve asgari yatırım tutarlarını hamle.gov.tr üzerinden erkenden incelemelerini öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "3 Aralık 2026 (Kasım 2026 verileri)",
    eklendiTarihi: "2026-12-18",
    baslik:
      "TÜİK: Kasım'da yıllık enflasyon yüzde 30,08'e yükseldi, 12 aylık ortalama yüzde 31,13'e çıktı",
    ozet:
      "Türkiye İstatistik Kurumu'nun 3 Aralık 2026'da açıkladığı verilere göre tüketici fiyatları kasımda aylık yüzde 1,11, yıllık bazda ise yüzde 30,08 arttı; yıllık oran ekim ayındaki yüzde 29,77 seviyesinin üzerine çıkarak bir miktar yükseldi. Yıllık artışa en çok gıda ve alkolsüz içecekler (7,62 puan), ulaştırma (5,95 puan) ve konut-elektrik-gaz grubu (4,60 puan) katkı yaparken, kira artış tavanında esas alınan 12 aylık ortalama değişim yüzde 31,13'e ulaştı.",
    kaynakUrl: "https://www.alomaliye.com/2026/12/03/enflasyon-rakamlari-tufe-kasim-2026/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Yıllık enflasyonun tekrar yükselmesi, yıl sonuna yaklaşırken fiyatlama ve tedarik sözleşmelerinde kullanılan varsayımların gözden geçirilmesini gerektiriyor. Aralık ayında kira sözleşmesi yenilenecek işyeri kiracılarına, yüzde 31,13'lük 12 aylık ortalamayı sözleşmedeki tavan oranla karşılaştırmalarını öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "3 Aralık 2026 (Kasım 2026 verileri)",
    eklendiTarihi: "2026-12-18",
    baslik:
      "Kasım 2026 dış ticaret açığı yüzde 30,2 genişledi: ihracat yüzde 9,1, ithalat yüzde 14,7 arttı",
    ozet:
      "Ticaret Bakanlığı'nın 3 Aralık 2026'da açıkladığı geçici verilere göre kasım ayında ihracat bir önceki yılın aynı ayına göre yüzde 9,1 artışla 24,56 milyar dolara, ithalat ise yüzde 14,7 artışla 34,99 milyar dolara ulaştı. İthalattaki artışın ihracatın üzerinde seyretmesiyle dış ticaret açığı yüzde 30,2 büyüyerek yaklaşık 10,4 milyar dolara çıktı; Ocak-Kasım döneminde kümülatif ihracat yüzde 5,9 artışla 261,4 milyar dolara, ithalat yüzde 6 artışla 349,5 milyar dolara ulaştı.",
    kaynakUrl: "https://ticaret.gov.tr/haberler/2026-yili-kasim-ayi-dis-ticaret-verileri",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: İhracattaki artışa rağmen ithalatın çok daha hızlı büyüyüp açığı genişletmesi, ithalat yoğun çalışan ihracatçı KOBİ'lerin döviz pozisyonunu ve girdi maliyetlerini yıl sonu bütçesinde ayrıca değerlendirmesi gerektiğini gösteriyor.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "12 Kasım 2026",
    eklendiTarihi: "2026-12-18",
    baslik:
      "Reklam Kurulu 375. toplantısında indirim ve taksit tanıtımlarına 35,9 milyon TL idari para cezası uyguladı",
    ozet:
      "Ticaret Bakanlığı Reklam Kurulu'nun 12 Kasım 2026 tarihli 375. toplantısında görüşülen 141 dosyadan 119'unda mevzuata aykırılık tespit edilerek durdurma cezası verildi, toplam idari para cezası yaklaşık 35,9 milyon TL olarak belirlendi. Toplantıda öne çıkan konular arasında kanıtlanamayan sürekli indirim vaatleri, tarifelerde eksik belirtilen taahhüt süreleri, taksit kısıtlı ürünlerde eksik bilgilendirme ve bir pazar yerinde yurt dışı kaynaklı yorum/puanlara ilişkin bilgilendirme eksikliği yer aldı.",
    kaynakUrl:
      "https://uzmanpara.milliyet.com.tr/uzmanpara/reklam-kurulu-aldatici-reklamlar-icin-35-9-milyon-lira-ceza-kesti-7702325",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Kurulun özellikle indirim ve taksit tanıtımlarındaki eksik bilgilendirmeye odaklanması, kampanya metinlerini hazırlayan pazarlama ekiplerinin referans fiyat ve taahhüt süresi gibi ayrıntıları net yazmasının artık rutin bir denetim konusu haline geldiğini gösteriyor. E-ticaret ve kampanya içeriği üreten işletmelere, yayına almadan önce bu tür iddiaları belgeleyebildiklerinden emin olmalarını öneririm.",
  },
  {
    kurum: "TÜBİTAK",
    tarih: "11 Aralık 2026",
    eklendiTarihi: "2026-12-19",
    baslik:
      "Yerli büyük dil modeli BİLGE, bilge.gov.tr üzerinden fiilen kullanıma açıldı",
    ozet:
      "TÜBİTAK BİLGEM'in geliştirdiği Türkçe büyük dil modeli ailesi BİLGE, Sanayi ve Teknoloji Bakanı Mehmet Fatih Kacır'ın duyurusuyla 11 Aralık 2026 Cuma günü saat 12.00'de bilge.gov.tr üzerinden erişime açıldı; bu, modelin önceki aylarda duyurulan 'yakında açılacak' aşamasından fiilen yayına geçtiği an oldu. Model ailesindeki beş modelden üçü ücretsiz indirilebiliyor ve kullanıcının kendi bilgisayarında veya sunucusunda çalışabiliyor; TÜBİTAK, kullanıcıların girdiği komut ve belgelerin kendi sunucularına aktarılmadığını belirtiyor.",
    kaynakUrl:
      "https://www.sabah.com.tr/yasam/dijitalde-yerli-imza-bilge-yayinda-7720392",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Modelin yerelde (kendi sunucunuzda) çalışabilmesi, özellikle müşteri verisini dışarı çıkarmak istemeyen işletmeler için dikkate değer bir seçenek olabilir. Türkçe metin işleme veya özetleme ihtiyacı olan şirketlere, önce düşük riskli bir iç süreçte küçük bir pilot denemesini öneririm; kurumsal kullanım için destek ve lisans koşullarının netleşmesini beklemekte fayda var.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "16 Aralık 2026",
    eklendiTarihi: "2026-12-19",
    baslik:
      "2027 yılında uygulanacak elektronik ticaret idari para cezaları Resmî Gazete'de yayımlandı",
    ozet:
      "Ticaret Bakanlığı'nın 16 Aralık 2026 tarihli, 33462 sayılı Resmî Gazete'de yayımladığı tebliğle, 6563 sayılı Elektronik Ticaretin Düzenlenmesi Hakkında Kanun'un 12. maddesi kapsamındaki idari para cezaları 2027 yılı için yeniden belirlendi. Yeni tutarlar, Vergi Usul Kanunu'nun 2026 yılı için ilan edilen yüzde 27,83'lük yeniden değerleme oranıyla artırıldı ve 1 Ocak-31 Aralık 2027 döneminde uygulanacak; düzenleme 1 Ocak 2027'de yürürlüğe giriyor.",
    kaynakUrl:
      "https://www.resmigazete.gov.tr/eskiler/2026/12/20261216-7.htm",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Her yıl otomatik olarak artan bu ceza kalemleri genelde ocak ayına kadar gündeme gelmiyor, ama e-ticaret sitesi veya pazar yeri üzerinden satış yapan işletmelerin bildirim, etiketleme ve tüketici bilgilendirme yükümlülüklerini yıl başlamadan bir kez gözden geçirmesini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "16 Aralık 2026",
    eklendiTarihi: "2026-12-20",
    baslik:
      "Dünya Bankası, henüz ihracat yapmayan potansiyel ihracatçılar için 2 milyar avroya kadar finansman projesini onayladı",
    ozet:
      "Ticaret Bakanı Ömer Bolat'ın 16 Aralık 2026'da yaptığı açıklamaya göre, Dünya Bankası İcra Kurulu, Ticaret Bakanlığı, Hazine ve Maliye Bakanlığı ve VakıfBank iş birliğiyle yürütülen İmalat ve İstihdam İçin Özel Sermaye Projesi'ni onayladı. Proje kapsamında VakıfBank aracılığıyla, henüz ihracat yapmayan ama ihracat potansiyeli yüksek görülen imalat sanayi firmalarına 10 yıl ve üzeri vadeli, Türk lirası cinsinden toplam 2 milyar avroya kadar finansman sağlanacak; Hazine karşı garanti verirken Dünya Bankası 1 milyar avroya kadar kısmi garanti sunuyor. Firmaların uygunluğu Ticaret Bakanlığı'nın mikro veri ve saha çalışmalarına dayanan bir metodolojiyle belirlenecek ve finansman alan firmalar İhracat Akademisi, hedef pazar tespiti ve ticaret müşavirlikleri gibi destek hizmetlerine de yönlendirilecek.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakani-omer-bolatin-potansiyel-ihracatcilarimiz-icin-2-milyar-avroluk-finansman-imkani-olusturulmasina-iliskin-degerlendirmesi-16-12-2026-ankara",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Duyuruda doğrudan bir başvuru kanalı belirtilmiyor, VakıfBank'ın uygun gördüğü firmalara kendisinin ulaşması öngörülüyor. İhracata henüz başlamamış ama kapasitesi ve büyüme potansiyeli olan imalatçı firmalara, bu projeyi takip etmelerini ve VakıfBank ile ilişkilerini bu kapsamda güçlendirmelerini öneririm.",
  },
  {
    kurum: "İhracatı Geliştirme A.Ş.",
    tarih: "6 Kasım 2026",
    eklendiTarihi: "2026-12-20",
    baslik:
      "İhracatı Geliştirme A.Ş. teminat sıkıntısı yaşayan ihracatçılar için Sürdürülebilirlik Destek Paketi'ni devreye aldı",
    ozet:
      "İhracatı Geliştirme A.Ş. (İGE) Genel Müdürü Mehmet Ali Topaç'ın 6 Kasım 2026'da duyurduğu Sürdürülebilirlik Destek Paketi, yeşil dönüşüm ve sürdürülebilirlik amaçlı kredi kullanmak isteyen ama teminatı yetersiz kalan ihracatçılara İGE'nin öz kaynağından kefalet sağlıyor. Paket kapsamında KOBİ ve KOBİ dışı ihracatçılar, GREENTİM raporu, C ve üzeri Greendeks sertifika notu, TSRS kapsamında raporu bulunması veya Ticaret Bakanlığı'ndan 'responsible' statüsü almış olmak gibi kriterlerden en az birini karşılamaları halinde 50 milyon TL'ye kadar, 24 aya kadar vadeli kredi için kefalet başvurusunda bulunabiliyor; toplam kefalet hedefi 5 milyar TL olarak belirlendi ve başvurular bankalar aracılığıyla 31 Aralık 2027'ye kadar alınıyor.",
    kaynakUrl:
      "https://www.foreks.com/haber/detay/6aed8c564b1852391445d4a6/AA/tr/ige-surdurulebilirlik-destek-paketini-hayata-gecirdi-06-11-26/",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Bu paketin asıl ayırt edici yanı, teminat yetersizliğini aşmak için İGE'nin kendi öz kaynağını kefalet olarak kullanması. Sürdürülebilirlik raporlaması veya sertifikasyonu olan ama banka teminatı sınırlı kalan ihracatçı KOBİ'lere, hangi kritere uygun olduklarını netleştirip bankalarıyla bu paket üzerinden görüşmelerini öneririm.",
  },
  {
    kurum: "Çalışma ve Sosyal Güvenlik Bakanlığı",
    tarih: "10 Aralık 2026",
    eklendiTarihi: "2026-12-21",
    baslik:
      "Kadın, genç ve mesleki yeterlilik belgesi sahiplerine yönelik istihdam teşviki 2028 sonuna kadar uzatıldı",
    ozet:
      "10 Aralık 2026 tarihli Resmî Gazete'de yayımlanan 7599 sayılı Kanun'la, 4447 sayılı İşsizlik Sigortası Kanunu'nun geçici 10. maddesinde düzenlenen ve kadın, genç ile mesleki yeterlilik belgesi sahibi çalışanların işe alımında işveren hissesine ait sigorta primini Fon'dan karşılayan teşvikin süresi 31 Aralık 2025'ten 31 Aralık 2028'e uzatıldı; Cumhurbaşkanına süreyi uzatma yetkisi de 2029 sonuna kadar genişletildi. Çalışma ve Sosyal Güvenlik Bakanı Vedat Işıkhan, teşvik kapsamına 2027-2029 döneminde toplam yaklaşık 220,5 milyar TL kaynak ayrıldığını açıkladı.",
    kaynakUrl:
      "https://www.resmigazete.gov.tr/eskiler/2026/12/20261210.htm",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Bu teşvik süresi daha önce de dönem dönem uzatıldığı için bazı işverenler krediyi/teşviki 'nasıl olsa biter' diye planlamıyor; oysa 2028 sonuna kadar netleşen bu süre, özellikle kadın ve genç istihdamını artırmayı düşünen KOBİ'lerin işe alım bütçesini daha uzun vadeli kurmasına imkan tanıyor.",
  },
  {
    kurum: "Gelir İdaresi Başkanlığı",
    tarih: "24 Kasım 2026",
    eklendiTarihi: "2026-12-21",
    baslik:
      "VUK Genel Tebliği (Sıra No: 598) ile e-Arşiv Fatura, e-Bilet ve e-Serbest Meslek Makbuzu uygulamalarında değişiklik yapıldı",
    ozet:
      "24 Kasım 2026 tarihli, 33440 sayılı Resmî Gazete'de yayımlanan 598 Sıra No'lu Vergi Usul Kanunu Genel Tebliği, 509 Sıra No'lu tebliğde e-Belge uygulamalarına ilişkin çeşitli değişiklikler getirdi: 'Bilgi Fişi' tanımı tamamen kaldırıldı, e-Arşiv uygulamasına dahil olmayan mükelleflerin belirli mobil ödeme sistemleri veya izinli yeni nesil ÖKC'ler üzerinden fatura düzenlemesine ilişkin usul netleştirildi ve yeni nesil ÖKC'sini işyerinde bulunduran hekim, diş hekimi ile veteriner hekimler ayrıca POS cihazı bulundurma zorunluluğundan muaf tutuldu. Değişiklikler 1 Ocak 2027'de yürürlüğe girecek.",
    kaynakUrl:
      "https://www.resmigazete.gov.tr/eskiler/2026/11/20261124-2.htm",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: 'Bilgi Fişi' tanımının tebliğden tamamen çıkarılması, e-Arşiv dışında kalıp güncel yeni nesil ÖKC kullanan küçük işletmelerin belge düzenleme usulünü sadeleştiriyor. 1 Ocak'a kadar süre var, ama POS muafiyeti gibi ayrıntıların muhasebe ekibiyle şimdiden gözden geçirilmesini öneririm.",
  },
  {
    kurum: "SPK",
    tarih: "7 Aralık 2026",
    eklendiTarihi: "2026-12-21",
    baslik:
      "SPK nitelikli yatırımcı eşiğini 50 milyon TL'ye çıkardı, halka arzda asgari piyasa değeri şartı getirdi",
    ozet:
      "SPK'nın 7 Aralık 2026 tarihli 'Sermaye Piyasalarında Hayata Geçirilen Düzenlemeler' başlıklı basın duyurusuna göre nitelikli yatırımcı sayılmak için aranan asgari finansal varlık tutarı 10 milyon TL'den 50 milyon TL'ye yükseltildi; borsada işlem gören şirketlerde doğrudan pay sahipliğinin kamuya açıklanması gereken eşik de yüzde 5'ten yüzde 3'e düşürüldü. Aynı duyuruyla halka arz edilecek payların BIST Yıldız Pazar'da en az 4 milyar TL, BIST Ana Pazar'da en az 1 milyar TL piyasa değerine sahip olması şartı getirildi ve Borsa İstanbul Pay Piyasası'ndaki açığa satış yasağı kaldırıldı.",
    kaynakUrl:
      "https://spk.gov.tr/duyurular/basin-duyurulari/2026/sermaye-piyasalarinda-hayata-gecirilen-duzenlemeler-ve-gelecek-donem-calismalarina-iliskin-basin-duyurusu",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Nitelikli yatırımcı eşiğinin beş katına çıkması, halka açılmadan önce özel sermaye veya melek yatırımcı turu planlayan şirketler için potansiyel yatırımcı havuzunu daraltabilir. Halka arz veya büyük tutarlı pay satışı planlayan şirketlere, yeni piyasa değeri eşiklerini ve yatırımcı profillerini bu düzenlemeye göre yeniden değerlendirmelerini öneririm.",
  },
  {
    kurum: "KGK",
    tarih: "4 Kasım 2026 (1 Ocak 2027'de yürürlüğe girecek)",
    eklendiTarihi: "2026-12-22",
    baslik:
      "KGK, TFRS 18'e uyumlu yeni 'Finansal Tablo Örnekleri ve Kullanım Rehberi'ni yayımladı",
    ozet:
      "Kamu Gözetimi, Muhasebe ve Denetim Standartları Kurulu'nun 30 Ekim 2026 tarihli kararı 4 Kasım 2026'da 33420 sayılı Resmî Gazete'de yayımlandı ve 2019'dan beri uygulanan rehberin yerini TFRS 18'in getirdiği yeni sunum yapısına uygun bir rehber aldı. Yeni rehber 1 Ocak 2027 ve sonrasında başlayan hesap dönemlerinde uygulanacak; TFRS 18'i erken uygulamayı tercih eden işletmeler rehberi de erken uygulayabilecek. Kamuyu Aydınlatma Platformu'na finansal tablo bildiren bağımsız denetime tabi işletmeler ana/alt kalem ve ara toplamları bu rehbere ve TFRS Taksonomisi'ne uygun oluşturmak zorunda; denetime tabi olmayan TFRS uygulayıcıları için kullanım isteğe bağlı.",
    kaynakUrl:
      "https://www.resmigazete.gov.tr/eskiler/2026/11/20261104-2.pdf",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: TFRS 18 esas olarak kâr/zarar tablosunun sunumunu ve 'esas faaliyet kârı' gibi yeni ara toplamları zorunlu kılıyor, bu da yıllardır aynı formatta rapor hazırlayan şirketler için 2027 bütçe dönemine girerken raporlama şablonlarının gözden geçirilmesini gerektiriyor. Bağımsız denetime tabi şirketlere, finans ekipleriyle bu yeni formatı 2026 yıl sonu kapanışından önce bir kez test etmelerini öneririm.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "10 Aralık 2026",
    eklendiTarihi: "2026-12-22",
    baslik:
      "Teknoloji Hamlesi Programı kapsamında Elektronik, Makine ve Yapay Zekâ Teknolojileri Çağrısı açıldı",
    ozet:
      "Sanayi ve Teknoloji Bakanı Mehmet Fatih Kacır'ın 10 Aralık 2026'da duyurduğu çağrı, Millî Teknoloji Hamlesi vizyonu kapsamındaki Teknoloji Hamlesi Programı'nın yeni dönemini oluşturuyor; elektronik ve makine kategorileri ile yeni nesil bilgi ve iletişim teknolojilerinde toplam 192 teknoloji alanını ve yüksek/orta-yüksek teknolojili sektörlerden seçilmiş 781 ürünü kapsıyor. Başvurular hamle.gov.tr üzerinden 12 Şubat 2027'ye kadar alınıyor; Bakan Kacır, programın önceki çağrılarının bugüne kadar 212 projeyi desteklediğini, 24,6 milyar TL Ar-Ge harcaması ve 190,9 milyar TL yatırım hareketi yarattığını belirtti.",
    kaynakUrl: "https://www.milliyet.com.tr/7718718",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Çağrı kapsamındaki 192 teknoloji alanı ve 781 ürünlük liste oldukça geniş; başvuru öncesi firmanın kendi ürün veya teknoloji alanının bu listede yer alıp almadığını hamle.gov.tr üzerinden netleştirmesini öneririm. Son başvuruya kadar süre var, destek oranı ve bütçe üst limitleri gibi ayrıntıları başvuru rehberinde mali müşavirle birlikte şimdiden modellemek, projeyi daha güçlü hazırlamaya yardımcı olur.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "17 Aralık 2026",
    eklendiTarihi: "2026-12-22",
    baslik:
      "Ticaret Bakanlığı: Reklam Kurulu 2026'da indirimli satış reklamlarına ilişkin 159 dosyaya 47 milyon TL'yi aşan ceza uyguladı",
    ozet:
      "Ticaret Bakanlığı'nın 17 Aralık 2026'da açıkladığı verilere göre Reklam Kurulu, 2026 yılı boyunca indirimli satış reklamlarına ilişkin 167 dosyayı görüştü; bunlardan 159'unda mevzuata aykırılık tespit edilerek durdurma cezasının yanında toplam 47 milyon TL'yi aşan idari para cezası uygulandı. Bakanlık, 1 Ağustos 2026'da yürürlüğe giren yönetmelik değişikliğiyle koşullu satış ve sadakat programı reklamlarının da indirimli satış denetimi kapsamına alındığını hatırlattı ve Kasım ayı kampanyalarına ilişkin incelemelerin sürdüğünü belirtti.",
    kaynakUrl:
      "https://www.dha.com.tr/gundem/aldatici-indirim-reklamlarina-47-milyon-lira-ceza-3002141",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Koşullu satış ve sadakat programı reklamlarının da artık bu kapsamda değerlendirilmesi, kampanya metinlerini hazırlayan pazarlama ekiplerinin sadece 'indirim' ibaresine değil, şart ve istisnaların nasıl sunulduğuna da dikkat etmesi gerektiğini gösteriyor. Yıl sonu ve yeni yıl kampanyası hazırlayan işletmelere, referans fiyat ve koşul metinlerini yayına almadan önce bir kez daha gözden geçirmelerini öneririm.",
  },
  {
    kurum: "TÜBİTAK",
    tarih: "9 Kasım 2026 (başvurular 11 Ocak 2027'ye kadar açık)",
    eklendiTarihi: "2026-12-23",
    baslik:
      "TÜBİTAK 1832 Sanayide Yeşil Dönüşüm Çağrısı'nın üçüncü dönemi 11 Ocak 2027'ye kadar başvuruya açık",
    ozet:
      "TÜBİTAK'ın 9 Kasım 2026'da başvuruya açtığı 1832 Sanayide Yeşil Dönüşüm Çağrısı'nın 2026 yılı üçüncü döneminde, iklim değişikliği, temiz ve döngüsel ekonomi, temiz enerji, sürdürülebilir tarım ve akıllı ulaşım başlıklarından birine giren ve teknoloji olgunluk seviyesi (TRL) 3-9 aralığında kalıp TRL 7 ve üzerinde tamamlanması öngörülen Ar-Ge projelerine faizsiz, geri ödemeli destek sağlanıyor. Destek oranı büyük ölçekli kuruluşlarda yüzde 70'e, KOBİ'lerde yüzde 80'e, deprem bölgesindeki KOBİ'lerde yüzde 90'a kadar çıkabiliyor; başvurular PRODİS sistemi üzerinden 11 Ocak 2027 saat 23.59'a kadar elektronik olarak alınıyor.",
    kaynakUrl:
      "https://tubitak.gov.tr/sites/default/files/2026-12/1832_2026_3_Cagri_Duyurusu_v2.pdf",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Destek oranının yüksekliği kadar önemli olan nokta, projenin TRL 7 ve üzerinde bir çıktıyla tamamlanması taahhüdü; enerji, su veya atık verimliliği odaklı bir Ar-Ge çalışması olan imalatçı KOBİ'lere başvuru öncesi proje kapsamını bu hedefe göre netleştirmelerini öneririm.",
  },
  {
    kurum: "KGK",
    tarih: "18 Aralık 2026",
    eklendiTarihi: "2026-12-23",
    baslik:
      "KGK bağımsız denetçilik e-sınavına Sermaye Piyasası Mevzuatı ve Sürdürülebilirlik modüllerini ekledi",
    ozet:
      "Kamu Gözetimi, Muhasebe ve Denetim Standartları Kurumu'nun 18 Aralık 2026 tarihli ve 2026-52 sayılı duyurusuna göre, bağımsız denetçilik elektronik sınavına Sermaye Piyasası Mevzuatı ve Sürdürülebilirlik olmak üzere iki yeni modül eklendi. Başvurular aynı gün açıldı ve yeni modüllerin sınavları 21 Aralık 2026'da başladı; adaylar SPL Başvuru Sistemi üzerinden modülü seçip uygun sınav merkezi ve seansını belirleyerek başvuruda bulunabiliyor.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/12/18/kgk-bagimsiz-denetcilik-e-sinavi-yeni-moduller-ve-basvuru/",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Sürdürülebilirlik modülünün eklenmesi, önümüzdeki dönemde TSRS kapsamında rapor hazırlaması gereken şirketler için yetkili sürdürülebilirlik denetçisi bulma seçeneğinin genişleyeceğine işaret ediyor. TSRS eşiğine yaklaşan şirketlere, denetim firmalarıyla bu yeni yetkinliği şimdiden konuşmalarını öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "30 Kasım - 4 Aralık 2026 (10 Aralık 2026'da duyuruldu)",
    eklendiTarihi: "2026-12-23",
    baslik:
      "Türkiye-Kanada Serbest Ticaret Anlaşması müzakerelerinin ilk turu tamamlandı",
    ozet:
      "Ticaret Bakanlığı'nın 10 Aralık 2026'da duyurduğuna göre, Türkiye ile Kanada arasında kapsamlı bir serbest ticaret anlaşması için 30 Kasım - 4 Aralık 2026 tarihlerinde Ankara'da yapılan ilk müzakere turu tamamlandı. Görüşmelerde mal ticareti ve pazara giriş, bitki ve hayvan sağlığı (SPS) önlemleri, finansal hizmetler, iş insanlarının geçici giriş-çıkışı ile çevre ve sürdürülebilir kalkınma başlıkları ele alındı; 2025'te yaklaşık 2,8 milyar dolara ulaşan ikili ticaret hacmini büyütmek hedefleniyor ve müzakerelere 2027'de devam edilecek.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/turkiye-kanada-serbest-ticaret-anlasmasi-muzakerelerinin-ilk-turu-basariyla-tamamlandi",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Anlaşma henüz müzakere aşamasında ve yürürlüğe girmesi muhtemelen yıllar alacak bir süreç, ama Kanada pazarına ihracat veya yatırım planlayan şirketlere finansal hizmetler ve iş insanı hareketliliği gibi başlıkları şimdiden takip etmelerini öneririm; bu başlıklar genellikle bir serbest ticaret anlaşmasının şirketlere en somut etkisinin olduğu alanlar.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "21 Aralık 2026 (22 Aralık 2026'da duyuruldu)",
    eklendiTarihi: "2026-12-24",
    baslik:
      "Türkiye-Birleşik Krallık STA'sında elektrikli araç ve batarya menşe kuralları esnetildi",
    ozet:
      "Ticaret Bakanlığı'nın 22 Aralık 2026 tarihli basın açıklamasına göre, Türkiye-Birleşik Krallık Serbest Ticaret Anlaşması kapsamındaki Menşe Kuralları Protokolü'nü değiştiren 1/2026 sayılı Ortak Komite Kararı 21 Aralık 2026'da Ankara'da imzalandı. Karar, elektrikli araç ve batarya hücre/modül/paketlerinde muhasebesel ayrım yöntemiyle menşe tespitine tanınan esnekliği 31 Aralık 2029'a kadar uzatıyor; 2026-2028 döneminde geçici kurallara göre düzenlenen tedarikçi beyanları 31 Aralık 2028'e kadar geçerliliğini koruyor ve aynı eşyanın 12 aylık sevkiyatları için tek bir toplu menşe beyanı hazırlanabiliyor. Kararın iç hukuka aktarılması için yönetmelik çalışması sürüyor.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/turkiye-birlesik-krallik-serbest-ticaret-anlasmasinin-1-2026-sayili-ortak-komite-kararina-iliskin-basin-aciklamasi",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Esnekliğin 2029'a kadar uzaması, İngiltere'ye elektrikli araç parçası veya batarya bileşeni ihraç eden ya da bu pazara girmeyi planlayan üreticiler için menşe ispatı sürecini kısa vadede rahatlatıyor. İç hukuka aktarım yönetmeliği henüz yayımlanmadığı için, bu kapsamda sevkiyat yapan firmalara gümrük müşavirleriyle birlikte güncel tedarikçi beyanı belgelerini şimdiden gözden geçirmelerini öneririm.",
  },
  {
    kurum: "TBMM",
    tarih: "20 Aralık 2026 (gece yarısını aşan oturumda kabul edildi)",
    eklendiTarihi: "2026-12-24",
    baslik:
      "2027 Yılı Merkezi Yönetim Bütçe Kanunu TBMM Genel Kurulu'nda kabul edildi",
    ozet:
      "TBMM Genel Kurulu, 20 Aralık 2026 Pazar günü başlayıp gece yarısını aşan oturumun ardından 2027 Yılı Merkezi Yönetim Bütçe Kanunu Teklifi'ni 327 kabul, 224 ret oyuyla kabul etti. Kabul edilen bütçede giderler yaklaşık 27,3 trilyon TL, gelirler yaklaşık 23,4 trilyon TL olarak öngörülüyor; buna göre bütçe açığının yaklaşık 3,9 trilyon TL'ye ulaşması bekleniyor. Aynı oturumda 2025 Yılı Merkezi Yönetim Kesin Hesap Kanunu Teklifi de 329 kabul, 222 ret oyuyla kabul edildi.",
    kaynakUrl:
      "https://www.ntv.com.tr/turkiye/2027-yili-butcesi-tbmm-genel-kurulunda-kabul-edildi-1756480",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Kabul edilen bütçedeki açık büyüklüğü, kamunun 2027'de de yüksek bir borçlanma ihtiyacı içinde olacağına işaret ediyor; bu da kredi faizlerinin yıl içinde hızla gerileyeceği varsayımıyla kurulan yatırım planları için bir risk taşıyor. İşletmelere 2027 bütçe ve finansman planlarını tek bir faiz senaryosuna değil, birkaç farklı senaryoya göre hazırlamalarını öneririm.",
  },
  {
    kurum: "Çalışma ve Sosyal Güvenlik Bakanlığı",
    tarih: "22 Aralık 2026",
    eklendiTarihi: "2026-12-25",
    baslik: "2027 yılı asgari ücreti net 36.521,10 TL olarak açıklandı",
    ozet:
      "Çalışma ve Sosyal Güvenlik Bakanı Vedat Işıkhan, Asgari Ücret Tespit Komisyonu'nun üçüncü toplantısının ardından 22 Aralık 2026'da yeni asgari ücreti duyurdu: 1 Ocak 2027'den itibaren geçerli olacak net tutar 36.521,10 TL'ye yükseldi, bu da 2026'daki 28.075,50 TL'lik net ücrete göre yaklaşık yüzde 30'luk bir artışa denk geliyor. Bakanlık, 2027'de işverenlere uygulanacak aylık asgari ücret desteğinin de 2.270 TL olarak belirlendiğini açıkladı.",
    kaynakUrl: "https://csgb.gov.tr/cgm/haberler/22122026/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Yüzde 30'a yakın bir artış, personel maliyeti asgari ücrete yakın seyreden işletmelerde sadece bordroyu değil fiyatlandırma ve nakit akışı planlarını da etkiliyor. İşverenlere, asgari ücret desteğindeki 2.270 TL'lik tutarı da hesaba katarak 2027 personel bütçesini Ocak ayı bordrosundan önce netleştirmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "10 Aralık 2026",
    eklendiTarihi: "2026-12-25",
    baslik:
      "Türk Ticaret Kanunu kapsamında 2027 yılında uygulanacak idari para cezaları yüzde 27,83 artırıldı",
    ozet:
      "Ticaret Bakanlığı'nın 10 Aralık 2026 tarihli, 33456 sayılı Resmî Gazete'de yayımlanan tebliğiyle, 6102 sayılı Türk Ticaret Kanunu'nun 33, 38, 51 ve 562. maddelerindeki idari para cezaları 2026 yeniden değerleme oranı olan yüzde 27,83 oranında artırıldı. Yeni tutarlar 1 Ocak 2027'den 31 Aralık 2027'ye kadar uygulanacak; örneğin tescile davet yükümlülüğüne uyulmaması 28.370 TL, ticaret unvanı ihlali 56.811 TL, defter ve finansal tablo yükümlülüklerine aykırılık 113.764 TL, hamiline yazılı pay senetlerinin Merkezi Kayıt Kuruluşu'na bildirilmemesi ise 222.169 TL idari para cezasına bağlandı.",
    kaynakUrl: "https://www.resmigazete.gov.tr/eskiler/2026/12/20261210.htm",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Bu cezaların çoğu, şirketlerin çoğu zaman rutin saydığı tescil, bildirim ve defter yükümlülüklerinden doğuyor. Hamiline pay senedi bulunan şirketlere özellikle MKK bildirimini, limited ve anonim şirketlere de ticaret sicili ve defter süreçlerini 2027'ye girmeden bir kez gözden geçirmelerini öneririm.",
  },
  {
    kurum: "TCMB",
    tarih: "21 Aralık 2026",
    eklendiTarihi: "2026-12-26",
    baslik: "TCMB: Reel Kesim Güven Endeksi Aralık'ta yeniden 100'ün altına indi",
    ozet:
      "TCMB'nin 21 Aralık 2026'da açıkladığı İktisadi Yönelim Anketi'ne göre mevsimsellikten arındırılmış Reel Kesim Güven Endeksi kasımdaki 101,3 seviyesinden 3,8 puan gerileyerek 97,5'e indi ve yeniden 100 eşiğinin altına düştü. Aynı dönemde imalat sanayinde kapasite kullanım oranı kasımdaki yüzde 74,1'den aralıkta yüzde 73,3'e geriledi; anket, 1-14 Aralık 2026 tarihleri arasında 1.960 imalat işyerinin yanıtlarına dayanıyor.",
    kaynakUrl:
      "https://www.bloomberght.com/reel-sektor-guveni-salgindan-bu-yana-en-dusuk-seviyede-3798355",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Endeksin yeniden 100'ün altına inmesi ve kapasite kullanımındaki gerileme, imalat tarafının 2027 yatırım ve istihdam kararlarını temkinli kurguladığına işaret ediyor. Üretim planlaması yapan işletmelere, 2027 bütçelerini tek bir iyimser senaryoya değil, kapasite kullanımındaki bu zayıf seyri de hesaba katan bir aralığa göre hazırlamalarını öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "21 Aralık 2026",
    eklendiTarihi: "2026-12-26",
    baslik: "Serbest bölgelerin ihracatı 11 ayda 12,08 milyar dolara ulaştı",
    ozet:
      "Ticaret Bakanlığı'nın 21 Aralık 2026'da açıkladığı verilere göre, bakanlığa bağlı 19 serbest bölgenin ocak-kasım 2026 dönemindeki toplam ihracatı bir önceki yılın aynı dönemine göre yüzde 6,9 artışla 12,08 milyar dolara çıktı; kasım ayı ihracatı ise yüzde 22 artışla 1,12 milyar dolar oldu. Aynı dönemde serbest bölgelerden yapılan ihracatın ithalatı karşılama oranı yüzde 159,1'e, ihracatın toplam satışlar içindeki payı ise yüzde 75,5'ten yüzde 76,3'e yükseldi.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakanligina-bagli-19-serbest-bolgeden-ihracatimiz-2026-yilinin-ilk-on-bir-ayinda-yillik-bazda-6-9-artisla-12-08-milyar-dolara-yukseldi",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Serbest bölgelerin ihracat karşılama oranının yüzde 159'un üzerinde kalması, bu bölgelerin sadece üretim değil, ithal girdiyi işleyip yeniden ihraç eden bir model için de hâlâ avantajlı olduğunu gösteriyor. Üretim veya ticaret faaliyetini serbest bölgeye taşımayı düşünen ihracatçı firmalara, bölge bazındaki vergi ve gümrük avantajlarını güncel rakamlarla birlikte yeniden değerlendirmelerini öneririm.",
  },
  {
    kurum: "SPK",
    tarih: "3 Aralık 2026 (4 Aralık 2026'da yürürlüğe girdi)",
    eklendiTarihi: "2026-12-26",
    baslik:
      "SPK, Metro Menkul Değerler'in faaliyetlerini şirketin kendi talebiyle 2 yıl süreyle durdurdu",
    ozet:
      "Sermaye Piyasası Kurulu'nun 3 Aralık 2026 tarihli haftalık bülteninde, Metro Menkul Değerler A.Ş.'nin kendi başvurusu üzerine faaliyetlerinin 4 Aralık 2026 saat 00.01'den itibaren 2 yıl süreyle geçici olarak durdurulmasına karar verildiği duyuruldu. Aynı bültende Kurul, pay piyasasındaki işlemleri nedeniyle 3 kişi ve 1 şirkete 6 ay süreyle işlem yasağı getirdi.",
    kaynakUrl:
      "https://www.karar.com/ekonomi-haberleri/spk-metro-menkul-degerlerin-faaliyetlerini-2-yil-sureyle-durdurma-2087921",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Faaliyet durdurmanın kendi talebiyle alınmış olması, bu kararı re'sen alınan denetim kararlarından ayırıyor; ama bir aracı kurumla çalışan yatırımcı veya şirketlere, hesap ve portföy durumlarını SPK'nın güncel bültenleri üzerinden düzenli aralıklarla takip etmelerini öneririm.",
  },
  {
    kurum: "TÜİK",
    tarih: "21 Aralık 2026 (Aralık 2026 verileri)",
    eklendiTarihi: "2026-12-27",
    baslik:
      "TÜİK: Tüketici Güven Endeksi Aralık'ta yüzde 1,4 gerileyerek 85,6'ya indi",
    ozet:
      "Türkiye İstatistik Kurumu ile TCMB'nin birlikte yürüttüğü Tüketici Eğilim Anketi'ne göre, mevsimsellikten arındırılmış Tüketici Güven Endeksi kasımdaki 86,8 seviyesinden aralıkta yüzde 1,4 azalarak 85,6'ya geriledi. Endeksi oluşturan göstergelerin tamamında düşüş görüldü: hanenin mevcut maddi durumu yüzde 2,1 azalışla 66,9'a, gelecek 12 aya ilişkin genel ekonomik durum beklentisi ise 84,1'den 82,4'e indi. Endeksin 100 referans değerinin oldukça altında kalması, tüketicilerin yıl sonunda hâlâ temkinli olduğuna işaret ediyor.",
    kaynakUrl:
      "https://www.bloomberght.com/tuketici-guveni-aralikta-geriledi-3798350",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Tüketici güveninin yeniden gerilemesi, iç talebe dayalı satış yapan perakende ve hizmet işletmelerinin yılbaşı ve ocak ayı kampanyalarını hazırlarken temkinli bir talep senaryosunu da hesaba katmasını gerektiriyor. Fiyatlama ve stok planlarını tek bir iyimser senaryoya göre kurmamalarını öneririm.",
  },
  {
    kurum: "TOBB",
    tarih: "18 Aralık 2026 (Kasım 2026 verileri)",
    eklendiTarihi: "2026-12-27",
    baslik:
      "TOBB: Kasım'da kurulan şirket sayısı yıllık yüzde 6,5 azaldı, kapanan şirket sayısı yüzde 15,9 arttı",
    ozet:
      "Türkiye Odalar ve Borsalar Birliği'nin 18 Aralık 2026'da açıkladığı verilere göre kasım ayında 8.880 şirket kuruldu; bu, geçen yılın aynı ayına göre yüzde 6,5'lik bir azalışa işaret ediyor. Kapanan şirket sayısı yıllık bazda yüzde 15,9 artışla 2.875'e, tasfiye kaydı alan şirket sayısı ise yüzde 17 artışla 2.563'e yükseldi. Ocak-Kasım döneminde kümülatif olarak kurulan şirket sayısı yüzde 2,2 artışla 103.256'ya çıkarken, kapanan şirket sayısı yüzde 0,1 azalışla 25.960'ta kaldı.",
    kaynakUrl:
      "https://www.ekonomist.com.tr/ekonomi-haberleri/tobb-acikladi-2026-yilinin-11-ayinda-kurulan-ve-kapanan-sirket-sayisi-belli-oldu-82072",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Kuruluş sayısındaki yıllık gerileme ile kapanış ve tasfiye sayısındaki belirgin artışın aynı ayda görülmesi, kümülatif tabloya bakarken aylık eğilimi de ayrıca takip etmek gerektiğini gösteriyor. Yeni kurulan veya büyüme aşamasındaki şirketlere, nakit akışı ve sermaye yeterliliği planlarını yalnızca yıllık ortalamaya değil son birkaç ayın seyrine göre de gözden geçirmelerini öneririm.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "25 Aralık 2026 (Ekim 2026 verileri)",
    eklendiTarihi: "2026-12-27",
    baslik:
      "Ekim 2026'da 373 yatırım teşvik belgesi düzenlendi, imalat sanayi 35 milyar TL'lik yatırımla ilk sırada",
    ozet:
      "Sanayi ve Teknoloji Bakanlığı'nın Yatırım Teşvik Belgesi Bülteni'ne göre ekim ayında 9903 sayılı Karar kapsamında 373 belge düzenlendi; bu belgelerde toplam 49 milyar 192 milyon TL sabit yatırım ve 11.814 kişilik istihdam öngörüldü. İmalat sanayi 290 belge ve 35 milyar 64 milyon TL'lik yatırımla ilk sırada yer alırken, belgelerin 356'sı yerli, 17'si yabancı sermayeli firmalara düzenlendi. Kararın yürürlüğe girdiği tarihten ekim sonuna kadar kümülatif olarak 6.844 belgeyle 1 trilyon 535 milyar TL sabit yatırım ve 169.020 kişilik istihdam öngörülmüş oldu.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/12/25/49-2-milyar-liralik-yatirima-tesvik-belgesi/",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Belge sayısının büyük ölçüde yerli sermayeli firmalarda yoğunlaşması, teşvik sisteminin hâlâ ağırlıklı olarak yurt içi yatırımcı tarafından kullanıldığını gösteriyor. Yatırım teşvik belgesi başvurusunu değerlendiren imalatçı işletmelere, bölge ve destek sınıfı eşiklerini güncel bültenle birlikte yeniden kontrol etmelerini öneririm.",
  },
  {
    kurum: "TCMB",
    tarih: "7-9 Aralık 2026 (anket dönemi)",
    eklendiTarihi: "2026-12-28",
    baslik:
      "TCMB Aralık 2026 Piyasa Katılımcıları Anketi: 2027 yıl sonu enflasyon beklentisi yüzde 24,11'e çıktı",
    ozet:
      "Türkiye Cumhuriyet Merkez Bankası'nın 7-9 Aralık 2026 tarihleri arasında 67 katılımcıyla (51 finans, 16 reel sektör) yaptığı Piyasa Katılımcıları Anketi'ne göre 2026 yıl sonu TÜFE beklentisi kasım ayındaki yüzde 30,04'ten yüzde 29,93'e gerilerken, 2027 yıl sonu enflasyon beklentisi yüzde 24,11 olarak kaydedildi. Aynı ankette 2026 yıl sonu dolar/TL beklentisi 51,68 TL'ye, 12 ay sonrası kur beklentisi 61,89 TL'ye yükselirken, 2026 cari işlemler açığı beklentisi 44,4 milyar dolar olarak açıklandı; katılımcılar aralık PPK toplantısında politika faizinin yüzde 36'da kalmasını bekliyor.",
    kaynakUrl:
      "https://www.tcmb.gov.tr/wps/wcm/connect/TR/TCMB+TR/Main+Menu/Istatistikler/Egilim+Anketleri/Piyasa+Katilimcilari+Anketi/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: 2027 yıl sonu enflasyon beklentisinin yüzde 24'ün üzerinde kalması, 2027 bütçesini tek haneli veya çok düşük bir enflasyon senaryosuyla kuran işletmeler için bir uyarı niteliğinde. Fiyatlandırma ve finansman planlarını bu anketteki aralığı da hesaba katarak gözden geçirmelerini öneririm.",
  },
  {
    kurum: "Hazine ve Maliye Bakanlığı",
    tarih: "30 Kasım 2026",
    eklendiTarihi: "2026-12-28",
    baslik:
      "Hazine, Aralık 2026-Şubat 2027 döneminde 1,46 trilyon TL iç borçlanma planladığını açıkladı",
    ozet:
      "Hazine ve Maliye Bakanlığı'nın 30 Kasım 2026'da açıkladığı üç aylık iç borçlanma stratejisine göre Aralık 2026-Şubat 2027 döneminde 1 trilyon 543,5 milyar TL'lik iç borç servisine karşılık 1 trilyon 459,2 milyar TL iç borçlanma yapılması planlanıyor. Aylık dağılımda Aralık için 117,5 milyar TL borçlanma öngörülürken, Ocak 2027'de 671,5 milyar TL (bunun 456,5 milyar TL'si piyasadan, 165 milyar TL'si doğrudan satışlardan, 50 milyar TL'si kamuya satışlardan), Şubat 2027'de ise 681,8 milyar TL borçlanma bekleniyor; Bakanlık aralık ve ocak ihraç takvimlerinin piyasa koşullarına göre güncellenebileceğini belirtti.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/11/02/kasim-2026-ocak-2027-ic-borclanma-stratejisi/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Ocak ve şubat aylarındaki borçlanma yoğunluğunun önceki üç aylık döneme göre de yüksek seyretmesi, yıl başında kamu kağıtlarına olan talebin ve kredi faizlerinin hızla gevşemeyebileceğinin bir işareti olabilir. Yıl başında tahvil veya kredi bazlı finansman planlayan işletmelere, bu takvimi banka ve danışmanlarıyla birlikte değerlendirmelerini öneririm.",
  },
  {
    kurum: "Rekabet Kurumu",
    tarih: "17 Aralık 2026",
    eklendiTarihi: "2026-12-28",
    baslik:
      "Rekabet Kurulu, Biotrend'in ITC'yi devralma işlemine izin verdi",
    ozet:
      "Rekabet Kurulu, 17 Aralık 2026 tarihli kararıyla, Biotrend Çevre ve Enerji Yatırımları A.Ş.'nin Kantur-Akdaş İnşaat Gıda Pazarlama Sanayi ve Ticaret A.Ş.'yi (ITC) devralması işlemine izin verdi; bildirim Biotrend tarafından 4 Aralık 2026'da yapılmıştı. Kamuyu Aydınlatma Platformu'na yapılan açıklamaya göre işlem kapsamında Biotrend'in sermayesi 500 milyon TL'den yaklaşık 989,5 milyon TL'ye çıkarılacak ve payları borsada işlem görmeyen ITC ortaklarına belirlenen pay değişim oranı üzerinden Biotrend payı verilecek; işlem ayrıca SPK'nın değerlendirmesine tabi.",
    kaynakUrl:
      "https://www.borsagundem.com.tr/rekabet-kurulu-biotrendin-itcyi-devralmasina-izin-verdi",
    konu: "Kurumsal Gelişim ve Değerleme",
    expertNote:
      "Koray'ın notu: Bu işlemde dikkat çeken nokta, Rekabet Kurulu onayının SPK sürecinden bağımsız ayrı bir aşama olarak ilerlemesi. Hisse devri veya birleşme yoluyla bir şirketi devralmayı planlayan işletmelere, işlem büyüklüğüne göre hangi kurumlardan hangi sırayla onay alınması gerektiğini süreç başında netleştirmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "10 Aralık 2026 (1 Ocak 2027'de yürürlüğe girecek)",
    eklendiTarihi: "2026-12-29",
    baslik:
      "Türk Ticaret Kanunu kapsamında 2027'de uygulanacak idari para cezaları belirlendi",
    ozet:
      "10 Aralık 2026 tarihli ve 33456 sayılı Resmî Gazete'de yayımlanan tebliğle, 6102 sayılı Türk Ticaret Kanunu'nun tescil, bildirim ve ticari defter yükümlülüklerine ilişkin idari para cezaları, 2026 yılı için belirlenen yüzde 27,83'lük yeniden değerleme oranı esas alınarak 1 Ocak-31 Aralık 2027 dönemi için yeniden belirlendi. Tescil başvurusunu süresinde yapmayanlara uygulanan ceza 28.370 TL'ye, ticari defterlerin tutulması ve saklanmasına ilişkin ihlallerde uygulanan ceza 113.764 TL'ye yükselirken, hamiline yazılı pay senetlerine ilişkin Merkezi Kayıt Kuruluşu'na bildirim yükümlülüğünün yerine getirilmemesi halinde uygulanacak en yüksek ceza 222.169 TL'ye çıktı.",
    kaynakUrl: "https://www.resmigazete.gov.tr/eskiler/2026/12/20261210.htm",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Bu cezaların çoğu, şirketlerin çoğu zaman rutin saydığı tescil ve defter işlemleriyle ilgili; yani önlemesi görece kolay bir risk. Yeni yıla girmeden önce ticaret sicili bildirimlerini ve ticari defter düzenini gözden geçirmelerini öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "16 Aralık 2026 (1 Ocak 2027'de yürürlüğe girecek)",
    eklendiTarihi: "2026-12-29",
    baslik:
      "E-ticarette 2027'de uygulanacak idari para cezaları Resmî Gazete'de yayımlandı",
    ozet:
      "16 Aralık 2026 tarihli ve 33462 sayılı Resmî Gazete'de yayımlanan tebliğle, 6563 sayılı Elektronik Ticaretin Düzenlenmesi Hakkında Kanun'un 12. maddesi kapsamındaki idari para cezaları 2027 yılı için yeniden belirlendi. Satıcıyı kampanyalı satışa veya tek taraflı fiyat değişikliğine zorlayan aracı hizmet sağlayıcılara en fazla 1.829.291.386 TL'ye kadar ceza uygulanabilecek; lisans alma veya yenileme yükümlülüğünü yerine getirmeyenler için ceza kademeli olarak 36.585.825 TL'den başlayıp aykırılık sürerse 146.343.309 TL'ye kadar çıkabilecek ve bu süreler sonunda erişim engeli kararı alınabilecek.",
    kaynakUrl: "https://www.resmigazete.gov.tr/eskiler/2026/12/20261216.htm",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Pazar yeri üzerinden satış yapan ya da kendi platformunu işleten işletmelere, özellikle kampanya ve indirim duyurularını yeni yıl öncesinde bu tebliğdeki yükümlülüklere göre bir kez daha gözden geçirmelerini öneririm; cezaların büyüklüğü tek seferlik bir ihmali bile maliyetli hale getirebiliyor.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "30 Kasım-4 Aralık 2026 (sonuç 10 Aralık 2026'da duyuruldu)",
    eklendiTarihi: "2026-12-29",
    baslik:
      "Türkiye-Kanada Serbest Ticaret Anlaşması müzakerelerinin ilk turu tamamlandı",
    ozet:
      "Ticaret Bakanlığı'nın 10 Aralık 2026'da duyurduğu bilgiye göre, Türkiye ile Kanada arasındaki Serbest Ticaret Anlaşması müzakerelerinin ilk turu 30 Kasım-4 Aralık 2026 tarihleri arasında Ankara'da gerçekleştirildi. Görüşmelerde mal ticaretinde karşılıklı pazara erişim, sağlık ve bitki sağlığı önlemleri, finansal hizmetler, iş insanlarının dolaşımı ile ticari uyuşmazlıkların çözümü başlıkları ele alındı; iki ülke arasındaki ticaret hacmi 2025'te 2,8 milyar dolar olarak kaydedildi ve taraflar müzakerelere 2027'de devam edecek.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/12/11/turkiye-kanada-serbest-ticaret-gorusmelerinde-ilk-tur-tamamlandi/",
    konu: "Yurt Dışı Şirket Kuruluşu ve Uluslararası İş Geliştirme",
    expertNote:
      "Koray'ın notu: Anlaşma henüz imzalanmadı, müzakere süreci yeni başlıyor; bu nedenle Kanada pazarına yönelik planları şimdiden bu anlaşmaya dayandırmak erken olur. Yine de Kanada'ya ihracat veya yatırım düşünen işletmelerin süreci yakından takip etmelerini ve mevcut durumdaki gümrük/pazara giriş koşullarını bu arada netleştirmelerini öneririm.",
  },
  {
    kurum: "TÜBİTAK",
    tarih: "21 Aralık 2026",
    eklendiTarihi: "2026-12-30",
    baslik:
      "TÜBİTAK, KOBİ'ler için uluslararası Ar-Ge iş birliği çağrısı IRA-SME'nin 39. dönemini açtı",
    ozet:
      "TÜBİTAK'ın 21 Aralık 2026'da duyurduğu bilgiye göre, KOBİ'lerin yurt dışındaki KOBİ'lerle birlikte yürüteceği uluslararası Ar-Ge ve yenilik projelerini destekleyen IRA-SME ağının 39. çağrısı başvuruya açıldı; bu dönemde Almanya, Belçika (Flaman ve Valon bölgeleri), Brezilya ve Lüksemburg'daki KOBİ'lerle ortaklık kurulabiliyor. Türk KOBİ'ler kabul edilen bütçe üzerinden yüzde 75 oranında, proje başına 325 bin avro karşılığı TL'ye kadar hibe desteği alabiliyor; uluslararası başvuru 31 Mart 2027'ye, ulusal başvuru ise 7 Nisan 2027'ye kadar açık.",
    kaynakUrl:
      "https://tubitak.gov.tr/tr/duyuru/ira-sme-39-cagrisi-basvuruya-acildi",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Bu çağrının farkı, projenin yalnızca yurt içi değil en az iki ülkeden KOBİ ortaklığı gerektirmesi; yani hem Ar-Ge desteği hem de yurt dışı iş geliştirme fırsatı aynı başvuruda birleşiyor. Almanya, Belçika, Brezilya veya Lüksemburg'da potansiyel iş ortağı olan üretici veya teknoloji KOBİ'lerine, başvuru takvimi uzun görünse de ortaklık görüşmelerini şimdiden başlatmalarını öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "12 Kasım 2026",
    eklendiTarihi: "2026-12-30",
    baslik:
      "Reklam Kurulu 375. toplantısında 119 dosyaya durdurma cezası verdi, indirimli satış reklamları öne çıktı",
    ozet:
      "Ticaret Bakanlığı Reklam Kurulu'nun 12 Kasım 2026'daki 375. toplantısında görüşülen 141 dosyadan 119'unda reklamın durdurulmasına ve toplam 35,9 milyon TL idari para cezasına karar verildi; 22 dosyada ise mevzuata aykırılık bulunmadı. Toplantıda öne çıkan ihlal türlerinden biri indirimli satış duyuruları oldu; bir firmaya bu kapsamda 5 milyon TL ceza uygulanıp reklamları durduruldu.",
    kaynakUrl:
      "https://www.dha.com.tr/gundem/reklam-kurulundan-mevzuata-aykiri-reklamlara-35-9-milyon-lira-ceza-2983180",
    konu: "Pazarlama ve Satış Geliştirme",
    expertNote:
      "Koray'ın notu: Dosyaların büyük kısmının indirim ve kampanya duyurularından çıkması, referans fiyat ve indirim oranı gösterimindeki küçük ayrıntıların kurul nezdinde hâlâ en sık ceza konusu olduğunu gösteriyor. Kampanya dönemlerinde reklam metnini yayınlamadan önce bu yönetmelik kapsamındaki şartlarla bir kez daha karşılaştırmalarını öneririm.",
  },
  {
    kurum: "Ticaret Bakanlığı",
    tarih: "16 Aralık 2026",
    eklendiTarihi: "2026-12-31",
    baslik:
      "İhracat potansiyeli olan imalatçılara 2 milyar avroya kadar finansman için Dünya Bankası onayı",
    ozet:
      "Ticaret Bakanı Ömer Bolat'ın 16 Aralık 2026'da Ankara'dan yaptığı açıklamaya göre, Ticaret Bakanlığı, Hazine ve Maliye Bakanlığı, Dünya Bankası ve VakıfBank iş birliğiyle yürütülen İmalat ve İstihdam İçin Özel Sermaye Projesi'ne Dünya Bankası İcra Kurulu onay verdi. Proje, henüz ihracat yapmayan ama ihracat potansiyeli taşıyan imalat sanayi firmalarına VakıfBank aracılığıyla 10 yıl ve üzeri vadeyle, Türk lirası cinsinden toplam 2 milyar avroya kadar finansman sağlayacak; Hazine karşı garanti verecek, Dünya Bankası ise 1 milyar avroya kadar kısmi garanti sunacak. Finansmana erişen firmalar ayrıca Bakanlığın İhracat Akademisi eğitimleri, hedef pazar tespiti ve ticaret müşavirliği hizmetleri gibi ihracat destekleriyle buluşturulacak.",
    kaynakUrl:
      "https://ticaret.gov.tr/haberler/ticaret-bakani-omer-bolatin-potansiyel-ihracatcilarimiz-icin-2-milyar-avroluk-finansman-imkani-olusturulmasina-iliskin-degerlendirmesi-16-12-2026-ankara",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Sayfada ayrı bir başvuru süreci veya son tarih belirtilmiyor, VakıfBank'ın potansiyel ihracatçılara aktif olarak ulaşıp finansman ihtiyacını değerlendireceği belirtiliyor. Henüz ihracat yapmayan ama üretim kapasitesi uygun imalatçı firmalara, banka kriterlerini netleştirmek için VakıfBank ile şimdiden temasa geçmelerini öneririm.",
  },
  {
    kurum: "KVKK",
    tarih:
      "25 Aralık 2026 (13. Bülten; 2026/921 ve 2026/2035 sayılı ilke kararlarına dayanıyor)",
    eklendiTarihi: "2026-12-31",
    baslik:
      "KVKK'nın 13. Bülteni: Parmak izi ile mesai takibi ölçülülük ilkesine aykırı, işyerinde yapay zeka kullanımına yazılı politika şartı",
    ozet:
      "Kişisel Verileri Koruma Kurumu'nun 25 Aralık 2026'da yayımladığı Çalışma Hayatı Bülteni'nin 13. sayısı, Kurulun 2026/921 ve 2026/2035 sayılı ilke kararlarına dayanarak üç başlığı ele aldı. Mesai takibinde parmak izi ve yüz tanıma gibi biyometrik verilerin işlenmesi, geçerli bir açık rıza alınsa bile ölçülülük ilkesini karşılamıyor; bülten PIN, kart veya imzalı çizelge gibi alternatifleri öneriyor. Kurumsal e-posta ve iletişim kanallarının denetimi önceden ayrıntılı bilgilendirme yapılarak yalnızca işle ilgili amaçlarla ve somut şüpheyle sınırlı tutulmalı. Üretken yapay zeka araçlarının işyerinde kullanımında ise hangi aracın hangi amaçla kullanılabileceğini belirleyen yazılı bir politika hazırlanması, çıktıların doğruluğunun insan gözetiminde kontrol edilmesi gerektiği vurgulandı.",
    kaynakUrl:
      "https://www.alomaliye.com/2026/12/25/calisma-hayatinda-kisisel-verilerin-korunmasi/",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Mesai takibini hâlâ parmak izi veya yüz tanımayla yapan işverenler için bu bülten, yöntemin açık rıza alınsa bile tek başına yeterli bir hukuki dayanak oluşturmadığını gösteriyor. PIN, kart veya imzalı çizelge gibi alternatiflere geçmeyi değerlendirmelerini, çalışanların yapay zeka araçlarını hangi amaçla kullanabileceğini belirleyen kısa bir yazılı politikayı da şimdiden hazırlamalarını öneririm.",
  },
  {
    kurum: "Rekabet Kurumu",
    tarih: "28 Aralık 2026",
    eklendiTarihi: "2027-01-01",
    baslik:
      "Rekabet Kurumu Başkanı Küle: Yapay zeka pazarlarında rekabeti olgunlaşmayı beklemeden koruyacağız",
    ozet:
      "Rekabet Kurumu Başkanı Birol Küle'nin 28 Aralık 2026'da Anadolu Ajansı'na verdiği demece göre Kurum, yapay zeka pazarları olgunlaşmadan önce erken müdahale ederek rekabeti korumayı ve denetim kapasitesini yapay zeka destekli araçlarla güçlendirmeyi hedefliyor. Küle, Google'ın yapay zeka destekli arama hizmetlerine ilişkin soruşturmada haber yayıncılarının içeriğine ayrımcı olmayan koşullar öngören geçici tedbirin ve Meta'nın WhatsApp'a entegre yapay zeka hizmetiyle rakip sağlayıcıları engellediği iddiasına ilişkin ayrı bir soruşturmadaki geçici tedbirin sürdüğünü belirtti; fiyat ve piyasa anomalilerini erken tespit etmek için makine öğrenmesi projeleri yürütüldüğünü de ekledi.",
    kaynakUrl:
      "https://www.trthaber.com/haber/ekonomi/rekabet-kurumundan-yapay-zeka-pazarina-siki-takip-968110.html",
    konu: "Yazılım ve Yapay Zekâ Çözümleri",
    expertNote:
      "Koray'ın notu: Yapay zeka araçlarını ürün, fiyatlama veya müşteri hizmetleri süreçlerine entegre eden şirketlerin, özellikle platform bağımlılığı yaratan entegrasyonlarda (bir büyük sağlayıcının ekosistemine kilitlenme gibi) Rekabet Kurumu'nun bu erken müdahale yaklaşımını göz önünde bulundurmalarını, sözleşme ve entegrasyon kararlarını buna göre değerlendirmelerini öneririm.",
  },
  {
    kurum: "Sanayi ve Teknoloji Bakanlığı",
    tarih: "29 Aralık 2026 (1 Ocak 2027'de yürürlüğe girecek)",
    eklendiTarihi: "2027-01-01",
    baslik:
      "Yatırım teşvik belgesi faturalarında 2027'den itibaren manuel E-TUYS girişi kalkıyor, senaryo uyumu zorunlu oluyor",
    ozet:
      "Sanayi ve Teknoloji Bakanlığı'nın 29 Aralık 2026'da duyurduğu düzenlemeye göre, 2025/9903 sayılı Yatırımlarda Devlet Yardımları Hakkında Karar kapsamındaki yatırım teşvik belgesi faturalarının e-Fatura'da 'YATIRIMTESVIK', e-Arşiv'de ise 'YTB SATIŞ/İADE/İSTİSNA' senaryolarına uygun düzenlenmesi zorunlu hale geliyor; bu senaryolara uymayan faturalar E-TUYS sistemine kaydedilemeyecek ve teşvik kapsamında değerlendirilemeyecek. 1 Ocak 2027'den itibaren düzenlenen uygun faturalar Bakanlık aracılığıyla Hazine ve Maliye Bakanlığı sistemlerinden otomatik çekilip ilgili teşvik belgesine işlenecek; yatırımcılar bu tarihten sonraki faturaları artık elle sisteme giremeyecek.",
    kaynakUrl:
      "https://kpmgvergi.com/yayinlar/mali-bultenler/duyurular/yatirim-tesvik-belgelerinde-e-fatura-uygulamasina-iliskin-yeni-duzenleme/4549",
    konu: "Devlet Destekleri ve Teşvikler",
    expertNote:
      "Koray'ın notu: Yatırım teşvik belgesi sahibi işletmelerin, muhasebe departmanlarının veya mali müşavirlerinin faturaları hangi e-Fatura/e-Arşiv senaryosuyla kestiğini yıl başından itibaren kontrol etmelerini öneririm; senaryo uyumsuzluğu fark edilmeden geçen bir fatura artık teşvik kapsamına hiç giremiyor ve geriye dönük manuel düzeltme imkanı da kalkıyor.",
  },
  {
    kurum: "TCMB",
    tarih: "18 Aralık 2026",
    eklendiTarihi: "2027-01-02",
    baslik:
      "TCMB banka ücretlerinin belirlenme yöntemini değiştirdi: azami ücretler artık geçmiş enflasyona değil, TCMB kararına bağlı",
    ozet:
      "Türkiye Cumhuriyet Merkez Bankası'nın 18 Aralık 2026'da Resmi Gazete'de yayımladığı 2026/14, 2026/15 ve 2026/16 sayılı tebliğlerle, bankaların bireysel ve ticari müşterilerden alabileceği azami ücretlerin ve EFT/FAST gibi işlemlerdeki parasal sınırların belirlenme yöntemi değişti. Bu sınırlar artık geçmiş yılın enflasyon oranına otomatik olarak bağlı artmayacak, her yıl aralık ayında TCMB tarafından bir sonraki yıla ilişkin enflasyon hedefi de dikkate alınarak yeniden belirlenecek; 1 Ocak 2027'den itibaren geçerli yeni tutarlar TCMB'nin internet sitesinde ayrıca yayımlanacak.",
    kaynakUrl:
      "https://www.tcmb.gov.tr/wps/wcm/connect/989f1997-5a78-4aa3-99f7-ae816978999d/2026-15+say%C4%B1l%C4%B1+FT+Tebli%C4%9Fi-18+Aral%C4%B1k+2026.pdf?MOD=AJPERES",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Bankalarca ticari müşterilerden alınabilecek ücretlere ilişkin tebliğin de aynı gün değiştirilmesi, işletmelerin kullandığı hesap işletim, EFT/FAST ve kredi kartı gibi kalemlerdeki azami ücretlerin 2027'den itibaren farklı bir mantıkla belirleneceği anlamına geliyor. Finans ekiplerinin, TCMB'nin yayımlayacağı 2027 tutarlarını görür görmez banka sözleşmelerindeki ücret kalemleriyle karşılaştırmalarını öneririm.",
  },
  {
    kurum: "Hazine ve Maliye Bakanlığı",
    tarih: "15 Aralık 2026",
    eklendiTarihi: "2027-01-02",
    baslik:
      "Merkezi yönetim bütçesi kasımda 143,7 milyar TL fazla verdi, on bir aylık açık 2,18 trilyon TL'ye ulaştı",
    ozet:
      "Hazine ve Maliye Bakanlığı'nın 15 Aralık 2026'da yayımladığı Kasım 2026 Aylık Bütçe Gerçekleşme Raporu'na göre kasım ayında bütçe gelirleri 1 trilyon 768,2 milyar TL, giderleri 1 trilyon 624,5 milyar TL olarak gerçekleşti ve merkezi yönetim bütçesi 143,7 milyar TL fazla verdi; bu fazla geçen yılın aynı ayındaki 169,5 milyar TL'nin altında kaldı. Ocak-Kasım döneminde toplam bütçe açığı 2 trilyon 177,7 milyar TL'ye ulaşırken faiz dışı fazla 507 milyar TL, faiz giderleri ise 2 trilyon 684,7 milyar TL olarak kaydedildi; yıl için öngörülen ödeneğin yüzde 91,4'ü on bir ayda kullanılmış oldu.",
    kaynakUrl:
      "https://ms.hmb.gov.tr/uploads/sites/23/2026/12/Kasim-2026-Aylik-Butce-Gerceklesme-Raporu-6547637f5742552d.pdf",
    konu: "Hukuk, Vergi ve Mali Danışmanlık",
    expertNote:
      "Koray'ın notu: Faiz dışı fazlanın geçen yılın aynı dönemine göre belirgin biçimde daralması, kamunun 2027'de borçlanma ve faiz maliyetleri üzerindeki baskıyı sürdürebileceğine işaret ediyor. Kredi veya yatırım kararlarını 'faiz kısa sürede düşer' varsayımıyla kuran şirketlerin bu tabloyu bütçe planlamalarında dikkate almalarını öneririm.",
  },
];

// Güncel Gelişmeler sayfasında (hem ana feed hem üstteki sayaçlarda) sadece
// son 45 gün içinde eklenmiş, en fazla 20 öğe gösterilir. Daha eskisi bu
// listeden dışarıda kalır ama GELISMELER dizisinden silinmez; ileride bir
// arşiv sayfası bu tam diziyi kullanabilir. page.tsx ve GuncelGelismelerFeed
// aynı mantığı kullanabilsin diye burada tek bir fonksiyonda tutuluyor.
const VISIBLE_WINDOW_DAYS = 45;
const VISIBLE_MAX_ITEMS = 20;

export function getVisibleGelismeler(): GelismeItem[] {
  const cutoff = Date.now() - VISIBLE_WINDOW_DAYS * 24 * 60 * 60 * 1000;
  return [...GELISMELER]
    .filter((g) => new Date(g.eklendiTarihi).getTime() >= cutoff)
    .sort(
      (a, b) =>
        new Date(b.eklendiTarihi).getTime() - new Date(a.eklendiTarihi).getTime()
    )
    .slice(0, VISIBLE_MAX_ITEMS);
}
