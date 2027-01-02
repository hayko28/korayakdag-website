export interface MakaleMeta {
  slug: string;
  title: string;
  excerpt: string;
  tag: string;
  date: string;
  readTime: string;
}

// Koray'ın kişisel görüş yazıları, SEO odaklı blog rehberlerinden ayrı,
// birinci ağızdan kısa deneyim/görüş metinleri.
export const MAKALELER: MakaleMeta[] = [
  {
    slug: "istirak-hissesi-satis-istisnasi-sifirlandi-cikis-plani",
    title:
      "İştirak Hissesi Satış İstisnası Yüzde 50'den Sıfıra İndi: Çıkış Planı Yapan Şirketler İçin Anlamı",
    excerpt:
      "31 Aralık 2026'da Resmi Gazete'de yayımlanan 12188 sayılı Cumhurbaşkanı Kararı, Kurumlar Vergisi Kanunu'nun 5/1-e maddesindeki iştirak hissesi satış kazancı istisnasını yüzde 50'den yüzde 0'a indirdi; karar yayımlandığı gün yürürlüğe girdi. Yıllardır elde tuttuğu bir iştiraki ya da ortaklık payını satarak çıkış planlayan şirketler için artık satış zamanlaması, fiyat müzakeresi kadar belirleyici bir değişken.",
    tag: "Hukuk ve Vergi",
    date: "2 Ocak 2027",
    readTime: "2 Dakika",
  },
  {
    slug: "asgari-ucret-destegi-2270-tl-sigortali-sayisi-sarti",
    title:
      "2027'de Asgari Ücret Desteği 2.270 TL'ye Çıktı: Asıl Şart Rakamın İçinde Değil",
    excerpt:
      "Çalışma ve Sosyal Güvenlik Bakanlığı'nın 22 Aralık 2026'da açıkladığı 2027 asgari ücret desteği aylık 2.270 TL'ye yükseldi, bir önceki yıla göre yaklaşık yüzde 79 artış. Ama SGK'nın önceki yıllarda uyguladığı mantık aynen sürüyor: işveren, bir önceki yılın aynı ayındaki uzun vadeli sigortalı sayısının altına düşerse destek o ay için tamamen kesiliyor. Personel sayısını küçültürken bu kıyaslamayı gözden kaçıran işletme, indirimi değil desteğin tamamını kaybedebiliyor.",
    tag: "Devlet Destekleri",
    date: "1 Ocak 2027",
    readTime: "2 Dakika",
  },
  {
    slug: "ekonomik-guven-endeksinde-gorunmeyen-ayrisma",
    title:
      "Ekonomik Güven Endeksi 95,9'a Geriledi: Rakamın İçinde Saklı Ayrışma",
    excerpt:
      "TÜİK'in 28 Aralık'ta açıkladığı ekonomik güven endeksi aralıkta yüzde 2,6 gerileyerek Eylül 2024'ten bu yana en düşük seviyesi olan 95,9'a indi. Ama alt endeksler aynı yöne gitmiyor: perakende ve imalat güveni sert düşerken hizmet ve inşaat hafif yükseldi. 2027 bütçesini tek bir manşet rakamla kuran yöneticiler için bu ayrışma gözden kaçmamalı.",
    tag: "Görüş",
    date: "31 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "supheli-alacak-karsiliginda-zamanlama-hatasi",
    title:
      "Şüpheli Alacak Karşılığında Zamanlama Hatası: Dava Yıl Bitmeden Açılmalı",
    excerpt:
      "Vergi Usul Kanunu'na göre şüpheli alacak karşılığı ayırabilmek için alacağın, karşılığın ayrılacağı yılın sonuna kadar dava ya da icra safhasına geçmiş olması gerekiyor. Telefonla hatırlatma, ihtarname ya da sözlü söz bu şartı karşılamıyor; 31 Aralık'ı bekleyip ocak ayında icra takibi başlatan bir şirket, aynı alacağın karşılığını ancak bir sonraki yılın kazancından düşebiliyor.",
    tag: "Hukuk ve Vergi",
    date: "30 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "finansman-gider-kisitlamasinda-grup-ici-borc-riski",
    title:
      "Finansman Gider Kısıtlamasında Yıl Sonu Sürprizi: Sorun Çoğu Zaman Banka Kredisinde Değil",
    excerpt:
      "Ortağından aldığı borç özkaynağının 3 katını geçmeyen bir şirket, örtülü sermaye testini rahatlıkla geçebilir. Ama bu, finansman gider kısıtlamasından muaf olduğu anlamına gelmiyor; o sınır banka kredisini, tedarikçi vadesini, kur farkını ve grup içi borcu topluca özkaynağın sadece 1 katıyla karşılaştırıyor. 31 Aralık bilançosunda ortaya çıkan matrah farkının çoğu zaman kaynağı burada.",
    tag: "Hukuk ve Vergi",
    date: "29 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "konkordato-tasdik-orani",
    title:
      "Konkordato İlan Eden Her 100 Şirketten Sadece 3,6'sı Projesini Tasdik Ettirebiliyor",
    excerpt:
      "Konkordatotakip verilerine göre 2026'nın ilk on ayında mahkemelerin karara bağladığı 4.936 konkordato dosyasından yalnızca 178'i, yani yüzde 3,6'sı, tasdik edilip yoluna devam edebildi; 1.597 başvuru reddedildi, 249 şirket ise koruma sürecinin içinde iflasla sonuçlandı. Rakamlar, mühlet kararının kendisinin bir çözüm değil, sadece bir süre olduğunu gösteriyor.",
    tag: "Kurumsal Gelişim ve Değerleme",
    date: "28 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "turkiyeye-yerlesenlerde-20-yillik-vergi-istisnasi-son-tarih",
    title:
      "Türkiye'ye Yerleşenlerde 20 Yıllık Vergi İstisnasında Takvim Neden Şartların Kendisi Kadar Kritik?",
    excerpt:
      "7582 sayılı Kanun'la Gelir Vergisi Kanunu'na eklenen mükerrer 20/D maddesi, son üç yıl Türkiye'de ikamet ve mükellefiyeti olmayıp Türkiye'ye yerleşen kişilere yurt dışı kazançları için 20 yıllık gelir vergisi istisnası tanıyor. Ama 333 seri no'lu tebliğe göre bu haktan yararlanmak isteyenin, yerleşmiş sayıldığı takvim yılının sonuna kadar vergi dairesine başvurup istisna belgesi alması şart; 2026'da yerleşenler için bu tarih 31 Aralık.",
    tag: "Hukuk ve Vergi",
    date: "27 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "serbest-bolgede-ithalati-asan-ihracat-orani",
    title:
      "Serbest Bölgelerde İhracat İthalatın Yüzde 159'unu Karşılıyor: Asıl Fark Nerede?",
    excerpt:
      "Ticaret Bakanlığı'nın verilerine göre 19 serbest bölgenin Ocak-Kasım 2026 ihracatı 12,08 milyar dolara ulaştı; daha çarpıcı olanı ihracatın ithalatı yüzde 159,1 oranında karşılaması. Bu rakam, serbest bölgenin birçok işletme sahibinin sandığı gibi sadece gümrük ertelemesi değil, ithal girdiyi katma değerli ürüne çevirip yeniden ihraç eden bir model olduğunu gösteriyor.",
    tag: "Strateji",
    date: "26 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "asgari-ucret-destegi-genelge-cikmadan-butce-riski",
    title:
      "2027 Asgari Ücret Desteği Aylık 2.270 TL Oldu: Genelge Çıkmadan Bütçeye Yazmanın Riski",
    excerpt:
      "Çalışma ve Sosyal Güvenlik Bakanlığı, 22 Aralık 2026'da 2027 asgari ücretini net 36.521,10 TL olarak açıklarken işverene yönelik asgari ücret desteğinin aylık 2.270 TL olacağını da duyurdu. Ancak bu desteğin hangi işverene, hangi koşullarla verileceğini belirleyen SGK genelgesi henüz yayımlanmadı; geçmiş yıllarda destek hiçbir zaman koşulsuz gelmedi.",
    tag: "Devlet Destekleri",
    date: "25 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "yil-sonu-kullan-kaybet-butce-mantiginin-bedeli",
    title:
      "Yıl Sonunda Tükenen Bütçe: \"Kullan ya da Kaybet\" Mantığının Gerçek Bedeli",
    excerpt:
      "Aralık ayının son haftasında pek çok departman, kullanılmamış bütçeyi yeni yıla devretmemek için ihtiyaç olmayan harcamalar yapar. Bu davranış tek bir yöneticinin hatası değil, \"geçen yılın bütçesi artı enflasyon zammı\" mantığının ürettiği bir sonuç; tasarruf eden yöneticiyi cezalandırıp israf edeni ödüllendiren bir sistem.",
    tag: "Strateji",
    date: "24 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "2027-butcesi-faiz-yuku-yatirim-plani",
    title:
      "2027 Bütçesinde Vergi Gelirinin Yüzde 20'si Faize Gidiyor: Yatırım Planı İçin Anlamı",
    excerpt:
      "TBMM, 2027 bütçesini 20-21 Aralık gecesi kabul etti: 23,4 trilyon TL gelir, 27,3 trilyon TL gider, 3,9 trilyon TL açık. Bütçenin faiz ödemesine ayırdığı 3,975 trilyon TL, hedeflenen vergi gelirinin yaklaşık yüzde 20'sine denk geliyor. Kamunun borçlanma ihtiyacı bu kadar yüksekken, 2027'de kredi maliyetlerinin hızla gevşeyeceğini varsaymak şirketler için riskli bir plan.",
    tag: "Strateji",
    date: "23 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "imalat-indiriminde-fason-kapasite-siniri",
    title:
      "İmalatta Yüzde 12,5 Vergi İndirimi: Fason Üretim ve Kapasite Raporu Neden Kritik",
    excerpt:
      "7582 sayılı Kanun'la 2027'den itibaren imalat kazancına uygulanacak yüzde 12,5'lik indirimli kurumlar vergisi, sanıldığı gibi her üretim şirketine otomatik yansımıyor. Uygulama tebliği, indirimi sanayi sicil belgesindeki kapasite ve fiilen kendi üretilen miktarla sınırlıyor; siparişin bir kısmını fasona veren şirketler o kısım için eski oranda kalabiliyor.",
    tag: "Hukuk ve Vergi",
    date: "22 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "kidem-tazminati-tavaninin-gercek-maliyeti",
    title:
      "Kıdem Tazminatı Tavanı Anayasaya Uygun Bulundu: Yüksek Maaşlı Yöneticiyi Asıl Vuran Fark",
    excerpt:
      "Anayasa Mahkemesi, 30 Kasım 2026'da Resmi Gazete'de yayımlanan kararıyla kıdem tazminatı tavanını anayasaya uygun buldu; 2026'nın ikinci yarısında tavan bir hizmet yılı için 73.729,87 TL brüt. Maaşı yüksek bir yönetici için bu, kıdem tazminatının maaşa göre beklenenin neredeyse yarısında kalması demek; asıl soru tavanın kaç lira olduğu değil, bu farkın sözleşmede nasıl telafi edildiği.",
    tag: "Hukuk ve Vergi",
    date: "21 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "bilge-yerli-yapay-zeka-kobiler-icin-anlami",
    title:
      "Yerli Yapay Zeka BİLGE Yayında: KOBİ'ler İçin Asıl Fark Model Yeteneği Değil",
    excerpt:
      "TÜBİTAK BİLGEM'in geliştirdiği Türkçe büyük dil modeli BİLGE, 11 Aralık 2026'da bilge.gov.tr üzerinden kullanıma açıldı. Modellerin kendi sunucunuzda çalışabilmesi, müşteri verisini dışarı çıkarmak istemeyen şirketler için KVKK tartışmasını teoriden çıkarıp somut bir seçeneğe dönüştürüyor; ama kurumsal destek ve lisans koşulları henüz netleşmedi.",
    tag: "Strateji",
    date: "20 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "yapay-zeka-kredisinde-asil-engel-tarih-degil-rozet",
    title:
      "KOSGEB Yapay Zekâ Kredisinde Son Başvuru 31 Aralık: Asıl Engel Takvim Değil, Rozet",
    excerpt:
      "KOSGEB'in 500 bin - 5 milyon TL faizsiz Yapay Zekâ Kredi Programı'na başvuru 31 Aralık 2026'da kapanıyor. Ama başvuru koşulu olan Teknogirişim Rozeti ayrı bir başvuru ve değerlendirme süreci gerektiriyor; son haftada rozeti olmayan bir işletme için gerçek mühlet takvimde yazanın çok öncesinde dolmuş olabilir.",
    tag: "Devlet Destekleri",
    date: "19 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "sermaye-kaybi-hesabinda-kur-farki-muafiyeti",
    title:
      "Sermaye Kaybı Hesabında Kur Farkı Muafiyeti: Sağlıklı mı, Yoksa Ertelenmiş mi?",
    excerpt:
      "Ticaret Bakanlığı'nın Ekim 2026'da yayımladığı tebliğle, TTK 376. madde kapsamındaki sermaye kaybı ve borca batıklık hesaplamasında, henüz ödenmemiş döviz borçlarının kur farkı zararlarının tamamının dikkate alınmaması uygulaması 1 Ocak 2028'e uzatıldı. Bilançoyu kâğıt üzerinde rahatlatan bu muafiyet, gerçek bir iyileşme mi yoksa sorunun ertelenmesi mi?",
    tag: "Hukuk ve Vergi",
    date: "18 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "kullanilmayan-yillik-izin-sirkete-sessiz-borc",
    title: "Aralık'ın Son Haftasında Ofisler Neden Birden Boşalıyor?",
    excerpt:
      "Yıl sonunda toplantı odalarının boşalması sadece yılbaşı tatiline değil, İş Kanunu'nun 59. maddesine bağlı: yıllık izin hakkı iş sözleşmesi sürdüğü sürece zamanaşımına uğramıyor, kullanılmayan her gün birikerek şirketin üstünde sessizce büyüyen bir ücret yüküne dönüşüyor. Aralık ayında İK'dan gelen 'izinlerinizi kullanın' hatırlatmasının arkasında aslında bir bilanço hesabı var.",
    tag: "Hukuk ve Vergi",
    date: "17 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "tcmb-faiz-sabit-ic-talep-zayifligi-itirafi",
    title:
      "TCMB Faizi Sabit Tuttu, Ama Asıl Mesaj Metnin İçinde Saklı: İç Talep Zayıflığı",
    excerpt:
      "TCMB'nin 10 Aralık 2026'da açıkladığı kararla politika faizi beklendiği gibi yüzde 36'da sabit kaldı; sürpriz kararda değil, gerekçede: enflasyondaki düşüş ilk kez bu kadar açık biçimde iç talepteki zayıf seyire bağlandı. 'Faiz düşerse talep geri gelir' varsayımıyla 2027 bütçesini kuran şirketler için gözden kaçırılmaması gereken bir sinyal.",
    tag: "Strateji",
    date: "16 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "asgari-ucretin-isverene-gercek-maliyeti",
    title:
      "2027 Asgari Ücreti Konuşulurken: İşveren İçin Asıl Rakam Net Ücret mi, Toplam Maliyet mi?",
    excerpt:
      "Asgari Ücret Tespit Komisyonu'nun 2027 yılı için ikinci toplantısı 15 Aralık 2026'da yapılırken, 2026 verileri işveren için asıl kör noktayı gösteriyor: çalışanın eline geçen net 28.075,50 TL ile işverenin SGK primi dahil fiilen ödediği 40.874,63 TL arasında yüzde 45,6'lık bir fark var; imalatta uygulanan 5 puanlık SGK teşviki bu farkı yüzde 39,7'ye indirebiliyor.",
    tag: "Hukuk ve Vergi",
    date: "15 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "yapay-zekada-kobi-ile-buyuk-sirket-arasindaki-ucurum",
    title:
      "TÜİK'in 2026 Verisi Gösterdi: Yapay Zekâda KOBİ ile Büyük Şirket Arasındaki Fark Neden Büyüyor?",
    excerpt:
      "TÜİK'in Aralık 2026 bültenine göre yapay zekâ kullanan girişim oranı beş yılda yüzde 2,7'den yüzde 14'e çıktı; ama küçük işletme (yüzde 12,8) ile büyük şirket (yüzde 37,1) arasındaki fark aynı dönemde 7,3 puandan 24,3 puana yükseldi. Herkes aynı yöne koşuyor, ama aradaki mesafe kapanmak yerine büyüyor.",
    tag: "Strateji",
    date: "14 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "due-diligence-surecinde-markanin-gercek-sahibi-sorunu",
    title:
      "Bir Şirketi Satın Almadan Önce, Kullandığı Markanın Gerçekten Kime Ait Olduğu Nasıl Anlaşılır?",
    excerpt:
      "Satın alma ve birleşme görüşmelerinde due diligence sürecinde sık tekrar eden bir bulgu bilançoda değil, marka tescil sorgusunda çıkıyor: hedef şirket yıllardır aynı isimle çalışsa bile, o markanın Türk Patent ve Marka Kurumu kaydı çoğu zaman şirketin kendisine değil, bir kurucu ortağın şahsına ya da ayrı bir iştirake aittir; bu da işlemin fiyatını ve hatta yapılabilirliğini doğrudan etkileyen bir risktir.",
    tag: "Kurumsal Gelişim ve Değerleme",
    date: "13 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "pay-defterini-artik-kagida-yazamayan-sirketler",
    title:
      "2026'da Kurulan Bir Şirket, Pay Defterini Neden Artık Kağıda Yazamıyor?",
    excerpt:
      "Ticaret Bakanlığı düzenlemesine göre 1 Ocak 2026'dan sonra ticaret siciline tescil edilen tüm şirketler, pay defterini ve genel kurul toplantı ve müzakere defterini kağıt yerine Elektronik Ticari Defter Sistemi (ETDS) üzerinden tutmak zorunda; bu yıl kurulan binlerce şirket şimdi ilk genel kurullarına hazırlanırken bu zorunlulukla ilk kez karşılaşıyor.",
    tag: "Hukuk ve Vergi",
    date: "12 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "bir-sirket-bagimsiz-denetim-esigini-ikinci-kez-astiginda",
    title: "Bir Şirket Bağımsız Denetim Eşiğini İkinci Kez Aştığında Ne Oluyor?",
    excerpt:
      "Kamu Gözetimi Kurumu'nun bu yıl yükselttiği bağımsız denetim eşikleri (500 milyon TL aktif, 1 milyar TL net satış, 150 çalışan) çoğu şirketi kapsam dışına çıkarıyor gibi görünse de, hızlı büyüyen bir grup için tam tersi oluyor: bu üç ölçütten ikisini art arda iki yıl aşan şirketler, yeni ve daha yüksek eşikleri de geçerek kapsama yeni giriyor.",
    tag: "Kurumsal Gelişim ve Değerleme",
    date: "11 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "2025-faturasinin-kdv-indirim-suresi-doluyor",
    title:
      "2025 Tarihli Bir Fatura Hâlâ Deftere İşlenmediyse, KDV İndirim Hakkı Ne Zaman Biter?",
    excerpt:
      "Katma Değer Vergisi Kanunu'nun 29/3. maddesine göre bir faturanın KDV'si, faturanın ait olduğu takvim yılını takip eden yılın sonuna kadar indirim konusu yapılabiliyor; 2025 tarihli bir fatura için bu süre 31 Aralık 2026'da doluyor. O tarihe kadar kayıtlara alınmayan faturanın KDV'si bir daha hiç indirilemiyor, tek seçenek doğrudan gider yazmak kalıyor.",
    tag: "Hukuk ve Vergi",
    date: "10 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "kontrol-degisikliginde-azinlik-hissedarin-cikis-fiyati",
    title:
      "Bir Şirketin Kontrolü Değiştiğinde, Azınlık Hissedarın Çıkış Fiyatını Kim Belirler?",
    excerpt:
      "Sermaye Piyasası Kurulu'nun 1 Aralık 2026'da onayladığı işlemle Corex Ports and Terminals, Polisan Holding'in yüzde 77,73'ünü devralıp yönetim kontrolünü ele geçirince kalan pay sahiplerine pay başına 25,27 TL ile kur bazlı tutardan yüksek olanını esas alan zorunlu bir çıkış teklifi sunmak zorunda kaldı. Halka açık şirketlerde bu fiyatı kanun belirliyor; halka açık olmayan bir ortaklıkta aynı sorunun cevabı, sadece sözleşmeye yazılmışsa var.",
    tag: "Kurumsal Gelişim ve Değerleme",
    date: "9 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "tcmb-karari-oncesi-yatirim-plani",
    title:
      "TCMB Perşembe Günü Karar Veriyor: Yatırım Kararınızı Kaç Gün Bekletebilirsiniz?",
    excerpt:
      "Merkez Bankası 10 Aralık Perşembe saat 14.00'te yılın son faiz kararını açıklarken, 3 Aralık'ta yayımlanan Kasım enflasyonu beklenmedik şekilde yüzde 29,77'den yüzde 30,08'e yükseldi. On iki kurumdan dokuzu hâlâ indirim beklese de, bu artış bir yatırım veya kredi kararını kararı bekleyerek ertelemenin maliyetini yeniden sorgulatıyor.",
    tag: "Strateji",
    date: "8 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "vergi-borcunda-yuzde-18-faizli-taksitlendirme",
    title:
      "Vergi Borcunu Taksitlendirmek Ne Zaman Cezadan Çok Finansmana Dönüşür?",
    excerpt:
      "Hazine ve Maliye Bakanlığı'nın 3 Aralık 2026'da yayımladığı Tahsilat Genel Tebliği'yle 30 Kasım itibarıyla vadesi geçmiş vergi borçları yıllık yüzde 18 faizle 48 ile 72 ay arasında taksitlendirilebiliyor. KDV borçları bu kolaylıktan sadece 36 ay yararlanıyor, ÖTV ve BSMV ise kapsam dışı; başvuru için son tarih 5 Şubat 2027.",
    tag: "Hukuk ve Vergi",
    date: "7 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "savunma-havacilik-ihracati-yuzde-66-artis",
    title: "Genel İhracat Yüzde 9 Büyürken Savunma Sektörü Neden Yüzde 66 Büyüdü?",
    excerpt:
      "Ticaret Bakanlığı'nın Kasım 2026 verilerine göre toplam ihracat yüzde 9,1 artarken savunma ve havacılık ihracatı aynı ayda yüzde 66, son 12 ayda yüzde 41 büyüdü. Aradaki fark tesadüf değil, yıllar önce alınan bir yatırım kararının bugünkü karşılığı.",
    tag: "Strateji",
    date: "6 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "asgari-ucret-karari-oncesi-butce-senaryosu",
    title: "Asgari Ücret Kararı Çıkmadan 2027 Bütçesi Nasıl Kurulur?",
    excerpt:
      "Asgari Ücret Tespit Komisyonu'nun 2027 kararı Aralık ayı içinde, genellikle ayın son haftasında açıklanıyor ve 1 Ocak'tan itibaren yürürlüğe giriyor. Kararı bekleyip bütçeyi o gün sıfırdan kurmaya başlayan işletmeler yerine, düşük orta yüksek zam senaryolarını önceden hazırlayan bir şirket için karar günü sadece bir rakamı ilgili satıra yazma işine dönüşüyor.",
    tag: "Strateji",
    date: "5 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "e-ihracat-destegi-500-bin-dolar-esigi-yuzde-50-tavani",
    title:
      "E-İhracat Desteğinde Eşik Düştü, Ama Yeni Bir Tavan Geldi",
    excerpt:
      "Ticaret Bakanlığı'nın 1 Aralık 2026'da duyurduğu genelge değişikliğiyle Çevrim İçi Mağaza ve Hedef Ülke e-Ticaret Paydaşlarından Alınan Hizmetler Desteği'ne başvuru eşiği 1 milyon dolardan 500 bin dolara düştü. Aynı düzenlemeyle 2027'den itibaren bir firmanın alabileceği toplam e-ihracat desteği, o yılki e-ihracat hacminin yüzde 50'siyle sınırlandı.",
    tag: "Devlet Destekleri",
    date: "4 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "isyeri-kirasinda-15-gunluk-bildirim-suresi",
    title:
      "İşyeri Kira Sözleşmesi Neden Sanılandan Bir Yıl Daha Uzun Sürüyor?",
    excerpt:
      "Türk Borçlar Kanunu'nun 347. maddesine göre belirli süreli bir işyeri kirasında kiracı, sözleşme süresinin bitiminden en az 15 gün önce yazılı bildirimde bulunmazsa kira aynı koşullarla bir yıl daha uzamış sayılıyor. Taşınma veya yeniden pazarlık planı yapan bir işletme için bu 15 gün, takvimde göründüğünden çok daha belirleyici bir tarih.",
    tag: "Hukuk ve Vergi",
    date: "3 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "sirket-birlesmesinde-ttk-155-kolayligi",
    title:
      "Bir Holdingin İçindeki İki Şirketi Birleştirmek Neden Sanıldığından Hızlı?",
    excerpt:
      "Türk Ticaret Kanunu'nun 155. maddesine göre devralan şirket, devrolunan şirketin oy hakkı veren tüm paylarına sahipse birleşme raporu, bağımsız denetim ve genel kurul onayı aranmıyor; karar yönetim kurulunun kendi kararıyla alınabiliyor. Ama bu kısayol yalnızca sermaye şirketleri arasında geçerli, Rekabet Kurulu bildirimini de ortadan kaldırmıyor.",
    tag: "Kurumsal Gelişim ve Değerleme",
    date: "2 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "kar-payi-avansinda-yil-sonu-geri-cagirma-riski",
    title:
      "Kasım'da Alınan Kâr Payı Avansı, Mart'ta Neden Bir Borca Dönüşebilir?",
    excerpt:
      "OPET 6 Mart'ta aldığı genel kurul yetkisiyle Kasım'da 1 milyar TL, Osmanlı Yatırım 6 Kasım'da 20 milyon TL kâr payı avansı dağıttı; ikisi de yılın ilk dokuz aylık kârına dayandı. Halka açık olmayan şirketler için de yol açık, ama aynı sınır geçerli: avans tutarı dönem kârının yarısını aşamaz ve yıl sonu kârı avanstan düşük çıkarsa fark ortaktan geri istenir.",
    tag: "Strateji",
    date: "1 Aralık 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "demirbas-sinirinda-alim-tarihinin-vergi-etkisi",
    title:
      "13.500 TL'lik Bir Ekipman, Aralık'ta mı Ocak'ta mı Alınmalı?",
    excerpt:
      "TÜİK'in 3 Kasım'da açıkladığı Ekim ayı üretici fiyat verisiyle 2027 yeniden değerleme oranı yüzde 27,83 olarak hesaplandı. Bu oran, Vergi Usul Kanunu'nun 313. maddesindeki doğrudan gider yazılabilecek demirbaş sınırını da belirliyor: 2026'da 12.000 TL olan sınır, 2027'de 15.339 TL'ye çıkıyor. Aynı tutardaki bir ekipman, alım tarihine göre ya amortismana giriyor ya da tek seferde gider yazılabiliyor.",
    tag: "Hukuk ve Vergi",
    date: "30 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "kosgeb-sel-destegi-hasar-tespiti-sarti",
    title:
      "1 Milyon TL Faizsiz Kredi Haberini Gören Bir İşletme, Önce Valiliğe Uğramayı Unuttu",
    excerpt:
      "Sanayi ve Teknoloji Bakanı Kacır'ın 4 Kasım'da açıkladığı KOSGEB desteğinde, 2026 sel ve taşkınlarından etkilenen küçük işletmelere 1 milyon TL'ye, mikro işletmelere 500 bin TL'ye kadar faizsiz kredi veriliyor. Krediyi KOSGEB kullandırıyor ama başvurunun önkoşulu valiliğin resmi hasar tespiti; bu belge olmadan sistem başvuruyu hiç kabul etmiyor.",
    tag: "Devlet Destekleri",
    date: "30 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "tubitak-1507-on-kayit-takvimi-kaciran-kobi",
    title:
      "TÜBİTAK'ın Uzattığı Sürede Çoğu KOBİ'nin Gözden Kaçırdığı Tek Tarih",
    excerpt:
      "TÜBİTAK'ın 9 Kasım'da uzattığı 1507 KOBİ Ar-Ge Başlangıç Destek Programı ve 1707 Siparişe Dayalı Ar-Ge Projeleri Destekleme Programı çağrılarında, uzatılan tarih başvurunun kendisi değil kurum bazlı ön kayıt. 1507'de ön kayıt 23 Kasım'da, başvuru kapanışı 25 Kasım'da; 1707'de ön kayıt 25 Kasım'da, başvuru kapanışı 27 Kasım'da bitiyor. Bu iki aşamayı birbirine karıştıran bir işletme, hazırladığı projeyi sisteme girecek zamanı hiç bulamıyor.",
    tag: "Devlet Destekleri",
    date: "23 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "ige-ihracat-kalkaninda-teminatsiz-kobi-kredisi",
    title:
      "Teminatı Olmayan Bir İhracatçı, İGE'nin Yeni Kefalet Paketinden Nasıl Yararlanır?",
    excerpt:
      "İhracatı Geliştirme A.Ş.'nin 12 Ekim 2026'da duyurduğu İhracat Kalkanı Destek Paketi, kredibilitesi yeterli ama teminatı yetersiz ihracatçılara öz kaynağından kefalet vererek KOBİ'lere 30 milyon TL'ye, KOBİ dışı firmalara 50 milyon TL'ye kadar ek kredi imkanı açıyor. Başvuru takvimi 31 Aralık 2027'ye kadar açık görünse de, ihracatçı birliği üyeliği şartı ve sınırlı kefalet kaynağı, erken başvuranla geç başvuranı birbirinden ayırıyor.",
    tag: "Devlet Destekleri",
    date: "22 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "yapay-zekayla-cv-elemede-kvkk-itiraz-hakki",
    title:
      "İşe Alım Yazılımı Bir Adayı Elediğinde, O Kararı Gerçekte Kim Verdi?",
    excerpt:
      "Orta ölçekli bir yazılım şirketinin İK ekibi, 400'ün üzerindeki başvuruyu bir yapay zeka destekli eleme aracına bıraktı; elenen bir aday, kararın bir algoritma tarafından verildiğini hiç öğrenemedi. KVKK'nın 11. maddesinin g bendi tam olarak bu anı düzenliyor ve \"sistem öneri veriyor, kararı biz veriyoruz\" savunması, belgelenmiş bir insan incelemesi yoksa tek başına yetmiyor.",
    tag: "Hukuk ve Vergi",
    date: "21 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "performans-gorusmesinde-gelisime-acik-alan-cumlesi",
    title:
      "Performans Görüşmesinde \"Gelişime Açık Alanın Var\" Cümlesini Duyan Herkes Aynı Şeyi Hissediyor",
    excerpt:
      "Bir yazılım firmasının İK müdürü, yıl sonu performans görüşmelerinin notlarını gözden geçirdiğinde kırktan fazla görüşmenin en az yirmi sekizinde aynı cümleyi kullandığını fark etti: \"Genel olarak çok iyisin, sadece biraz daha proaktif olabilirsin.\" Soyut geri bildirim toplantı bitince unutuluyor, somut bir örnek ve tarih içeren geri bildirim aylarca akılda kalıyor.",
    tag: "Kurumsal Gelişim",
    date: "20 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "kosgeb-yesil-sanayi-cagrisinda-7-milyon-tl-siniri",
    title:
      "KOSGEB'in 7 Milyon TL'lik Yeşil Çağrısında Herkes Aynı Tavana Çıkamıyor",
    excerpt:
      "KOSGEB'in 16 Kasım'da başvuruya açtığı 3 milyar TL bütçeli Sanayide Temiz ve Döngüsel Ekonomi çağrısında imalat KOBİ'lerine proje başına yüzde 70 oranında, 7 milyon TL'ye kadar destek vaat ediliyor. İşletmenin kendi bilançosu veya net satış hasılatının proje bütçesinden büyük olması şartı, başvuru hazırlığına başlayan çoğu KOBİ'nin ilk aşamada gözden kaçırdığı ayrıntı.",
    tag: "Devlet Destekleri",
    date: "19 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "tcmb-2027-enflasyon-tahmini-alti-puan-artti",
    title:
      "TCMB 2027 Enflasyon Tahminini Altı Puan Artırdı: Bütçe Toplantısında Hangi Rakam Konuşulmuyor?",
    excerpt:
      "TCMB'nin 12 Kasım 2026'da yayımladığı yılın son Enflasyon Raporu'nda 2026 yıl sonu tahmini yüzde 28'den 29,5'e, 2027 tahmini ise yüzde 15'ten 21'e çıktı. Çoğu şirket 2027 bütçesini şu haftalarda kapatırken gözden kaçan, bir puanlık 2026 sürprizinden çok daha büyük olan bu altı puanlık 2027 revizyonu.",
    tag: "Strateji",
    date: "18 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "kamu-ihalesinde-borc-siniri-on-kat-artti",
    title:
      "Kamu İhalesinde Borç Sınırı On Kat Arttı: Hangi Ayrıntı Hâlâ Gözden Kaçıyor?",
    excerpt:
      "16 Ekim 2026'da yayımlanan tebliğle, kesinleşmiş vergi ve SGK borcu nedeniyle kamu ihalesinden elenme sınırı 2018'den beri sabit kalan 5.000 TL'den 50.000 TL'ye çıktı. Değişiklik 15 Kasım'da yürürlüğe girdi, ama sadece kesinleşmiş borçların sayılması ve ilan tarihinden önce başlamış ihalelerde eski sınırın geçerli kalması, teklif hazırlayan şirketlerin çoğu zaman gözden kaçırdığı iki ayrıntı.",
    tag: "Hukuk ve Vergi",
    date: "17 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "sirket-satisinda-sozlu-anlasma-tuzagi",
    title:
      "Bir Şirket Satışında Fiyatta Anlaşmak, İşlemin Bittiği Anlamına Gelmiyor",
    excerpt:
      "Rekabet Kurumu'nun görünüm raporuna göre 2025, Türkiye'de hem TL hem dolar bazında son 13 yılın en yüksek birleşme ve devralma hacminin görüldüğü yıl oldu. Orta ölçekli bir şirket sözlü olarak fiyatta anlaştıktan sonra due diligence sürecinde karşılaşılan, tek bir müşteriye dayalı ve yazıya dökülmemiş bir ciro yapısı, masayı yeniden açabiliyor.",
    tag: "Görüş",
    date: "16 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "e-tebligat-kep-adresim-var-yeterli-mi",
    title:
      "KEP Adresi Olan Bir Şirket, e-Tebligat'tan Neden Muaf Değil?",
    excerpt:
      "11 Ekim 2026 tarihli 596 sıra no'lu VUK Genel Tebliği'yle e-Tebligat sistemine kayıt zorunluluğu kurumlar vergisi mükellefleri, gerçek usulde vergilendirilen gelir vergisi mükellefleri, kolektif ve adi komandit şirketleri kapsıyor; son başvuru tarihi 30 Kasım 2026. Yıllardır KEP sözleşmesi olduğu için bu zorunluluğun kendisini kapsamadığını düşünen bir ortaklığın üç hafta kala fark ettiği ayrım, KEP ile GİB'in e-Tebligat sisteminin iki farklı resmi muhatabiyet kanalı olduğu gerçeği.",
    tag: "Hukuk ve Vergi",
    date: "15 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "az-tehlikeli-ofislerde-isg-zorunlulugu",
    title:
      "On Dört Kişilik Bir Ofis, Hiç Fabrikası Olmadan Nasıl İSG Cezası Yedi?",
    excerpt:
      "6331 sayılı Kanun kapsamında 1 Ocak 2025'ten beri az tehlikeli sınıftaki işyerleri de, çalışan sayısı 50'nin altında olsa bile iş güvenliği uzmanı ve işyeri hekimi hizmeti almak zorunda. 'Bizi ilgilendirmez' diyen bir yazılım/danışmanlık ofisinin küçük bir kazadan sonra karşılaştığı idari para cezası, bu değişikliğin pratikte ne kadar az bilindiğini gösteriyor.",
    tag: "Hukuk ve Vergi",
    date: "14 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "kamu-borcu-ilan-listesi-5-milyon-tl-siniri",
    title:
      "5 Milyon TL Vergi Borcu Olan Şirketler Aralık'ta GİB'in Listesinde: Gözden Kaçan 3 Ayrıntı",
    excerpt:
      "10 Kasım 2026'da yayımlanan 597 sıra no'lu VUK Genel Tebliği'ne göre bir vergi dairesine 5 milyon TL ve üzeri borcu olan mükellefler Aralık ayında kamuya açıklanacak. Sınırın vergi dairesi bazında uygulanması, 20 Kasım'a kadar ödenen tutarların listeye hiç girmemesi ve yapılandırılmış borçların kapsam dışı kalması, bir şirketin isminin listeye girip girmeyeceğini toplam borçtan çok daha fazla belirliyor.",
    tag: "Hukuk ve Vergi",
    date: "13 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "asgari-kurumlar-vergisinde-zarar-eden-sirket-tuzagi",
    title: "Bilançosu Zarar Gösteren Bir Şirket Neden Yine de Kurumlar Vergisi Ödeyebilir?",
    excerpt:
      "2025'ten beri yürürlükte olan asgari kurumlar vergisi, indirim ve istisnalar düşülmeden önceki kazancın en az yüzde 10'u kadar vergi ödenmesini zorunlu kılıyor. Ticari bilançosu zarar gösteren, hatta üst üste zarar eden bir şirket bile kanunen kabul edilmeyen gider kalemleri yüksekse elini cebine atmak zorunda kalabiliyor; yıl sonuna az kala bu kalemleri gözden geçirmek hâlâ mümkün.",
    tag: "Hukuk ve Vergi",
    date: "12 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "cop31-destegine-kobiler-dogrudan-basvuramiyor",
    title: "COP31 İçin Açılan 6,5 Milyon TL'lik Destek: Neden Hiçbir KOBİ Doğrudan Başvuramıyor?",
    excerpt:
      "KOSGEB'in Antalya'daki COP31 zirvesi için açtığı Hızlandırma Çağrısı'nda başvuru sahibi işletmenin kendisi değil, TEKMER işletici kuruluşları ve teknokent yönetici şirketleri. Girişimci için doğrudan bir başvuru yolu yok; tek seçenek, bölgesindeki kurumun kuracağı hızlandırma programına önceden görünür olmak.",
    tag: "Devlet Destekleri",
    date: "11 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "nefes-kredisinde-5-milyon-tl-tamamlama-hakki",
    title: "Nefes Kredisi'nde Yeni 50 Milyar TL Dilim: Daha Önce Kullananlar Limiti Tamamlayabilir mi?",
    excerpt:
      "TOBB'un Kredi Garanti Fonu ve sekiz bankayla yürüttüğü Nefes Kredisi'nde 3 Kasım'da KOBİ'lere 50 milyar TL'lik yeni bir dilim açıldı; haziranda başlayan programda bugüne kadar 45 milyar TL kullandırılmıştı. Firma başına üst limit 5 milyon TL'de sabit kalıyor, ama ilk dilimde daha düşük tutarla başvuran işletmeler kalan farkı yeni dilimde tamamlayabiliyor; bu ayrıntı çoğu başvuruda hâlâ gözden kaçıyor.",
    tag: "Devlet Destekleri",
    date: "10 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "kosgeb-finansmaninda-iki-yilda-5-kat-artis",
    title: "KOSGEB Finansmanı İki Yılda 5 Kat Arttı: 69,3 Milyar TL'ye Çıktı",
    excerpt:
      "Sanayi ve Teknoloji Bakanı Kacır'ın TBMM'de açıkladığı rakamlara göre KOSGEB'in KOBİ'lere sağladığı finansman desteği 2024'te 13,7 milyar TL'den 2026'da 69,3 milyar TL'ye çıktı. Bütçe büyürken başvuran şirket sayısı da aynı hızda büyüyor; bu da başvuru dosyasının kalitesini bütçenin kendisinden daha belirleyici hale getiriyor.",
    tag: "Devlet Destekleri",
    date: "8 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "kobilere-ilk-patent-basvurusunda-yuzde-75-indirim",
    title: "TÜRKPATENT'ten KOBİ'lere İlk Patent Başvurusunda Yüzde 75 İndirim",
    excerpt:
      "31 Ekim 2026'da Resmi Gazete'de yayımlanan yeni ücret tarifesiyle, daha önce hiç patent başvurusu yapmamış bir KOBİ'nin ilk başvurusunda başvuru, araştırma ve inceleme raporu ücretlerine yüzde 75 indirim uygulanıyor; yapay zekâ alanındaki başvurularda ise acil araştırma raporu ücretine ayrıca yüzde 50 indirim var. Şimdiye kadar patent başvurusunu hep maliyet yüzünden erteleyen şirketler için asıl soru artık bütçe değil, karar.",
    tag: "Devlet Destekleri",
    date: "7 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "ortak-vefat-edince-sirketin-uc-aylik-karari",
    title: "Bir Ortak Vefat Ettiğinde, Şirketin Mirasçıyı Reddetmek İçin Sadece 3 Ayı Var",
    excerpt:
      "Bir şirket ortağı vefat ettiğinde hissesi, hiçbir işlem veya onay gerekmeden kanunun halefiyet ilkesi gereği doğrudan mirasçılarına geçiyor. Türk Ticaret Kanunu'nun limited şirketlere tanıdığı reddetme hakkı ise ancak payın gerçek değeri üzerinden satın alınması önerilerek ve üç ay içinde kullanılabiliyor; bu süre boyunca elde güncel bir değerleme yoksa karar fiilen hareketsizlikle verilmiş oluyor.",
    tag: "Kurumsal Gelişim ve Değerleme",
    date: "6 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "ucuncu-donem-gecici-vergi-yil-sonu-fotografi",
    title: "17 Kasım'daki Geçici Vergi Beyanı, Yıl Sonu Kârınızı Mart Ayından Önce Gösteriyor",
    excerpt:
      "2026'nın üçüncü dönem kurum geçici vergisi, Ocak-Eylül arasının gerçekleşmiş rakamlarıyla 17 Kasım'da beyan ediliyor. Çoğu işletmede bu evrak sadece muhasebeciye bırakılan bir rutin işlemine dönüşüyor; oysa içinde dördüncü çeyrek bütçe kararları için gereken en güncel finansal fotoğraf saklı.",
    tag: "Hukuk ve Vergi",
    date: "5 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "bayilik-feshinde-tazminat-talep-edilemez-maddesi",
    title: "\"Fesih Halinde Tazminat Talep Edilemez\" Maddesi Neden Bazen İşe Yaramıyor?",
    excerpt:
      "Bir üretici, performans hedeflerini tutturamayan bölge bayisiyle sözleşmedeki 'fesih halinde tazminat talep edilemez' maddesine güvenerek yollarını ayırdı. Üç ay sonra karşısına, Türk Ticaret Kanunu'nun acenteye tanıdığı denkleştirme hakkının bayilik ilişkisine kıyasen uygulandığı bir dava çıktı; çünkü bu hak kanunun emredici saydığı bir koruma ve tek bir sözleşme cümlesiyle otomatik olarak ortadan kalkmıyor.",
    tag: "Hukuk ve Vergi",
    date: "4 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "kagit-fatura-donemi-1-ocak-2027de-kapaniyor",
    title: "1 Ocak 2027: Esnaf ve KOBİ İçin Kağıt Fatura Döneminin Sonu",
    excerpt:
      "Basit usul ve işletme hesabı esasına göre defter tutan mükellefler şu an vergiler dahil 3.000 TL'ye kadar olan satışlarda hâlâ kağıt fatura kesebiliyor; bu imkan 31 Aralık 2026'da bitiyor. 1 Ocak 2027'den itibaren tutar ne olursa olsun her fatura Gelir İdaresi'nin e-Arşiv sistemi üzerinden elektronik kesilmek zorunda, ve bu geçişi son haftaya bırakan işletmeler yılın ilk günlerini kesintiyle karşılıyor.",
    tag: "Hukuk ve Vergi",
    date: "3 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "markanin-degeri-bilancoda-neden-gorunmez",
    title: "Markanızın Gerçek Değeri, Şirketi Satana Kadar Bilançonuzda Hiç Görünmüyor",
    excerpt:
      "Türkiye Muhasebe Standardı TMS 38'e göre bir işletmenin kendi içinde yıllarca büyüttüğü marka, bilançoya maddi olmayan duran varlık olarak yazılamıyor; bu değer resmi kayıtlarda ancak şirket satıldığında işlem fiyatının bir parçası olarak ortaya çıkıyor. Kurucunun hissettiği değer ile alıcının bilançoda gördüğü rakam arasındaki bu fark, müzakere masasında garip bir asimetri yaratıyor.",
    tag: "Kurumsal Gelişim ve Değerleme",
    date: "2 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "ihracat-hedefi-3-ay-once-asildi",
    title: "İhracatta 282 Milyar Dolarlık Hedef 3 Ay Önce Aşıldı: Peki Şimdi Ne Olur?",
    excerpt:
      "Ticaret Bakanı Ömer Bolat'ın açıklamasına göre Eylül'de ihracat yüzde 15,4 artışla 26 milyar dolara çıkarak Cumhuriyet tarihinin en yüksek eylül rakamını kırdı ve yıllıklandırılmış toplam 283,7 milyar dolara ulaşarak 282 milyar dolarlık yıllık hedefi üç ay erken geçti. Bir ekibin yıllık kotasını vaktinden önce doldurması aslında bir kutlama değil, kalan dönemin nasıl kullanılacağına dair daha zor bir karar anlamına geliyor.",
    tag: "Strateji",
    date: "1 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "issizlik-artarken-ise-alim-neden-kolaylasmiyor",
    title: "İşsizlik Yüzde 8,4'e Çıkarken İşe Alım Neden Kolaylaşmıyor?",
    excerpt:
      "TÜİK'in 27 Ekim 2026'da açıkladığı Eylül verilerine göre işsizlik oranı 0,5 puan artışla yüzde 8,4'e, geniş tanımlı atıl işgücü oranı ise yüzde 31,2'ye çıktı. İşsizlik yükselirken İK departmanlarının 'doğru adayı bulamıyoruz' şikayetinin aynı hızda artması tesadüf değil; rakamın kendisi değil bileşimi değişiyor.",
    tag: "Strateji",
    date: "31 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "ortak-girisimde-fikri-mulkiyet-kime-ait",
    title: "Ortak Girişimde Birlikte Geliştirilen Fikri Mülkiyet Kime Ait?",
    excerpt:
      "İki şirket ortak bir girişim kurarken en çok kâr paylaşımı maddesi müzakere ediliyor, ama proje sırasında birlikte geliştirilen ürün, tasarım veya algoritmanın kime ait olacağı sözleşmede çoğu zaman hiç yazılmıyor. Türk hukukunda bu boşluğu dolduran ayrı bir kanun olmadığı için, konuşulmayan her madde kanunun tamamlayıcı hükümleriyle, taraflardan hiçbirinin planlamadığı bir sonuca bağlanıyor.",
    tag: "Hukuk ve Vergi",
    date: "30 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "ihracat-beklenti-endeksi-100-altina-indi",
    title:
      "İhracat Beklenti Endeksi 100'ün Altına İndi, İthalat Beklentisi Yükseldi: Çeyrek Bütçesi Hangi Veriye Göre Kurulmalı?",
    excerpt:
      "Ticaret Bakanlığı'nın 8 Ekim 2026'da açıkladığı Dış Ticaret Beklenti Anketi'nde İhracat Beklenti Endeksi 4,6 puan düşüşle 96,9'a inip kötümser bölgeye geçerken, İthalat Beklenti Endeksi 12,7 puan artışla 115,4'e çıktı. 1.228 firmanın verdiği bu çelişkili cevap, dördüncü çeyrek bütçesini yalnızca geçmiş ayın ihracat rakamına bakarak kuran şirketler için gözden kaçan bir sinyal taşıyor.",
    tag: "Strateji",
    date: "29 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "hizli-checkin-toplanti-neden-15-dakika-surmuyor",
    title:
      "\"15 Dakikalık Hızlı Check-in\" Neden Hiçbir Zaman 15 Dakika Sürmüyor?",
    excerpt:
      "Takvime düşülen 'hızlı check-in, 15 dakika' davetleri neredeyse hiçbir zaman 15 dakikada kapanmıyor. LSE'nin bir raporuna göre kurumsal toplantıların yüzde 35'i verimsiz geçiyor ve bu tek başına ABD'de yılda 259 milyar dolarlık kayba denk geliyor. Sorun süre değil, gündemin ve karar noktasının belirsizliği.",
    tag: "Strateji",
    date: "28 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "kurulan-sirket-sayisi-artti-kapanis-orani-sabit-kaldi",
    title:
      "75.814 Yeni Şirket, Ama Kapanış Oranı Neden Aynı Hızla Düşmedi?",
    excerpt:
      "TOBB'un verilerine göre 2026'nın Ocak-Ağustos döneminde kurulan şirket sayısı yüzde 6,4 artışla 75.814'e çıktı, kapanan şirket sayısı ise yalnızca yüzde 1,1 azalarak 18.284'te kaldı. Kuruluş hızı ile hayatta kalma becerisi arasındaki bu makas, girişimcilik sürecinde gözden kaçan asıl riski gösteriyor.",
    tag: "Kurumsal Gelişim ve Değerleme",
    date: "27 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "sermaye-artirimi-suresi-2027ye-uzadi",
    title: "Sermaye Artırımında Son Tarih 2027'ye Uzadı: Rahatlamak mı, Ertelemek mi?",
    excerpt:
      "17 Ekim 2026'da Resmi Gazete'de yayımlanan tebliğle, Türk Ticaret Kanunu'nun geçici 15. maddesi kapsamındaki asgari sermaye artırımı süresi 31 Aralık 2026'dan 31 Aralık 2027'ye uzatıldı. Danışmanlık pratiğinde böyle süre uzatmalarının ortak bir sonucu var: ertelenen dosyalar genelde bir yıl sonra aynı telaşla masaya geri dönüyor.",
    tag: "Hukuk ve Vergi",
    date: "26 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "tuketici-sozlesmesi-cezasi-fahis-fiyati-gecti",
    title:
      "Ticaret Bakanlığı'nın Eylül Bilançosunda En Büyük Ceza Kalemi Fahiş Fiyat Değil",
    excerpt:
      "Ticaret Bakanlığı'nın 6 Ekim 2026'da açıkladığı dokuz aylık piyasa denetim bilançosunda fahiş fiyat cezası 399,5 milyon TL'de kalırken, tüketici sözleşmelerinden kesilen ceza 735,3 milyon TL'ye ulaştı. Fiyat etiketi her gün kontrol ediliyor, sözleşme metni ise genelde bir şikayet gelene kadar kimse tarafından yeniden okunmuyor.",
    tag: "Hukuk ve Vergi",
    date: "25 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "enflasyon-duzeltmesi-2026-2027-sart-aramiyor",
    title: "Enflasyon Düzeltmesi 2026'da Neden Artık Şart Aramıyor?",
    excerpt:
      "7571 sayılı Kanun'un VUK'a eklediği geçici 37. madde, 25 Aralık 2025'te yürürlüğe girdi ve 2025, 2026, 2027 hesap dönemlerinde enflasyon düzeltmesi şartları oluşsa da oluşmasa da uygulanmayacağını hükme bağladı. Şartların oluşup oluşmadığını bekleyen bir finans ekibi için artık sorulması gereken soru değişti.",
    tag: "Hukuk ve Vergi",
    date: "24 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "tcmb-faiz-indirdi-reel-kesim-guveni-dustu",
    title:
      "TCMB Faizi İndirdi, Reel Kesim Güveni Düştü: Hangisine Göre Plan Yapılır?",
    excerpt:
      "21 Ekim 2026'da Reel Kesim Güven Endeksi 1,4 puan gerilerken, ertesi gün TCMB politika faizini yüzde 37'den yüzde 36'ya indirdi. Aynı hafta yayımlanan bu iki haber, bir yatırım veya işe alım kararını tek bir göstergeye göre vermenin neden eksik bir okuma olduğunu gösteriyor.",
    tag: "Strateji",
    date: "23 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "kosgeb-yonetmeligi-kaldirildi-haberi-ne-anlama-geliyor",
    title:
      "KOSGEB'de \"Yönetmelik Kaldırıldı\" Haberi Neden Çoğu İşletmeyi Boşuna Korkuttu?",
    excerpt:
      "16 Ekim 2026'da Resmî Gazete'de yayımlanan üç maddelik düzenleme, 2003'ten kalma KOSGEB Destekleyiciler Yönetmeliği'ni kaldırdı. Haber hızla yayılırken kaldırılan metnin işletme hibeleriyle hiç ilgisi olmadığı gözden kaçtı; başlığın kendisi, altındaki metinden daha hızlı dolaşınca ortaya çıkan gerçek risk bu.",
    tag: "Devlet Destekleri",
    date: "22 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "halka-arz-esigi-2026-yuzde-50-artti",
    title: "Halka Arz Eşiği 2026'da Neden Yüzde 50 Arttı?",
    excerpt:
      "Sermaye Piyasası Kurulu, 31 Aralık 2025 tarihli kararıyla halka arz başvurusu için istenen asgari aktif büyüklüğü 2,4 milyar TL'den 3,6 milyar TL'ye, ciro eşiğini de 1,2 milyar TL'den 1,8 milyar TL'ye çıkardı. Üç yıl önce bu rakamlara göre kurulan bir büyüme planı, bugün aynı çizgide değil.",
    tag: "Kurumsal Gelişim ve Değerleme",
    date: "21 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "teknoloji-sirketi-satisinda-rekabet-kurulu-esigi-250-milyon-tl",
    title:
      "Teknoloji Şirketi Satışında Rekabet Kurulu Eşiği Neden Hâlâ 250 Milyon Lira?",
    excerpt:
      "Şubat 2026'da yürürlüğe giren tebliğ değişikliğiyle Rekabet Kurulu'nun genel bildirim eşiği dört kata çıktı, ama dijital platform, yazılım, fintek ve sağlık teknolojisi şirketleri için eşik 250 milyon TL'de sabit kaldı. Benzer büyüklükte iki şirketten biri izinsiz satılırken diğeri kurul onayı bekliyor.",
    tag: "Kurumsal Gelişim ve Değerleme",
    date: "20 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "sosyal-medyada-reklamdir-ibaresi-eksikse-ne-oluyor",
    title: "Sosyal Medyada \"Reklamdır\" İbaresi Eksikse Ne Oluyor?",
    excerpt:
      "Ticaret Bakanlığı Reklam Kurulu'nun ekim toplantısında reklam niteliği belirtilmeden paylaşım yapan 32 sosyal medya hesabı resen incelemeye alındı. Sorumluluk yalnızca içerik üreticisinde kalmıyor; markanın kampanya onay sürecindeki tek eksik kalem, dosyanın kurula gitmesine yetebiliyor.",
    tag: "Pazarlama ve Satış Geliştirme",
    date: "19 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "varlik-barisi-2026-erken-bildirim-farki",
    title: "Varlık Barışı 2026: Aynı Taahhüt, Bildirim Takvimine Göre Neden Farklı Vergi?",
    excerpt:
      "7582 sayılı Varlık Barışı düzenlemesinde yurt dışı varlığını beş yıllık bir araca bağlayıp 2026 içinde bildiren sıfır vergi öderken, aynı taahhüdü 2027'nin ilk yedi ayında yapan yüzde 0,5 ödüyor. Küçük görünen bu fark, büyük varlıklarda ciddi bir maliyete dönüşüyor.",
    tag: "Hukuk ve Vergi",
    date: "18 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "sozlesmede-fiyat-artis-maddesi-olmayinca-enflasyonu-kim-oder",
    title: "Sözleşmede Fiyat Artış Maddesi Yoksa Enflasyonu Kim Öder?",
    excerpt:
      "İki yıllık bakım ya da tedarik sözleşmesi sabit fiyatla imzalandığında, enflasyon dönemlerinde zararı genelde hizmeti veren taraf üstleniyor. Eskalasyon klozunun atladığı üç nokta: hangi endekse bağlanacağı, hangi eşikte devreye gireceği ve kim talep etmek zorunda olduğu.",
    tag: "Hukuk ve Vergi",
    date: "16 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "calisanin-e-postasini-acmadan-once-sorulmasi-gereken-uc-soru",
    title: "Çalışanın E-Postasını Açmadan Önce Sorulması Gereken Üç Soru",
    excerpt:
      "Kişisel Verileri Koruma Kurulu'nun Ekim ayında yürürlüğe giren ilke kararı, 'hesap şirkete ait, istediğimiz zaman bakarız' alışkanlığına son veriyor. Denetim öncesinde sorulması gereken üç soru, birçok şirketin personel el kitabındaki tek cümlelik ifadenin neden yetmediğini gösteriyor.",
    tag: "Hukuk ve Vergi",
    date: "15 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "tubitak-1501-altinci-proje-destek-orani",
    title: "TÜBİTAK 1501'de Altıncı Proje Eşiği: Destek Oranı Ne Zaman Düşüyor?",
    excerpt:
      "TÜBİTAK'ın 1501 Sanayi Ar-Ge Destekleme Programı'nda ilk 5 desteklenen proje %75 oranla destekleniyor, ama 1 Ocak 2020'den sonraki sözleşmeler sayılınca 6. projeden itibaren oran %60'a düşüyor. Düzenli başvuru yapan firmalar bu eşiği genelde bütçe planlamasına yansıtmıyor.",
    tag: "Devlet Destekleri",
    date: "14 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "kosgeb-girisimci-destegi-neden-bir-yaris",
    title: "KOSGEB Girişimci Destek Programı Aslında Bir Yarış",
    excerpt:
      "KOSGEB'in yeniden yapılandırdığı Girişimci Destek Programı'nda iş geliştirme desteği başvuranın hakkı değil, sıralamanın ödülü. Başvurular arasından önce ülke genelinde ilk 1.000, sonra ilk 500 proje seçiliyor; iyi bir iş planı bile o dönem kimlerle yarıştığına göre desteksiz kalabiliyor.",
    tag: "Devlet Destekleri",
    date: "13 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "asgari-ucret-senaryolari-butceye-maliyeti",
    title: "2027 Asgari Ücret Senaryoları Arasındaki Fark Bütçeye Ne Kadar Yansıyor",
    excerpt:
      "2027 asgari ücreti için masada üç senaryo var: yüzde 20, 25 ve 30 artış. En düşük ve en yüksek senaryo arasındaki fark çalışan başına aylık 2.807 TL, elli kişilik bir ekipte yıllık 1,6 milyon TL'yi aşıyor. Komisyon kararı Aralık sonunda açıklanacak, ama bütçeler şimdiden kuruluyor.",
    tag: "Strateji",
    date: "12 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "ihracat-rekoru-gorunmeyen-ikinci-tablo",
    title: "Eylül İhracat Rekorunun Göstermediği İkinci Tablo",
    excerpt:
      "Eylül ihracatı 25,98 milyar dolarla Cumhuriyet tarihinin en yüksek ikinci aylık rakamına ulaştı, dış ticaret açığı yüzde 24,8 daraldı. Ama aynı hafta birçok ihracatçının masasında konuşulan konu bu rakam değil, kısa vadeli finansmanın maliyetiydi.",
    tag: "Görüş",
    date: "11 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "franchise-vermeden-once-atlanan-sart",
    title: "Franchise Vermeye Hazır Mısınız? Genelde Atlanan Tek Şart",
    excerpt:
      "Danışmanlık sürecine gelen marka sahiplerinin çoğu, franchise vermenin üç ön şartından ikisini (kanıtlanmış kârlılık ve tescilli marka) kendiliğinden tamamlamış oluyor. Sistemin asıl omurgası olan operasyon el kitabı ise genelde en sona bırakılıyor; sonuç, aynı tabela altında birbirinden farklı çalışan şubeler.",
    tag: "Strateji",
    date: "10 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "kosgeb-isletme-karnesi-banka-gorusmesi",
    title: "Bankaya Gitmeden Önce Şirketinizin Karnesini Siz Görün",
    excerpt:
      "KOSGEB, Gelir İdaresi, SGK, Ticaret Bakanlığı ve TÜRKPATENT kayıtlarından ürettiği İşletme Değerlendirme Raporu'nu 2021-2025 verileriyle güncelledi. Bir şirketin satış, istihdam, Ar-Ge ve ihracat başlıklarında sektör ortalamasına göre nerede durduğunu gösteren bu resmi karne, banka ya da yatırımcı masasına oturmadan önce 120 TL'ye görülebiliyor.",
    tag: "Kurumsal Gelişim",
    date: "9 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "butce-toplantisinda-konusulmayan-soru",
    title: "Bütçe Toplantısında Hiç Sorulmayan Tek Soru",
    excerpt:
      "Ekim ayı geldiğinde orta ölçekli pek çok şirkette aynı sahne tekrarlanır: gelecek yılın hedefi bir saatlik toplantıda belirlenir ama geçen yılki hedefe neden ulaşılamadığı hiç konuşulmaz. Bütçe dönemini her yıl aynı yorgunlukla geçiren şirketlerin asıl sorunu rakamda değil, bu konuşulmayan soruda.",
    tag: "Strateji",
    date: "7 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "tcmb-kobi-kredi-buyume-sinirinin-gevsetilmesi",
    title:
      "TCMB KOBİ Kredi Sınırını Gevşetti: Bankanın \"Kotamız Doldu\" Cevabı Ne Zaman Değişir?",
    excerpt:
      "TCMB, 1 Ekim 2026'da zorunlu karşılık düzenlemesi üzerinden uyguladığı KOBİ kredisi büyüme sınırını yüzde 4,5'ten yüzde 5'e çıkardı. Aynı oran Mayıs'ta tam tersi yönde indirilmişti. Bu gidip gelen tavanın asıl önemi, bir kredi başvurusunun hangi ayda yapıldığında.",
    tag: "Strateji",
    date: "6 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "eylul-enflasyonu-ovp-hedefi-farki",
    title:
      "Eylül Enflasyonu Yüzde 29,73'e Geriledi: OVP Hedefiyle Arada Kalan 1,33 Puan Neyi Değiştiriyor?",
    excerpt:
      "TÜİK'in 5 Ekim'de açıkladığı verilere göre yıllık enflasyon Eylül'de yüzde 29,73'e geriledi, aylık artış yüzde 1,84 oldu. Orta Vadeli Program'ın güncellenmiş yüzde 28,4 hedefiyle arasındaki fark ve üretici-tüketici fiyatları arasındaki ayrışma, Q4 bütçe varsayımlarının gözden geçirilmesi gerektiğini gösteriyor.",
    tag: "Strateji",
    date: "5 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "fon-krizinin-likidite-dersi",
    title: "Fon Piyasasındaki Güven Krizi Şirketlere Ne Anlatıyor?",
    excerpt:
      "Fon piyasasından 400 milyar TL'yi aşan bir çıkış yaşandı, yedi portföy yönetim şirketinden beşinin fonu halen kapalı. Krizin asıl dersi getiriyle ilgili değil: işletmelerin 'nakit benzeri' dediği her enstrümanın aslında farklı bir likidite riski taşıması.",
    tag: "Strateji",
    date: "4 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "pazara-giris-projesi-hazirlama-destegi-983843-tl",
    title:
      "Pazara Giriş Projesi Hazırlama Desteği: 983.843 TL'nin Arkasındaki Üç Şart",
    excerpt:
      "Ticaret Bakanlığı'nın 26 Eylül 2026'da güncellediği Pazara Giriş Projesi Hazırlama Desteği, danışmanlık ve rapor giderlerinin yüzde 50'sini, proje başına 983.843 TL'ye kadar karşılıyor. Rakam cazip görünse de üç ayrıntı, çoğu başvuruyu baştan yanlış kurguluyor.",
    tag: "Devlet Destekleri",
    date: "3 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "teklif-sonrasi-takip-sureci",
    title: "Teklif Sonrası Sessizlik: Satış Sürecinin Yönetilmeyen Kısmı",
    excerpt:
      "Bir teklifin kaybedilme sebebi çoğu zaman fiyat değil, gönderildikten sonraki takibin bir kişinin hafızasına bırakılması. Danışmanlık pratiğinde görülen üç aşamalı takip planı, bu sessiz süreci şansa değil sisteme bağlıyor.",
    tag: "Strateji",
    date: "2 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "arge-muhendisi-maasinin-vergi-kalemi",
    title: "Bir Ar-Ge Mühendisinin Maaşındaki Vergi Kalemi Kime Ait?",
    excerpt:
      "Brüt 90.000 TL maaşlı bir Ar-Ge mühendisi için aylık gelir vergisi örnek hesapta 15.300 TL çıkıyor, Ar-Ge Merkezi belgesiyle bunun 13.770 TL'si terkin ediliyor. Tek bir belgenin bordroya etkisi.",
    tag: "Devlet Destekleri",
    date: "1 Ekim 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "e-ihracat-destek-limitleri-depo-kira-destegi-kalkti",
    title:
      "E-İhracat Destek Limitleri Yüzde 29,28 Arttı, Ama Bir Kalem Tamamen Kalktı",
    excerpt:
      "Ticaret Bakanlığı, 22 Eylül 2026'da e-ihracat destek genelgesini güncelledi: üst limitler yüzde 29,28 arttı, hedef ülke listesi 35'e çıktı. Ama aynı güncellemeyle yurt dışı depo kira desteği yürürlükten kalktı; manşeti okuyup ayrıntıyı atlayan başvurular eksik bütçeyle yola çıkabilir.",
    tag: "Devlet Destekleri",
    date: "30 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "kosgeb-kuresel-rekabetcilik-destek-programi-kriterleri",
    title:
      "KOSGEB Küresel Rekabetçilik Destek Programı: 75 Milyon TL Kredi Kimin İşine Yarar?",
    excerpt:
      "KOSGEB'in 7-30 Eylül 2026 arasında başvuru alan Küresel Rekabetçilik Destek Programı, hızlı büyüyen KOBİ'lere 30-75 milyon TL kredi ve 20 puanlık geri ödemesiz finansman desteği sunuyor. Ama üç şart, çoğu başvuruyu daha ilk elemede eliyor; asıl mesele rakamlar değil, kimin gerçekten kapsamda olduğu.",
    tag: "Devlet Destekleri",
    date: "29 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "spk-pay-geri-alim-ust-siniri-kalkti",
    title: "SPK Pay Geri Alımlarında Üst Sınırı Neden Kaldırdı?",
    excerpt:
      "Sermaye Piyasası Kurulu, 22 Eylül 2026'da aldığı kararla borsada işlem gören şirketlerin pay geri alımlarındaki toplam bedel üst sınırını tamamen kaldırdı. Karar teknik görünse de, halka açılmaya hazırlanan her büyüme aşamasındaki şirketin cevaplaması gereken bir soruyu gündeme getiriyor: sermaye ne zaman büyümeye, ne zaman kendine yatırılır?",
    tag: "Kurumsal Gelişim ve Değerleme",
    date: "28 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "elli-elli-ortaklikta-kilitlenme-riski",
    title:
      "Yüzde 50-Yüzde 50 Ortaklıkta Kilitlenme (Deadlock) Riski: Sözleşmede En Çok Unutulan Madde",
    excerpt:
      "İki ortağın eşit hisseye sahip olduğu ortak girişimlerde, kritik bir kararda taraflar anlaşamazsa şirket fiilen yönetilemez hâle gelebiliyor. Kilitlenme (deadlock) mekanizması, sözleşmenin kuruluş aşamasında eklenmesi gereken, ama en sık gözden kaçan maddelerden biri.",
    tag: "Hukuk ve Vergi",
    date: "27 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "reeskont-kredisinde-net-ihracatci-sarti-kalkti",
    title:
      "İhracat Reeskont Kredisinde 'Net İhracatçı' Şartı Kalktı: Kim Şimdi Başvurabilir?",
    excerpt:
      "5 Eylül 2026'da yürürlüğe giren düzenlemeyle reeskont kredisi 'net ihracatçı' tanımından 'ihracatçı skoru' sistemine geçti; firma başına günlük limit 45 milyon TL'den 60 milyon TL'ye, toplam günlük limit 300 milyon TL'den 5 milyar TL'ye çıktı. Yıllar önce bu şarttan reddedilip bir daha hiç bakmayan firmalar için asıl mesele, o reddin bugün hâlâ geçerli olup olmadığı.",
    tag: "Devlet Destekleri",
    date: "26 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "orta-vadeli-programda-enflasyon-hedefi-revizyonu",
    title:
      "Orta Vadeli Program'da Enflasyon Hedefi Bir Yılda Nasıl Yüzde 16'dan Yüzde 28,4'e Çıktı?",
    excerpt:
      "6 Eylül'de yayımlanan 2027-2029 Orta Vadeli Programı, bir önceki programın 2026 için verdiği yüzde 16 enflasyon hedefini yüzde 28,4'e revize etti. Bu belgeye göre bütçe kuran şirketler için asıl ders, resmi hedefin kendisi değil, hedefin bir yılda nasıl neredeyse iki katına çıkabildiği.",
    tag: "Strateji",
    date: "25 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "sunum-hazirlayalim-karari-ertelemenin-kibar-yolu",
    title: "'Bir Sunum Hazırlayalım': Kararı Ertelemenin En Kibar Yolu",
    excerpt:
      "Bir şirkette bütçe kararı, bir haftalık 34 slaytlık sunum hazırlığından sonra ilk altı slaytın ardından üç cümlelik bir cevapla alındı. 'Buna bir sunum hazırlayalım' cümlesinin çoğu zaman gizlediği şey bilgi eksikliği değil, kararı erteleme isteği.",
    tag: "Görüş",
    date: "24 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "yapay-zeka-yatirimi-istihdam-plani-farki",
    title:
      "Girişimciler Yapay Zekaya Yüzde 82 Yatırım Yapıyor, İşe Almaya Yüzde 34: Aradaki Fark Ne Anlatıyor?",
    excerpt:
      "EY Girişimcilik Barometresi 2026'ya göre girişimcilerin yüzde 82'si yapay zeka ve makine öğrenimini iş süreçlerine entegre etmiş durumda; aynı raporda tam zamanlı istihdam planlayan girişimci oranı ise yüzde 44'ten yüzde 34'e gerilemiş. İki eğri arasındaki fark, organizasyon tasarımı için görmezden gelinmemesi gereken bir sinyal.",
    tag: "Strateji",
    date: "23 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "satin-almada-kodun-fikri-mulkiyeti-kimde",
    title: "Satın Alınan Şirketin Yazılımı, Hukuken Kime Ait?",
    excerpt:
      "Bir yazılım şirketinin satışı, durum tespiti sürecinde tek bir eksik belgeyle üç ay ertelendi: çekirdek algoritmayı yazan kurucu ortak ayrılırken hisse devri yapılmış ama fikri mülkiyet devir sözleşmesi hiç imzalanmamıştı. Kullanmak, hukuken sahibi olmak anlamına gelmiyor.",
    tag: "Hukuk ve Vergi",
    date: "22 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "arge-merkezinden-vazgecmenin-3-yanlis-gerekcesi",
    title:
      "Ar-Ge Merkezi'nden Vazgeçmenin En Sık Görülen 3 Yanlış Gerekçesi",
    excerpt:
      "15 tam zaman eşdeğer Ar-Ge personeline ulaşan birçok imalat ve mühendislik firması, Ar-Ge Merkezi başvurusunu üç yanlış gerekçeyle rafa kaldırıyor: 'sadece teknopark için', 'süreç aylarca sürer', 'bu ölçek için değil'. Üçü de mevzuata uymuyor; karşılığında yüzde 95'e varan stopaj teşviki ve SGK prim desteği masada duruyor.",
    tag: "Devlet Destekleri",
    date: "21 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "bigg-yatirim-programi-45-milyon-tl-degerleme",
    title:
      "TÜBİTAK BiGG'den Yatırım Alan Girişimin Değeri Aslında Kaç TL?",
    excerpt:
      "TÜBİTAK BiGG Yatırım Programı'nın 2026 ikinci çağrısında iki farklı yatırım rakamı var: yüzde 3 hisse karşılığında 1.350.000 TL, yüzde 5 hisse karşılığında 2.250.000 TL. İkisini de yüzdesine bölünce aynı sonuç çıkıyor: 45 milyon TL. Başvuru öncesi bu örtük değerlemenin ne anlama geldiğini bilmek gerekiyor.",
    tag: "Kurumsal Gelişim ve Değerleme",
    date: "20 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "kosgeb-imalat-kredisi-tedarikci-kobiye-guvence",
    title:
      "KOSGEB'in İmalat Kredisini 150 Milyon TL'ye Çıkarması Aslında Kimi İlgilendiriyor?",
    excerpt:
      "KOSGEB, 28 Ağustos'ta İstihdamı Koruma Destek Programı'nı büyük imalat işletmelerini de kapsayacak şekilde genişletti; üst limit 50 milyon TL'den 150 milyon TL'ye çıktı. Haberin gerçek muhatabı çoğu zaman krediyi alan büyük firma değil, ona sipariş bağlı küçük tedarikçidir.",
    tag: "Devlet Destekleri",
    date: "19 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "tam-tasdik-esiginde-500-bin-1-milyon-tl-siniri",
    title:
      "Tam Tasdik Eşiğinde 500 Bin - 1 Milyon TL Sınırı: Şirketiniz Farkında mı?",
    excerpt:
      "2026'dan itibaren bir şirketin beyannamesindeki tek bir istisna/indirim kalemi 500.000 TL'yi, toplamı ise 1.000.000 TL'yi aştığında YMM tasdik raporu zorunlu hale geliyor. Süresinde imzalanmış bir tam tasdik sözleşmesi yoksa, her kalem için ayrı ayrı sınırlı tasdik raporu almak gerekiyor; bu eşiği yıl ortasında fark etmek zaman ve maliyet kaybına yol açıyor.",
    tag: "Hukuk ve Vergi",
    date: "18 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "faizin-dusecegi-varsayimiyla-kurulan-buyume-plani",
    title:
      "Merkez Bankası Faizi Beşinci Kez Sabit Tuttu: Büyüme Planınız Hâlâ Ayakta mı?",
    excerpt:
      "TCMB, 10 Eylül'de politika faizini yüzde 37'de sabit tutarak ocaktaki indirimden bu yana üst üste beşinci kez değişikliğe gitmedi. Yılın başında 'faiz kademeli düşecek' varsayımıyla hazırlanan birçok yatırım bütçesi, sekiz ay sonra hâlâ aynı finansman maliyetiyle karşı karşıya.",
    tag: "Görüş",
    date: "17 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "satin-almada-devralinan-eski-iscilik-borclari",
    title:
      "Bir Şirket Satın Aldığınızda, Onun Geçmiş İşçilik Borçlarını da Devralır Mısınız?",
    excerpt:
      "Bir lojistik firması satın aldığı bir depolama şirketinin eski çalışanlarından açılan bir davayla üç ay sonra karşılaştı; dava hem eski hem yeni sahibine yöneltilmişti. Türk Ticaret Kanunu m.178, devralanı işçinin devirden önce doğmuş alacaklarından da sorumlu tutuyor; bu risk bilançoda değil, personel dosyalarında saklı.",
    tag: "Hukuk ve Vergi",
    date: "16 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "e-ticaret-hacmi-buyurken-kobiler-nerede",
    title: "E-Ticaret Hacmi 4,5 Trilyon TL'yi Geçti: Bu Büyümenin Neresindesiniz?",
    excerpt:
      "Ticaret Bakanı Ömer Bolat, E-Ticaret ve Perakende Zirvesi'nde Türkiye'nin e-ticaret hacminin 2025'te 4,5 trilyon TL'ye ulaştığını, e-ticaret yapan işletme sayısının 634 bine çıktığını açıkladı. Rakamlar toplamı gösteriyor ama dağılımı göstermiyor; asıl soru pazara girip girmemek değil, temel altyapıyı kurup kurmadığınız.",
    tag: "Strateji",
    date: "16 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "tavsiye-programiyla-gelen-numaraya-reklam-smsi",
    title:
      "Tavsiye Programıyla Gelen Numaraya Reklam SMS'i Göndermenin Bedeli: 1 Milyon TL",
    excerpt:
      "Kişisel Verileri Koruma Kurulu'nun Ağustos 2026 tarihli kararına göre bir şirket, 'marka elçisi' tavsiye programı üzerinden edindiği bir telefon numarasına açık rıza almadan reklam SMS'i gönderip arama yaptığı için 1 milyon TL idari para cezası aldı. Tavsiye/referans programı ya da üçüncü taraf listesiyle pazarlama yapan işletmeler için sürecin her adımı aynı riski taşıyor.",
    tag: "Hukuk ve Vergi",
    date: "15 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "tazminatsiz-fesihte-6-is-gunluk-hak-dusurucu-sure",
    title:
      "Tazminatsız Fesih Hakkı Neden Genelde Kaçırılıyor? 6 İş Günlük Süre",
    excerpt:
      "İş Kanunu m.26'daki hak düşürücü süre, bir çalışanın ahlak ve iyiniyet kurallarına aykırı davranışını işverenin öğrendiği günden başlıyor ve yalnızca 6 iş günü sürüyor. Soruşturma, üst onayı ve hukuk görüşü derken bu süreyi kaçıran işverenler, kesin ve belgeli bir olayda bile kıdem ve ihbar tazminatı ödemek zorunda kalıyor.",
    tag: "Hukuk ve Vergi",
    date: "14 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "sosyal-medyada-satisin-vergi-radarina-girmesi",
    title:
      "Sosyal Medyada Satış Yapmak Artık Neden Eskisi Kadar 'Gayri Resmi' Değil?",
    excerpt:
      "5 Eylül 2026'da yayımlanan 595 Sıra No'lu Vergi Usul Kanunu Genel Tebliği, dijital ortamdaki bildirim yükümlülüğünü sosyal ağ sağlayıcılarına ve ilan yayınlayan yer sağlayıcılarına kadar genişletti. Instagram vitrinleri ve sosyal medya üzerinden satış yapan küçük işletmeler için hacimden bağımsız yeni bir takip dönemi başlıyor.",
    tag: "Hukuk ve Vergi",
    date: "13 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "satis-tek-kisinin-hafizasinda-kalinca",
    title:
      "Satış Müdürü İzne Çıkınca Şirket Neden Amneziye Giriyor?",
    excerpt:
      "Bir tekstil firmasında satış müdürü iki haftalık izne çıktığında, hangi müşteriye son teklifin ne zaman gönderildiğini kimse hatırlamıyor. Satışın yazılı bir stratejiye değil tek bir kişinin hafızasına bağlı kalması, KOBİ'lerde büyümeyi frenleyen görünmez risklerden biri.",
    tag: "Strateji",
    date: "12 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "imalat-pmi-toparlanma-mi-yavaslayan-daralma-mi",
    title:
      "PMI Üçüncü Ayın En Yüksek Seviyesinde: Bu Gerçekten Toparlanma mı?",
    excerpt:
      "İSO Türkiye İmalat PMI ağustosta 48,1'e çıkarak manşetlerde 'toparlanma işareti' olarak yer aldı. Ama endeks hâlâ 50 eşiğinin altında, yeni siparişler üçüncü ay üst üste geriliyor ve girdi maliyeti enflasyonu son üç ayın zirvesinde. Rakamı manşetten değil, alt kalemlerden okumak gerekiyor.",
    tag: "Görüş",
    date: "11 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "yeni-tesvik-belgesinde-100-milyon-1-milyar-esigi",
    title:
      "Yeni Finansman Belgesi Duyuruldu: KOBİ mi, Büyük Yatırımcı mı İçin?",
    excerpt:
      "3 Eylül 2026'da Sanayi ve Teknoloji Bakanlığı, yatırım teşvik belgesi sahipleri için Öncelikli Finansman Belgesi ve Teknik ve Stratejik Öncelik Belgesi'ni yürürlüğe koydu. Asgari yatırım tutarları 100 milyon TL ve 1 milyar TL; küçük ve orta ölçekli işletmeler için asıl kapı hâlâ başka yerde duruyor.",
    tag: "Görüş",
    date: "10 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "kurumsal-kulturde-77-37-farki",
    title: "Yöneticilerin Yüzde 77'si, Çalışanların Yüzde 37'si: Kültür Aynı Şirkette Neden Bu Kadar Farklı Görünüyor?",
    excerpt:
      "DHR Global'in 2026 Workforce Trends Raporu'na göre yöneticilerin yüzde 77'si şirket kültürünü çok önemli buluyor, giriş seviyesi çalışanların sadece yüzde 37'si aynı fikirde. Aradaki fark bir algı hatası değil, kültürün büyürken katman katman kaybolmasının sonucu.",
    tag: "Görüş",
    date: "9 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "doviz-donusum-destegindeki-sessiz-degisiklik",
    title:
      "1 Ekim'e İki Ay Kala: Döviz Dönüşüm Desteğinde Taahhütten Pozisyona Geçiş",
    excerpt:
      "1 Ağustos 2026'da yayımlanan 2026/11 sayılı Tebliğ, ihracatçıların yıllardır verdiği 'döviz almama taahhüdü'nü kaldırıp 'döviz pozisyonu esası'na geçti. Aynı ayda dış ticaret açığı yüzde 22,3 büyürken, 1 Ekim'de fiilen başlayacak yeni sistem ihracatçı firmaların hazine süreçlerini doğrudan etkiliyor.",
    tag: "Strateji",
    date: "8 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "bagimsiz-denetim-esiginde-gozden-kacan-iki-kural",
    title:
      "Bağımsız Denetim Eşiği Yükseldi: Rahatlamak İçin Neden Erken?",
    excerpt:
      "17 Mart 2026'da aktif toplamı ve ciro eşikleri belirgin biçimde yükseltildi, birçok şirket kapsam dışına çıkacağını düşündü. Ama kapsamdan çıkış tek bir yılın rakamına değil, art arda iki hesap dönemine göre belirleniyor ve grup şirketlerinde konsolide büyüklük hâlâ sürpriz yapabiliyor.",
    tag: "Görüş",
    date: "7 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "ortaklik-ayriliginda-hangi-sirket-degeri-gecerli",
    title:
      "İki Ortak Ayrılıyor, İki Farklı Şirket Değeri Ortaya Çıkıyor: Hangisi Geçerli?",
    excerpt:
      "Ortaklık ayrılıklarını bozan şey genelde para değil, aynı şirket için kullanılan iki farklı hesaplama yöntemi. Ayrılan ortak kuruluş yılındaki emeğe bakar, kalan ortak bugünkü bilançoya; ikisi de kendi açısından haklıdır, ikisi de nesnel değildir. Bağımsız bir değerleme, tartışmayı duygudan çıkarıp rakama taşıyan tek şey.",
    tag: "Strateji",
    date: "6 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "musteri-verisi-yurt-disi-sunucuya-giden-kobi",
    title:
      "Kargo Firmasına, E-posta Programına, Muhasebe Yazılımına: Müşteri Verisi Kaç Şirkete Gidiyor?",
    excerpt:
      "Bir KOBİ'nin müşteri listesi tek bir yerde durmuyor artık: kargo firması, yurt dışı sunuculu e-posta pazarlama aracı, bulut muhasebe programı, CRM... Her biri ayrı bir veri aktarımı ve KVKK'nın veri güvenliği yükümlülüğü kapsamına giriyor. Şirket büyüdükçe bu zincir uzuyor, ama envanteri çıkaran çoğu zaman kimse olmuyor.",
    tag: "Görüş",
    date: "5 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "imalat-finansman-paketinde-istihdam-sarti",
    title:
      "250 Milyar TL'lik İmalat Finansman Paketinde Görünmeyen Şart: İstihdam Taahhüdü",
    excerpt:
      "1 Eylül'de başvuruları açılan İmalat Sanayi Finansman Desteği'nde 12 puanlık faiz avantajının koşulu, işletmenin 2026'nın ikinci yarısında ilk yarıdaki istihdam seviyesini koruması. Düşük faiz cazip görünse de, kredi aslında altı aylık bir işgücü taahhüdü; herkes için aynı anlama gelmiyor.",
    tag: "Strateji",
    date: "4 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "tescilsiz-markanin-buyudukce-artan-riski",
    title: "Markanız Büyüdükçe, Tescilsiz Kalmanın Riski de Büyüyor",
    excerpt:
      "Türk hukukunda marka koruması kullanımdan değil tescilden doğuyor. Bir işletme ne kadar tanınır hale gelirse, markasının başkası tarafından fark edilip erken tescil ettirilme riski de o kadar artıyor: küçükken kimse bakmıyor, büyüyünce herkes bakıyor.",
    tag: "Görüş",
    date: "4 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "satin-almada-sozlesmedeki-gizli-madde-kontrol-degisikligi",
    title:
      "Şirketi Satın Aldınız, Ertesi Gün En Büyük Müşteriniz Gitti: Sözleşmedeki Görünmeyen Madde",
    excerpt:
      "Kontrol değişikliği (change of control) maddesi, bir şirketin ortaklık yapısı değiştiği anda karşı tarafa sözleşmeyi tek taraflı fesih hakkı tanıyabiliyor. Bilanço satın almadan önce satır satır incelenir; sözleşmelerin ek maddeleri genelde son sıraya bırakılıyor. Oysa fiyatı asıl belirleyen çoğu zaman orada saklı.",
    tag: "Görüş",
    date: "4 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "indirim-ilanlarinda-10-gunluk-referans-fiyat-kurali",
    title:
      "Sonbahar Kampanyası Hazırlayan İşletmelerin Gözden Kaçırdığı Kural: 10 Günlük Referans Fiyat",
    excerpt:
      "Ticaret Bakanlığı'nın 1 Ağustos 2026'da yürürlüğe giren yönetmelik değişikliğiyle, bir ürüne 'indirim' etiketi konabilmesi için referans fiyatın kampanya öncesi son 10 günün en düşük fiyatı olması zorunlu. Sonbahar kampanya sezonuna hazırlanan işletmelerin bu kuralı fark etmeden ihlal ettiği üç tipik hata.",
    tag: "Hukuk ve Vergi",
    date: "3 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "satin-almada-ihmal-edilen-entegrasyon-kultur",
    title:
      "Santander, TSB'yi Satın Aldı: Mahkemelik Olan Şey Bilanço Değil, Çalışma Şekliydi",
    excerpt:
      "Santander, TSB'yi 2,9 milyar sterline satın aldıktan kısa süre sonra 5.000 çalışana daha önce hiç olmayan bir kural bildirdi: haftada üç gün ofis zorunluluğu. Şimdi sendika konuyu İş Mahkemesi'ne taşıyor. Birleşme ve devralmalarda en pahalıya patlayan ihmal genelde bilanço değil, kültür.",
    tag: "Görüş",
    date: "2 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "e-ihracat-zirvesi-alici-artik-insan-degilse",
    title:
      "1 Milyar Dolarlık Zirve: E-İhracatta Asıl Soru Pazar Yeri Değil, Alıcının Kim Olduğu",
    excerpt:
      "3-5 Eylül'de İstanbul'da düzenlenen Küresel E-İhracat Zirvesi'nde bu yıl da 1 milyar doların üzerinde işlem hacmi bekleniyor; gündemde artık yapay zeka ajanlarının ticaretteki rolü var. KOBİ'lerin sorması gereken soru değişiyor: ürün sayfası bir insanı ikna edecek şekilde yazılmışsa, aynı sayfa bir alışveriş ajanını da ikna edebilir mi?",
    tag: "Görüş",
    date: "2 Eylül 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "faiz-indirimi-basladi-buyume-plani-hazir-mi",
    title: "Faiz İndirimi Başladı: Asıl Soru Kimin Büyüme Planı Hazır?",
    excerpt:
      "TCMB piyasayı yeniden yüzde 37'den fonlamaya başladı, kamu bankaları ticari kredi faizini pazartesiden itibaren 2-3 puan indiriyor. İki yıllık sıkı para politikasının ardından KOBİ'ler için asıl soru faizin ne kadar düştüğü değil, düşünce elde hazır bir büyüme planı olup olmadığı.",
    tag: "Strateji",
    date: "31 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "dort-gunluk-mesai-haftasi-kobiler-icin-gercek-soru",
    title:
      "Dört Günlük Mesai Tartışması: KOBİ'ler İçin Asıl Soru Ne?",
    excerpt:
      "Orta Vadeli Program'da geçen bir cümle 'Türkiye dört günlük mesaiye geçiyor' başlıklarına dönüştü, oysa kapsam ve tarih henüz netleşmedi. Polonya ve İngiltere örnekleri, İş Kanunu'ndaki iki farklı model ve KOBİ'lerin tartışmadan önce cevaplaması gereken gerçek soru.",
    tag: "Görüş",
    date: "31 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "roman-uzay-teleskobu-derinlik-mi-genislik-mi-buyume-dersi",
    title:
      "Roman Uzay Teleskobu Fırlatıldı: Derinlik mi, Genişlik mi? Büyümede Doğru Soru Hangisi?",
    excerpt:
      "30 Ağustos 2026'da fırlatılan Roman Uzay Teleskobu, Hubble'dan en az 100 kat geniş bir alanı, 1000 kat daha hızlı tarayacak; üstelik aynı netlikte. Adını taşıdığı Nancy Grace Roman'ın hikayesiyle birlikte, şirketler için niş derinlik ile pazar genişliği arasındaki klasik ikilemi yeniden düşündüren bir örnek.",
    tag: "Strateji",
    date: "31 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "cotton-candy-uzum-ve-cuties-mandalinanin-markalasma-dersi",
    title:
      "Aynı Üzüme İki Kat Fiyat: Cotton Candy Üzüm ve Cuties Mandalinanın Markalaşma Dersi",
    excerpt:
      "Sekiz yıllık bir çaprazlama çalışmasıyla geliştirilen Cotton Candy üzüm, sıradan üzümün iki katı fiyata satılıp ABD'de 129 milyon dolarlık satışa ulaştı. Mandalinaya 'Cuties' adı verilince insanlar markette meyveyi değil markayı istemeye başladı. Emtia sanılan ürünlerde bile markalaşmanın ne kadar güçlü bir fiyat aracı olduğunu gösteren iki hikaye.",
    tag: "Strateji",
    date: "30 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "aile-sirketinde-eksik-kalan-yazili-kural",
    title: "Aile Şirketinde Eksik Kalan Yazılı Kural: Aile Anayasası",
    excerpt:
      "PwC'ye göre aile şirketlerinin yalnızca yüzde 33'ü ikinci nesle sağlıklı geçebiliyor; Türkiye'de ortaklığın giderilmesi davaları 2014-2021 arasında iki kattan fazla arttı. Aradaki fark genelde tek bir belge: aile anayasası.",
    tag: "Strateji",
    date: "29 Ağustos 2026",
    readTime: "3 Dakika",
  },
  {
    slug: "ilk-girisim-battiginda-silikon-vadisi-farki",
    title:
      "İlk Girişim Battığında: Silikon Vadisi'nin Bakışı Türkiye'dekinden Neden Farklı",
    excerpt:
      "Evan Williams'ın Twitter'dan önce Odeo'yu, Travis Kalanick'in Uber'den önce Scour'u batırdığı çoğu zaman unutuluyor. Silikon Vadisi'nde 'battı' bir CV maddesiyken, Türkiye'de hâlâ bir stigma. Bu fark, yatırımcı-girişimci ilişkisini nasıl şekillendiriyor?",
    tag: "Görüş",
    date: "29 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "bridgestonun-18-yillik-lastik-sabrinin-dersi",
    title: "18 Yıllık Ar-Ge, Saatte 20 Kilometre: Bridgestone'un Sabır Dersi",
    excerpt:
      "Bridgestone'un patlamayan lastiği 18 yıllık geliştirmenin ardından Japonya'da küçük bir dağ köyünde, saatte 20 kilometre hız sınırıyla trafiğe çıktı. Büyük bir teknolojiyi en riskli değil en güvenli yerde test etmenin stratejik dersi.",
    tag: "Strateji",
    date: "28 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "ise-alim-sureclerinde-hayalet-olmak",
    title: "İşe Alımda \"Hayalet\" Olmak: Artık İki Taraf da Birbirini Suçluyor",
    excerpt:
      "İşe alınmayan adayların şirket tarafından hiç geri dönüş almama oranı 2026'da %53'e çıktı. Adayların %32'si şirketi, işverenlerin çoğu adayı suçluyor. KOBİ ölçeğinde bu sessizliğin faturası itibar üzerinden ödeniyor.",
    tag: "Görüş",
    date: "27 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "turkiyenin-yapay-zeka-plani-kobiler-icin-ne-anlama-geliyor",
    title: "Türkiye'nin Yapay Zeka Planı Açıklandı: KOBİ Sahipleri İçin Gerçek Anlamı Ne?",
    excerpt:
      "Resmî Gazete'de yayımlanan 2026-2030 Yapay Zeka Eylem Planı'nı gören bir müşterim beni aradı: \"Bizim gibi küçük bir firma için bir anlamı var mı?\" Dürüst cevabım: şu an için doğrudan değil, ama yakından takip etmeye değer.",
    tag: "Strateji",
    date: "24 Ağustos 2026",
    readTime: "3 Dakika",
  },
  {
    slug: "sgk-borc-yapilandirmasinda-son-hafta",
    title: "SGK Borç Yapılandırması Kapandı: Fırsatı Kaçıranlar İçin Sıradaki Adımlar",
    excerpt:
      "Tecil süresini 36 aydan 72 aya çıkaran SGK borç yapılandırması başvuruları 31 Ağustos'ta sona erdi. Fırsatı değerlendiremeyen işverenler için mevcut durum, riskler ve bir sonraki yapılandırma dönemine hazırlık.",
    tag: "Görüş",
    date: "22 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "yuksek-faiz-reel-sektoru-nasil-sikistiriyor",
    title: "Takipteki Krediler %81 Arttı: Yüksek Faiz Reel Sektörü Nasıl Sıkıştırıyor?",
    excerpt:
      "2026'nın ilk yarısında takipteki krediler %81 artarak 773,3 milyar TL'ye ulaştı; tarımda %242, imalatta %103. Bu rakamlar üzerinden danışmanlık masasında en sık gördüğüm üç hatayı anlatıyorum.",
    tag: "Strateji",
    date: "19 Ağustos 2026",
    readTime: "3 Dakika",
  },
  {
    slug: "dijital-donusum-kobilerde-neden-gecikir",
    title: "Dijital Dönüşüm KOBİ'lerde Neden Gecikir?",
    excerpt:
      "Sipariş takibini WhatsApp grubundan yapan bir firma, yurt dışı siparişini zamanında yetiştiremediği için kaybetti. Sorun üretim kapasitesi değildi, bilginin nerede olduğuydu.",
    tag: "Görüş",
    date: "17 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "sessiz-cokus-ekipte-fark-edilmeyen-tukenmislik",
    title: "Quiet Cracking: Ekibinizde Sessizce Tükenenleri Nasıl Fark Edersiniz?",
    excerpt:
      "2026'nın yeni İK terimi \"quiet cracking\": çalışan işi bırakmadan, şikayet etmeden sessizce motivasyonunu kaybediyor. Danışmanlık yaptığım ekiplerde gördüğüm üç erken belirti ve ne yapılabileceği.",
    tag: "Görüş",
    date: "16 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "isten-cikarmalarda-yapay-zeka-bahanesi",
    title: "İşten Çıkarmalarda \"Yapay Zeka\" Bahanesi: Gerçek Neden Ne Kadar Farklı?",
    excerpt:
      "Block %40, Cloudflare %20 küçüldü, ikisi de gerekçe olarak yapay zekayı gösterdi. Ama veriler ABD'deki işten çıkarmaların yalnızca %4,5'inin doğrudan yapay zeka kaynaklı olduğunu söylüyor. Aradaki fark, iş sahipleri için önemli bir ders barındırıyor.",
    tag: "Görüş",
    date: "15 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "yapay-zeka-ajanlari-kobiler-nereden-baslamali",
    title: "Yapay Zeka Ajanları (Agentic AI): KOBİ'ler Nereden Başlamalı?",
    excerpt:
      "Gartner, 2027 sonuna kadar yapay zeka ajanı projelerinin %40'ından fazlasının iptal edileceğini öngörüyor. Sebep teknoloji değil, yanlış başlangıç. KOBİ'ler için doğru başlangıç noktası ne olmalı?",
    tag: "Strateji",
    date: "14 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "linkedinde-herkes-ceo-unvan-enflasyonu",
    title: "LinkedIn'de Herkes CEO: Unvan Enflasyonu Üzerine",
    excerpt:
      "Üç kişilik bir şirkette üç tane \"Founder & CEO\" görmek artık şaşırtıcı değil. Ama unvan enflasyonu, kiminle gerçekten iş yaptığınızı anlamanızı da zorlaştırıyor.",
    tag: "Görüş",
    date: "14 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "enflasyon-beklentisi-kobiler-icin-ne-anlama-geliyor",
    title:
      "Merkez Bankası Anketinde Yıl Sonu Beklentisi Yükseldi, 12 Ay Sonrası Düştü: Bu Çelişki KOBİ'lere Ne Anlatıyor?",
    excerpt:
      "TCMB'nin Ağustos anketinde yıl sonu enflasyon beklentisi %29,43'e çıkarken 12 ay sonrası beklenti geriledi. Bu ayrışma, fiyatlama ve finansman kararlarında farklı bir bakış gerektiriyor.",
    tag: "Strateji",
    date: "14 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "neden-her-kobi-devlet-destegine-basvurmali",
    title: "Neden Her KOBİ Devlet Desteğine Başvurmalı (Ama Çoğu Başvurmuyor)",
    excerpt:
      "\"Devlet desteği bize göre değil\" cümlesini onlarca kez duydum. Gerçek şu ki KOSGEB, TÜBİTAK ve yatırım teşvik sisteminin çoğu programı doğrudan KOBİ'ler için tasarlanmış.",
    tag: "Görüş",
    date: "12 Ağustos 2026",
    readTime: "3 Dakika",
  },
  {
    slug: "danismanlik-yaparken-ogrendigim-5-sey",
    title: "Danışmanlık Yaparken Öğrendiğim 5 Şey",
    excerpt:
      "Danışmanlığın aslında bilgiyi aktarmak değil, doğru soruyu sormak olduğunu öğrendim. Yıllar içinde fark ettiğim beş dersi burada paylaşıyorum.",
    tag: "Deneyim",
    date: "5 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "tesvik-sistemi-aslinda-bu-kadar-basit",
    title: "Teşvik Sistemini Karmaşık Bulanlara: Aslında Bu Kadar Basit",
    excerpt:
      "Karmaşık olan sistem değil, anlatılan hikaye. Teşvik sisteminin özü aslında üç basit soruya iniyor: nerede, ne ve ne kadar.",
    tag: "Görüş",
    date: "29 Temmuz 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "yurt-disina-acilmadan-once-3-soru",
    title: "Yurt Dışına Açılmadan Önce Sormanız Gereken 3 Soru",
    excerpt:
      "\"Hangi ülke daha avantajlı\" sorusu erken bir soru. Ondan önce cevaplanması gereken üç soru var ve bu soruları atlayan projeler ilk yıl ciddi sorunlar yaşıyor.",
    tag: "Strateji",
    date: "20 Temmuz 2026",
    readTime: "3 Dakika",
  },
  {
    slug: "is-gelistirmede-en-cok-yapilan-hata",
    title: "İş Geliştirmede En Çok Yapılan Hata",
    excerpt:
      "En sık yapılan hata yanlış müşteriyi hedeflemek değil, iş geliştirmeyi \"yeni müşteri bulma\" ile aynı şey sanmak.",
    tag: "Görüş",
    date: "13 Temmuz 2026",
    readTime: "3 Dakika",
  },
  {
    slug: "girisimcilik-ekosisteminde-sermayeye-erisim-sorunu",
    title:
      "EY Girişimcilik Barometresi 2026: Sermayeye Erişim Neden Hâlâ En Büyük Engel?",
    excerpt:
      "Girişimcilerin yüzde 71'i finansmana erişimi, yüzde 70'i ekonomik belirsizliği temel sorun görüyor; öz kaynak yüzde 61'le hâlâ birinci sırada, teşvik ve hibeler ise sadece yüzde 14'te. Ekosistem algısı iyileşirken sermaye musluğu neden aynı kalıyor?",
    tag: "Yatırım",
    date: "21 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "bayilik-anlasmasinda-gozden-kacan-madde",
    title: "Bayilik Anlaşmasında Gözden Kaçan Madde: Performans Şartı",
    excerpt:
      "Bir bölgeyi münhasır olarak tek bir bayiye kapatıp karşılığında ölçülebilir hiçbir hedef koymamak, danışmanlık sürecinde en sık karşılaşılan kanal yönetimi hatalarından biri.",
    tag: "Strateji",
    date: "20 Ağustos 2026",
    readTime: "3 Dakika",
  },
  {
    slug: "genc-kadinlarda-issizlik-neden-iki-kat",
    title: "Genç Kadınlarda İşsizlik Neden Erkeklerin Neredeyse İki Katı?",
    excerpt:
      "TÜİK'in ikinci çeyrek verilerine göre genç işsizlik geriledi ama cinsiyet farkı büyük: genç erkeklerde %11, genç kadınlarda %19,3. Bu fark KOBİ'lerin işe alım stratejisine ve kullanılmayan bir teşvike ne söylüyor?",
    tag: "Görüş",
    date: "23 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "muzayede-gecesinde-40-dakikada-kirilan-rekorun-dersi",
    title: "Christie's Müzayedesinde 40 Dakikada 1,1 Milyar Dolar: Sanat Piyasası Ne Anlatıyor?",
    excerpt:
      "19 Mayıs 2026'da New York'ta Christie's'te bir gecede 1,1 milyar dolarlık satış gerçekleşti, ilk 40 dakikada 630 milyon dolar. Jackson Pollock'un bir tablosu 181,2 milyon dolara alıcı buldu. Rakamların arkasında sanattan çok, değer yaratmayla ilgili bir ders var.",
    tag: "Görüş",
    date: "24 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "all-blacksin-77-kazanma-oraninin-arkasindaki-kultur",
    title: "Dünyanın En Başarılı Spor Takımının Sırrı: %77 Kazanma Oranı Nereden Geliyor?",
    excerpt:
      "Yeni Zelanda ragbi milli takımı All Blacks, 150 yılı aşkın tarihinde %77'nin üzerinde bir kazanma oranına sahip; herhangi bir büyük spor dalında görülen en yüksek oran. Bu süreklilik taktikten çok bir kültür meselesi.",
    tag: "Görüş",
    date: "24 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "terfi-sonrasi-yoneticilige-gecerken-yapilan-3-hata",
    title: "Terfi Sonrası Yöneticiliğe Geçerken Yapılan 3 Hata",
    excerpt:
      "En iyi satış temsilcisini satış müdürü yapmak, çoğu zaman hem iyi bir satışçıyı hem de potansiyel olarak iyi bir müdürü kaybetmek anlamına gelebiliyor. Danışmanlık sürecinde en sık karşılaşılan üç yönetici geçiş hatası.",
    tag: "Görüş",
    date: "24 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "yapay-zeka-is-mesajlarinizi-yazarken-sorulmayan-soru",
    title: "Yapay Zeka Artık İş Mesajlarınızı Yazabiliyor: Asıl Sorulması Gereken Soru",
    excerpt:
      "OpenAI, ChatGPT'nin Mac'te Apple Mesajlar uygulamasına erişip mesaj taslağı hazırlamasına ve göndermesine izin veren bir eklenti yayımladı. Özellik kullanışlı, ama KOBİ'lerin çoğu bu tür entegrasyonları hiçbir güvenlik politikası olmadan devreye alıyor.",
    tag: "Strateji",
    date: "24 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "hiz-rekoru-kiran-robot-nasil-duracagini-bilmiyordu",
    title: "Usain Bolt'un Rekorunu Kıran Robot Nasıl Duracağını Bilmiyordu",
    excerpt:
      "Pekin'deki Dünya İnsansı Robot Oyunları'nda Tiangong Ultra, 100 metreyi 9,39 saniyede koşarak Usain Bolt'un rekorunu kırdı. Ama yarışı bitirdikten sonra frenleyemedi, dolgulu bir duvara çarparak durabildi. Hız kazanmakla kontrolü elde tutmak aynı şey değil.",
    tag: "Strateji",
    date: "24 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "yapay-zekada-deneme-donemi-bitti-olcek-donemi-basladi",
    title:
      "Deloitte 2026 Raporu: Yapay Zekada 'Deneme' Dönemi Bitti, Şimdi Sıra Ölçeklemede",
    excerpt:
      "Deloitte'un 17. kez yayımladığı Teknoloji Trendleri 2026 raporuna göre yapay zeka girişimleri gelirini SaaS şirketlerine kıyasla 5 kat daha hızlı büyütüyor. Ama çoğu KOBİ hâlâ 'önce bir pilot deneyelim' aşamasında bekliyor.",
    tag: "Strateji",
    date: "24 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "curiosityin-14-yillik-sabrinin-karsiligi",
    title:
      "Curiosity'nin Mars'ta 14 Yıllık Sabrının Karşılığı: 20'den Fazla Organik Molekül",
    excerpt:
      "NASA'nın Curiosity aracı, 2012'den beri incelediği 3,5 milyar yıllık Mars kayalarında 20'den fazla organik molekül tespit etti. Bu keşfi özel kılan hız değil, on dört yıllık sabırlı bir birikim.",
    tag: "Görüş",
    date: "24 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "kararlarinizi-gercekte-kim-veriyor",
    title: "Bir Kararı Gerçekte Kim Veriyor? Beyin Haritası Şirketler İçin de Bir Şey Söylüyor",
    excerpt:
      "22 laboratuvardaki nörobilimcilerin ortak çalışmasıyla bir memeli beyninin karar anındaki tam aktivite haritası ilk kez çıkarıldı: karar anında tek bir bölge değil, beynin pek çok bölgesi birden aydınlanıyor. Şirketlerdeki kararlar da sanıldığından çok daha dağınık bir süreçten geçiyor.",
    tag: "Görüş",
    date: "24 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "michelinin-kapadokyaya-girmesinin-dersi",
    title: "Michelin Rehberi İlk Kez Kapadokya'ya Girdi: Kimse Beklemiyordu",
    excerpt:
      "Michelin Rehberi'nin 2026 Türkiye seçkisinde yıldızlı restoran sayısı 17'ye çıktı, ama en dikkat çekici gelişme bir yıldız daha değildi: Michelin ilk kez Kapadokya'daki bir restorana girdi. Rekabetin en yoğun olduğu yerde değil, kimsenin beklemediği yerde fark yaratmanın hikayesi.",
    tag: "Strateji",
    date: "24 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "plak-satislari-neden-hala-artiyor",
    title: "Plak Satışları 19 Yıldır Kesintisiz Artıyor: Dijital Çağda Bir Fiziksel Ürünün Dersi",
    excerpt:
      "RIAA verilerine göre plak satışları geçen yıl 1 milyar doları geçti; bu 1983'ten bu yana ilk kez yaşanan bir rakam. Sınırsız ve neredeyse ücretsiz dijital alternatif varken bir fiziksel ürünün ayakta kalmasının arkasında üç neden var.",
    tag: "Strateji",
    date: "24 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "yoneticiler-neden-sessizce-geri-cekiliyor",
    title: "Sessiz İstifa Artık Çalışanların Değil, Yöneticilerin Sorunu",
    excerpt:
      "Gallup'ın 2026 Küresel İşyeri Raporu'na göre yönetici bağlılığı 2022'de %31 iken 2025'te %22'ye düştü; çalışan bağlılığı aynı dönemde neredeyse hiç değişmedi. Şirketler yanlış katmana odaklanıyor olabilir.",
    tag: "Görüş",
    date: "25 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "asil-toplanti-koridorda-yapiliyor",
    title: "Asıl Toplantı, Toplantı Bittikten Sonra Koridorda Yapılıyor",
    excerpt:
      "Toplantı odasında herkes başını sallar, kapı kapanır kapanmaz gerçek görüşler ortaya dökülür. Danışmanlık literatüründe buna \"toplantı sonrası toplantı\" deniyor ve bu durum aslında toplantı kültürüne dair ciddi bir uyarı.",
    tag: "Görüş",
    date: "26 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "asgari-sermaye-artirimini-erteleyenler",
    title: "Asgari Sermaye Artırımını Erteleyenler Neyi Gözden Kaçırıyor?",
    excerpt:
      "\"Biz zaten büyüdük, bilançomuz farklı\": asgari sermaye artırımı gündeme geldiğinde duyulan ilk cümle bu. Ama Geçici Madde 15 bilançoya değil, esas sermayeye bakıyor ve 31 Aralık 2026 takvimi kesin.",
    tag: "Strateji",
    date: "20 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "tedarikcinden-gelen-tsrs-talebi",
    title: "TSRS'de Eşiğin Altında Kalmak, Talepten Muaf Olmak Değil",
    excerpt:
      "Bir tekstil ihracatçısı TSRS eşiğinin dışında kaldığını düşünüp rahatladı. Üç ay sonra İtalyan bir alıcı sürdürülebilirlik raporu istedi. Yasal muafiyetle ticari muafiyet aynı şey değil.",
    tag: "Görüş",
    date: "20 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "kosgeb-yapay-zeka-kredisinin-gozden-kacan-sarti",
    title: "KOSGEB'in Yapay Zekâ Kredisinde Rakamdan Daha Önemli Olan Şart",
    excerpt:
      "5 milyon TL'ye kadar faizsiz destek dikkat çekiyor, ama asıl belirleyici olan 12 aylık ödemesiz dönem ve Teknogirişim Rozeti şartı. Çoğu işletme krediyi reddedilmiyor, ona hiç başvuramıyor.",
    tag: "Strateji",
    date: "21 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "tubitak-1832-geri-odemeli-hibeye-donusen-destek",
    title: "TÜBİTAK 1832'de Destek Neden Önce Kredi, Sonra Hibe Oluyor?",
    excerpt:
      "51,5 milyon TL'ye kadar destek öngören Yeşil Dönüşüm Çağrısı'nda para önce faizsiz kredi olarak veriliyor, yeşil başarı kriterleri tutturulunca yarısı hibeye dönüşüyor. Bu yapı saf hibeden neden daha akıllı?",
    tag: "Strateji",
    date: "21 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "isletmenize-disaridan-bakmak",
    title: "İşletmenize Ayna Tutuyoruz: Vergi Risk, Teşvik ve Kredibilite Körlüğü",
    excerpt:
      "Vergi riskini bir ceza tebligatıyla, kaçırılan teşviki bir rakibin haberiyle, kredibilite zayıflığını bir banka reddiyle öğrenmek: üçü de önceden görülebilir, kaynağı aynı kör nokta.",
    tag: "Görüş",
    date: "21 Ağustos 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "turquality-genelge-degisikligi-kullanilmayan-yillar",
    title: "TURQUALITY Genelgesinde Değişiklik: Kullanılmayan Yıllar Artık Kaybolmayacak mı?",
    excerpt:
      "Ticaret Bakanlığı Marka ve TURQUALITY Desteği Genelgesi'nde Ekim 2026'da yaptığı değişiklikte fuar desteği %75'e çıkıyor, kullanılmayan yıllar süre sonuna ekleniyor. Yürürlük tarihi netleşmeden plan yapmanın riski ne?",
    tag: "Görüş",
    date: "3 Kasım 2026",
    readTime: "2 Dakika",
  },
  {
    slug: "kira-artis-tavani-isyeri-kiracilari-icin-3-detay",
    title: "Kira Artış Tavanı Yüzde 31,23'e Sabitlendi: İşyeri Kiracıları İçin 3 Gözden Kaçan Detay",
    excerpt:
      "TÜİK'in 3 Kasım'da açıkladığı verilerle Kasım ayı kira artış tavanı yüzde 31,23'e sabitlendi. Türk Borçlar Kanunu madde 344 bu sınırı konut kadar işyeri kiralarına da uyguluyor; ama beş yılı geçen kiracılar bu korumadan çıkıyor ve sözleşmedeki yazılı oran tavanın altındaysa o oran geçerli sayılıyor.",
    tag: "Hukuk ve Vergi",
    date: "9 Kasım 2026",
    readTime: "2 Dakika",
  },
];
