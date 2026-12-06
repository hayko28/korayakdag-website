import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title: "Dubai'de Şirket Kurmak İçin Gerekli Belgeler ve Süreç (2026) | Koray Akdağ",
  description:
    "Dubai'de şirket kurmak için gerekli belgeler: pasaport, UBO, ana sözleşme, ofis sözleşmesi, kaç günde kurulur, banka hesabı açma zorlukları ve Emirates ID süreci.",
  keywords: [
    "dubai'de şirket kurmak için gerekli belgeler",
    "dubai şirket açmak",
    "dubai'de iş kurmak",
    "dubai şirket banka hesabı açma",
    "dubai'de şirket kaç günde kurulur",
    "türk vatandaşı dubai vize emirates id",
    "dubai şirket kuruluşu belgeler 2026",
    "ubo belgesi dubai",
  ],
  alternates: {
    canonical: "/blog/dubaide-sirket-kurmak-icin-gerekli-belgeler-ve-surec",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="Dubai'de Şirket Kurmak İçin Gerekli Belgeler ve Adım Adım Süreç (2026)"
      description="Pasaport, UBO, ana sözleşme, faaliyet seçimi ve ofis sözleşmesi dahil belge listesi; kaç günde kurulur sorusunun gerçekçi cevabı; banka hesabı açarken yaşanan pratik zorluklar ve Türk vatandaşları için vize ile Emirates ID süreci."
      category="YURT DIŞI ŞİRKET • BAE (DUBAİ) • 2026"
      date="Aralık 2026"
      readTime="11 Dakika"
      slug="dubaide-sirket-kurmak-icin-gerekli-belgeler-ve-surec"
      ctaHeading="Dubai Şirket Kuruluşu Belgelerinizi Birlikte Hazırlayalım"
      ctaText="Şirketinizin faaliyetine uygun bölgeyi, belge setini ve banka hesabı hazırlığını birlikte değerlendirelim. Kuruluşu ve sonrasındaki muhasebe sürecini biz yürütüyoruz."
    >
      {/* KISA CEVAP */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          📌 Kısa Cevap
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Dubai&apos;de şirket kurmak için gereken belgeler hangi bölgede
          kurulduğunuza göre değişse de çekirdek set aynıdır: ortakların
          pasaportları, adres belgesi, UBO (nihai gerçek faydalanıcı)
          bilgisi, şirket ana sözleşmesi, seçilen faaliyetler ve ofis
          sözleşmesi. Asıl zaman kaybı belge listesinde değil, banka hesabı
          açılışında yaşanır.
        </p>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>✔ Çekirdek belgeler: pasaport, adres belgesi, ana sözleşme (MoA), UBO bilgisi, faaliyet seçimi, ofis/flexi-desk sözleşmesi</li>
          <li>✔ Free zone lisansı, DMCC&apos;nin resmî sayfasına göre yaklaşık 10 iş gününde alınabilir; mainland daha uzun sürebilir</li>
          <li>✔ Kuruluş uzaktan yapılabilir; vize için tıbbi test ve Emirates ID biyometrisi BAE&apos;de fiziken yapılır</li>
          <li>✔ Banka hesabı lisanstan ayrı bir süreçtir ve haftalar alabilir; kaynak gösterimi (source of funds) en sık takılma noktasıdır</li>
          <li>✔ Lisans, banka hesabı ve vize sürelerini ayrı ayrı planlayın, tek takvimde toplamayın</li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="#belge-listesi" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            1. Gerekli Belgeler Listesi
          </Link>
          <Link href="#belge-detay" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. Belgelerde En Sık Sorun Çıkan Noktalar
          </Link>
          <Link href="#surec" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. Adım Adım Süreç
          </Link>
          <Link href="#sure" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Kaç Günde Kurulur?
          </Link>
          <Link href="#banka" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Banka Hesabı Açma Aşamasında Yaşanan Zorluklar
          </Link>
          <Link href="#vize" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Türk Vatandaşları İçin Vize ve Emirates ID
          </Link>
          <Link href="#turkiye" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            7. Türkiye Tarafı ve Kuruluş Sonrası Muhasebe
          </Link>
          <Link href="#kaynaklar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            8. Resmî Kaynaklar
          </Link>
          <Link href="#sss" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            9. Sık Sorulan Sorular
          </Link>
        </div>
      </div>

      {/* GİRİŞ */}
      <section className="mt-16">
        <p className="mb-6 text-lg leading-9 text-gray-700">
          &quot;Dubai&apos;de şirket açmak&quot; için ilk soru neredeyse hep
          aynıdır: elimde ne olmalı ve ne kadar sürer? Bu yazı, kuruluşun
          genel mantığını anlatan{" "}
          <Link
            href="/blog/dubaide-sirket-nasil-kurulur"
            className="text-orange-600 underline"
          >
            Dubai&apos;de şirket nasıl kurulur
          </Link>{" "}
          rehberini ve bölge/maliyet kıyasını yapan{" "}
          <Link
            href="/blog/dubai-free-zone-mu-mainland-mi-maliyet-karsilastirma"
            className="text-orange-600 underline"
          >
            free zone mu mainland mı
          </Link>{" "}
          yazısını tekrar etmez. Burada yalnızca belgelere, zaman çizelgesine
          ve banka hesabı aşamasındaki pratik zorluklara odaklanıyoruz.
        </p>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h2 className="mb-4 text-2xl font-bold text-[#071A2F]">
            ⚠️ Karıştırmayın: Ticaret Lisansı Almak ile Banka Hesabı Açmak Aynı Şey Değil
          </h2>
          <p className="leading-8 text-gray-700">
            Lisansın çıkması, bankanın sizi müşteri olarak kabul edeceği
            anlamına gelmez. Lisansı serbest bölge otoritesi veya DET
            (Dubai Department of Economy and Tourism) verir; hesap açılışı
            ise her bankanın kendi risk ve uyum birimine bağlıdır. DMCC&apos;nin
            kendi anlatımında da bankaların her başvuruda ayrı durum tespiti
            yaptığı belirtilir. Takviminizi lisans tarihine göre değil, banka
            hesabının aktif olacağı tarihe göre yapın.
          </p>
        </div>
      </section>

      {/* 1. BELGE LİSTESİ */}
      <section id="belge-listesi" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Gerekli Belgeler Listesi
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Aşağıdaki tablo, DMCC&apos;nin resmî kuruluş sayfasında yer alan
          belge kalemleri ile mainland tarafında Dubai DET süreçlerinde
          genel olarak istenen belgeleri bir arada gösterir. Kesin liste;
          serbest bölgeye, şirket türüne ve faaliyete göre değişir ve ilgili
          otorite ek belge isteyebilir.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Belge</th>
                <th className="p-5">Neden İstenir?</th>
                <th className="p-5">Free Zone / Mainland</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Geçerli pasaport kopyası (ortak, müdür, yetkili imza sahibi)</td>
                <td className="p-5">Kimlik ve imza yetkisinin doğrulanması</td>
                <td className="p-5">Her ikisinde de istenir</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">İkamet adresi kanıtı (fatura, banka ekstresi)</td>
                <td className="p-5">Kurucunun yaşadığı ülkedeki adres teyidi</td>
                <td className="p-5">Free zone başvurularında sık istenir</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Ana sözleşme (MoA/AoA) ve ortaklık yapısı</td>
                <td className="p-5">Pay oranları, yönetim ve karar yetkileri</td>
                <td className="p-5">Free zone&apos;da bölgenin şablonu, mainland&apos;de LLC için ana sözleşme</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">UBO bilgisi ve destek belgeleri</td>
                <td className="p-5">%25 ve üzeri pay veya kontrol sahibi gerçek kişilerin açıklanması</td>
                <td className="p-5">DMCC sayfasında açıkça belirtilir</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Faaliyet (business activity) seçimi</td>
                <td className="p-5">Lisansın kapsamını ve ek onay ihtiyacını belirler</td>
                <td className="p-5">Her ikisinde de zorunlu</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Önerilen şirket unvanı</td>
                <td className="p-5">İsim onayı ve rezervasyon</td>
                <td className="p-5">Her ikisinde de zorunlu</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Ofis / flexi-desk sözleşmesi</td>
                <td className="p-5">Şirketin kayıtlı adresinin belgelenmesi</td>
                <td className="p-5">Mainland&apos;de Ejari kayıtlı kira sözleşmesi esastır</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Banka referansı veya sermaye yatırım teyidi</td>
                <td className="p-5">Bazı bölgelerde sermaye beyanının belgelenmesi</td>
                <td className="p-5">DMCC&apos;nin iş bilgisi kalemleri arasında sayılır</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm leading-7 text-gray-500">
          Kaynak: DMCC resmî kuruluş sayfası ve Dubai DET lisans süreçleri.
          Tabloyu kendi dosyanız için nihai liste olarak kullanmayın; başvuru
          öncesi ilgili otoritenin güncel listesi esas alınmalıdır.
        </p>
      </section>

      {/* 2. BELGE DETAYLARI */}
      <section id="belge-detay" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. Belgelerde En Sık Sorun Çıkan Noktalar
        </h2>

        <div className="space-y-8">
          <div>
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Pasaport ve imza uyumu
            </h3>
            <p className="leading-8 text-gray-700">
              Pasaportların geçerlilik süresi dolmuş olmamalı. Kurucu
              pasaportundaki ad-soyad yazımı, ana sözleşme ve banka formlarında
              birebir aynı olmalıdır. Türkçe karakterlerin (ı, ş, ğ) her
              belgede aynı biçimde Latinceleştirilmemesi, sonradan banka
              KYC kontrollerinde ve lisans kayıtlarının eşleştirilmesinde
              gereksiz yazışmaya yol açar.
            </p>
          </div>
          <div>
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              UBO: Pay Zincirini Baştan Açık Kurun
            </h3>
            <p className="leading-8 text-gray-700">
              DMCC sayfası, %25 ve üzeri pay veya kontrol sahibi herkes için
              UBO bilgisi ve destek belgesi istendiğini belirtir. Şirketin
              ortağı başka bir şirketse (holding, Türkiye&apos;deki Ltd. Şti.
              vb.), o şirketin ortaklık yapısını ve gerçek kişilere kadar
              uzanan zincirini gösteren belgeler de gerekir. Zinciri eksik
              bırakmak hem lisans başvurusunu hem de banka sürecini yavaşlatır.
              BAE&apos;deki UBO yükümlülüklerinin genel çerçevesi için{" "}
              <Link
                href="/blog/dubai-free-zone-mu-mainland-mi-maliyet-karsilastirma"
                className="text-orange-600 underline"
              >
                free zone ve mainland karşılaştırma yazımızdaki UBO bölümüne
              </Link>{" "}
              bakabilirsiniz.
            </p>
          </div>
          <div>
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Faaliyet Seçimi: Lisansa Yazılan Faaliyet = Banka&apos;ya Anlattığınız İş
            </h3>
            <p className="leading-8 text-gray-700">
              Lisansta yazan faaliyetler, banka başvurusundaki iş tanımıyla
              çelişmemelidir. Çok geniş veya birbirinden kopuk faaliyetleri
              (ör. gıda ticareti, yazılım ve gayrimenkul bir arada) tek
              lisansa yığmak, banka tarafında ek açıklama talebini artırabilir.
              Bazı faaliyetler için ek onay veya sektör düzenleyicisinden izin
              gerekebilir; bunu lisans öncesi netleştirmek gerekir.
            </p>
          </div>
          <div>
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Ofis Sözleşmesi: Flexi-Desk mi, Ejari mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Free zone&apos;da çoğu zaman bölgenin kendi ofis çözümü (flexi-desk,
              serviced office) lisansla birlikte gelir. Mainland&apos;de ise
              kira sözleşmesinin Ejari sistemine kayıtlı olması beklenir.
              DMCC, vize kotasının ofis tipine bağlı olduğunu belirtir:
              flexi-desk için en fazla 3, serviced office için 4-5 vize,
              fiziksel alanda ise 9 metrekareye 1 vize. Mainland&apos;de kota,
              kiralanan ofis büyüklüğüne bağlı olarak hesaplanır. Çalışan
              vizesi planlıyorsanız ofis tipini bu kotaya göre seçin.
            </p>
          </div>
          <div>
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Türkiye&apos;den Gelen Belgeler: Noter, Apostil, Tercüme
            </h3>
            <p className="leading-8 text-gray-700">
              Başvuru için ortak şirket Türkiye&apos;de kuruluysa; ticaret sicil
              gazetesi, imza sirküleri, faaliyet belgesi gibi evrakların
              noter onaylı, apostilli ve yeminli tercümeli hazırlanması
              istenebilir. Hangi evrakın hangi biçimde gerektiği otoriteye göre
              değişir. Bu evrakları baştan doğru formatta hazırlamak, haftalar
              süren geri dönüşleri önler.
            </p>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Dosya hazırlığında en sık gözden kaçan nokta, lisans başvurusu
            için hazırlanan belgelerin bankanın KYC dosyasıyla aynı kaynaktan
            beslenmesi gerektiğidir. Ortaklık yapısı, faaliyet tanımı ve
            sermaye kaynağı anlatısı lisans aşamasında bir biçimde, banka
            aşamasında başka bir biçimde sunulursa uyumsuzluk bankanın ilk
            soracağı konu olur. Belge setini tek seferde, iki kullanım için
            tasarlamak zaman kazandırır.
          </p>
        </div>
      </section>

      {/* 3. SÜREÇ */}
      <section id="surec" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Adım Adım Süreç
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">1</div>
            <h3 className="text-lg font-bold">Faaliyet, Bölge ve Yapı Kararı</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">2</div>
            <h3 className="text-lg font-bold">İsim Onayı ve Ön Onay (Pre-approval)</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">3</div>
            <h3 className="text-lg font-bold">Belge Teslimi ve İmza</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">4</div>
            <h3 className="text-lg font-bold">Ödeme ve Ofis Çözümü</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">5</div>
            <h3 className="text-lg font-bold">Lisansın Düzenlenmesi</h3>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">6</div>
            <h3 className="text-lg font-bold">Banka, Vize ve Vergi Kayıtları</h3>
          </div>
        </div>
        <p className="mt-10 leading-8 text-gray-700">
          DMCC&apos;nin resmî anlatımında süreç; paket seçimi, online ön onay
          başvurusu, ödeme ve belge imzası, ofis çözümü seçimi ve e-lisansın
          düzenlenmesi şeklinde ilerler. Mainland&apos;de buna isim rezervasyonu,
          ilk onay (initial approval), ana sözleşmenin düzenlenmesi ve Ejari
          kayıtlı ofis eklenir. Lisanstan sonra kurumlar vergisi ve KDV
          kayıtları EmaraTax üzerinden, banka hesabı ve vize işlemleri ise
          ayrı hatlarda yürür. Kayıt yükümlülüklerinin ayrıntısı için{" "}
          <Link
            href="/blog/dubai-vergi-sistemi-kurumlar-vergisi-kdv-qfzp"
            className="text-orange-600 underline"
          >
            Dubai vergi sistemi yazımıza
          </Link>{" "}
          bakabilirsiniz.
        </p>
      </section>

      {/* 4. SÜRE */}
      <section id="sure" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Dubai&apos;de Şirket Kaç Günde Kurulur?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Bu sorunun tek bir cevabı yok, çünkü &quot;kurulum&quot; üç ayrı
          saatin toplamıdır. Aşağıdaki aralıklar resmî sayfalarda belirtilen
          süreler ile piyasadaki genel beklentilerin birleşimidir; kesin
          taahhüt değil, planlama referansıdır.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Aşama</th>
                <th className="p-5">Gerçekçi Beklenti</th>
                <th className="p-5">Neye Bağlı?</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Free zone lisansı</td>
                <td className="p-5">DMCC&apos;nin sayfasında yaklaşık 10 iş günü</td>
                <td className="p-5">Belgelerin eksiksizliği, faaliyetin ek onay gerektirip gerektirmemesi</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Mainland lisansı</td>
                <td className="p-5">Genellikle free zone&apos;dan uzun</td>
                <td className="p-5">Ejari kayıtlı ofis, ek izinler, ana sözleşme düzenlemesi</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Banka hesabı</td>
                <td className="p-5">Kaynaklarda 1-2 haftadan 6-10 haftaya kadar değişen tahminler</td>
                <td className="p-5">Banka seçimi, ortaklık yapısı, kaynak gösterimi, kurucunun BAE&apos;de bulunması</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Vize ve Emirates ID</td>
                <td className="p-5">Lisans sonrası ayrı bir süreç</td>
                <td className="p-5">Tıbbi test ve biyometri için BAE&apos;ye gitme zamanlaması</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Pratik sonuç: lisans birkaç hafta içinde elinize geçebilir; ancak
          faturalandırma yapıp tahsilat alabilir hale gelmeniz, banka
          hesabının aktif olduğu tarihe bağlıdır. Müşteri sözleşmesi veya
          ihracat sevkiyatı planlıyorsanız takvimi lisansa değil bu tarihe
          göre kurun.
        </p>
      </section>

      {/* 5. BANKA */}
      <section id="banka" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Banka Hesabı Açma Aşamasında Yaşanan Zorluklar
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Bankalar, gerçek faydalanıcı, faaliyet, beklenen işlem hacmi, fon
          kaynağı ve hedef pazarlar üzerinden her başvuruyu ayrıca
          değerlendirir. Aşağıdaki başlıklar, bu aşamada en sık karşılaşılan
          pratik engellerdir.
        </p>
        <div className="rounded-2xl border border-yellow-200 bg-yellow-50 p-8">
          <h3 className="mb-6 text-2xl font-bold text-yellow-800">
            🏦 Bankada Sık Takılan Noktalar
          </h3>
          <ul className="ml-6 list-disc space-y-4 text-gray-700 marker:text-yellow-600">
            <li>
              <strong>Fon kaynağı (source of funds):</strong> Sermayenin
              nereden geldiğini belgelemek gerekir. Banka ekstreleri, satış
              sözleşmeleri veya şirket bilançosu gibi belgeler istenebilir.
              Belgelenemeyen kaynak, reddin en yaygın nedenlerinden biri olarak
              anlatılır.
            </li>
            <li>
              <strong>Belirsiz iş modeli:</strong> Kim müşteri, hangi ülkeler
              arasında ticaret, aylık tahmini işlem hacmi gibi sorulara net
              ve belgeli cevap verilemezse başvuru yavaşlar.
            </li>
            <li>
              <strong>Karmaşık ortaklık yapısı:</strong> Birkaç katmanlı
              holding zincirleri ve yabancı şirket ortaklıkları, ek belge
              ve daha uzun inceleme demektir.
            </li>
            <li>
              <strong>Kurucunun fiziksel varlığı:</strong> Birçok bankada
              yetkili imza sahibinin BAE&apos;de görüşmeye katılması beklenir.
              Dijital bankalar bazı durumlarda daha esnek olabilir, ancak
              bu her profil için geçerli değildir.
            </li>
            <li>
              <strong>Mainland ve ofis avantajı:</strong> DMCC&apos;nin sayfasına
              göre fiziksel adres ve kira sözleşmesi olan mainland şirketleri
              yerel varlığı belgeler; bazı bankalar lisans bilgisini DET
              ortaklıkları üzerinden daha hızlı doğrulayabilir.
            </li>
            <li>
              <strong>Faaliyet-lisans uyumsuzluğu:</strong> Lisanstaki
              faaliyet ile bankaya anlatılan iş birebir örtüşmelidir.
            </li>
          </ul>
        </div>

        <h3 className="mb-5 mt-12 text-2xl font-bold text-[#071A2F]">
          Başvuru Dosyasında Hazır Bulundurulacaklar
        </h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border p-5 text-gray-800">✅ Ticaret lisansı ve ana sözleşme</div>
          <div className="rounded-xl border p-5 text-gray-800">✅ Ortak ve UBO pasaport/kimlik kopyaları</div>
          <div className="rounded-xl border p-5 text-gray-800">✅ Adres belgesi (kurucu ve şirket)</div>
          <div className="rounded-xl border p-5 text-gray-800">✅ Kısa iş planı ve müşteri/tedarikçi profili</div>
          <div className="rounded-xl border p-5 text-gray-800">✅ Fon kaynağı belgeleri (ekstre, sözleşme, bilanço)</div>
          <div className="rounded-xl border p-5 text-gray-800">✅ Beklenen işlem hacmi ve ülke listesi</div>
        </div>
        <p className="mt-6 text-sm leading-7 text-gray-500">
          Bu liste bankaya göre değişir. Banka belge setini DMCC dahil
          hiçbir serbest bölge garanti etmez; her bankanın kendi uyum
          birimi karar verir.
        </p>
      </section>

      {/* 6. VİZE VE EMIRATES ID */}
      <section id="vize" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Türk Vatandaşları İçin Vize ve Emirates ID Süreci
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Şirket kurmak ile BAE&apos;de ikamet etmek ayrı konulardır. Şirket
          uzaktan kurulabilir; ancak ikamet vizesi ve Emirates ID için BAE&apos;de
          bulunmak gerekir.
        </p>
        <ul className="ml-6 list-disc space-y-4 text-gray-700 marker:text-orange-500">
          <li>
            Free zone şirketi üzerinden ikamet vizesi başvurusunda, DMCC&apos;nin
            belirttiği gibi tıbbi uygunluk testi ve Emirates ID biyometrik
            kaydı BAE&apos;de fiziken tamamlanır. Bu adımlardan sonra birçok
            faaliyet uzaktan yönetilebilir.
          </li>
          <li>
            Vize sayısı, ofis tipine ve bölgeye göre belirlenen kotaya
            bağlıdır (örneğin DMCC&apos;de flexi-desk için en fazla 3).
          </li>
          <li>
            DMCC&apos;nin yayımladığı bilgiye göre 2 yıllık bir vizenin
            ortalama maliyeti AED 3.000-7.000 aralığındadır; tıbbi test ve
            Emirates ID ücretleri bunun dışındadır. Bu rakamlar bölgeye
            ve pakete göre değiştiği için yaklaşık referans olarak okunmalıdır.
          </li>
          <li>
            Türk vatandaşlarının BAE&apos;ye giriş rejimi (vize gereği, kalış
            süresi) zaman zaman değişebilir ve farklı kaynaklarda farklı
            ifade edilir. T.C. Dışişleri Bakanlığı&apos;nın vize uygulamaları
            sayfası genel pasaport için vize şartı belirtmektedir. Seyahat
            öncesi mutlaka güncel durumu Dışişleri Bakanlığı veya BAE
            temsilciliğinden teyit edin.
          </li>
          <li>
            Şirket kurmak otomatik olarak uzun süreli oturum anlamına gelmez.
            10 yıllık Golden Visa için ayrı şartlar aranır; ayrıntı{" "}
            <Link
              href="/blog/dubaide-sirket-nasil-kurulur"
              className="text-orange-600 underline"
            >
              Dubai şirket kuruluşu rehberimizde
            </Link>{" "}
            yer alıyor.
          </li>
        </ul>
      </section>

      {/* 7. TÜRKİYE */}
      <section id="turkiye" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Türkiye Tarafı ve Kuruluş Sonrası Muhasebe
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Dubai&apos;de şirket kurmak, Türkiye&apos;de yerleşik kişi veya
          şirketler için ayrıca bildirim ve vergi sorularını gündeme getirir.
          Yurt dışı yatırım bildirimi, CFC (kontrol edilen yabancı kurum)
          kuralları ve temettü vergilemesi için{" "}
          <Link
            href="/yurt-disinda-sirket-kurulusu/dubai"
            className="text-orange-600 underline"
          >
            Dubai şirket kuruluşu hizmet sayfamıza
          </Link>{" "}
          ve{" "}
          <Link
            href="/blog/dubaide-sirket-kurma-maliyeti-2026"
            className="text-orange-600 underline"
          >
            Dubai şirket kurma maliyeti
          </Link>{" "}
          ile{" "}
          <Link
            href="/blog/dubaide-sirket-kurmanin-avantajlari-ve-dezavantajlari"
            className="text-orange-600 underline"
          >
            avantaj ve dezavantajlar
          </Link>{" "}
          yazılarına göz atabilirsiniz.
        </p>
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Kuruluşu ve Sonrasındaki Muhasebeyi Biz Yürütüyoruz
          </h3>
          <p className="leading-8 text-gray-700">
            Belge setinin hazırlanmasından lisansa, banka başvurusundan
            EmaraTax kayıtlarına kadar kuruluş sürecini Koray Akdağ / Sistem
            Global Danışmanlık olarak biz yönetiyoruz. Kuruluş sonrasındaki
            muhasebe, KDV beyanı ve kurumlar vergisi raporlaması da bizde
            kalır; ayrı bir yerel firma aramanız gerekmez.{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              İletişime geçerek şirketiniz için uygun belge setini birlikte
              netleştirebiliriz.
            </Link>
          </p>
        </div>
      </section>

      {/* 8. RESMİ KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. Resmî Kaynaklar
        </h2>
        <p className="mb-6 leading-8 text-gray-700">
          Bu yazıdaki bilgiler aşağıdaki birincil kaynaklardan derlenmiştir.
          Belge listesi ve süreler bölgeye göre değiştiği için başvuru
          öncesinde ilgili otoritenin güncel sayfasını mutlaka kontrol edin.
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            <a href="https://dmcc.ae/business/set-up-a-new-business" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              DMCC: Set up a new business (belgeler, adımlar, süre, vize)
            </a>
          </li>
          <li>
            <a href="https://dmcc.ae/blog/company-registration-in-dubai-mainland-vs-free-zone-vs-offshore" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              DMCC: Mainland, free zone ve offshore karşılaştırması (banka durum tespiti, vize kotaları)
            </a>
          </li>
          <li>
            <a href="https://dubaidet.gov.ae/en/licences-and-permits" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Dubai DET: Licences and permits
            </a>
          </li>
          <li>
            <a href="https://mof.gov.ae/corporate-tax/" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              BAE Maliye Bakanlığı: Corporate Tax
            </a>
          </li>
          <li>
            <a href="https://www.mfa.gov.tr/turk-vatandaslarinin-tabi-oldugu-vize-uygulamalari.tr.mfa" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              T.C. Dışişleri Bakanlığı: Türk vatandaşlarının tabi olduğu vize uygulamaları
            </a>
          </li>
          <li>
            <a href="https://ticaret.gov.tr/destekler/ihracat-destekleri/yurtdisi-birim-marka-ve-tanitim-destegi" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              T.C. Ticaret Bakanlığı: Yurt dışı birim, marka ve tanıtım desteği
            </a>
          </li>
        </ul>
      </section>

      {/* 9. SSS */}
      <section id="sss" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          9. Sık Sorulan Sorular
        </h2>
        <div className="space-y-6">
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Dubai&apos;de şirket kurmak için hangi belgeler gerekir?
            </h3>
            <p className="leading-8 text-gray-700">
              Ortak ve yöneticilerin geçerli pasaportları, adres belgesi,
              ana sözleşme ve ortaklık yapısı, %25 ve üzeri pay sahibi
              gerçek kişiler için UBO bilgisi, seçilen faaliyetler, önerilen
              şirket unvanı ve ofis/flexi-desk sözleşmesi çekirdek setin
              parçalarıdır. Bölgeye ve faaliyete göre ek belge istenebilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Dubai&apos;de şirket kaç günde kurulur?
            </h3>
            <p className="leading-8 text-gray-700">
              DMCC&apos;nin resmî sayfasına göre free zone lisansı yaklaşık 10
              iş gününde alınabilir. Mainland genellikle daha uzun sürer.
              Banka hesabı ve vize süreçleri lisanstan bağımsızdır ve
              haftalar alabilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Dubai&apos;de şirket kurmak için orada yaşamak gerekir mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır, kuruluş uzaktan yürütülebilir. Ancak ikamet vizesi ve
              Emirates ID için tıbbi test ve biyometri kaydı BAE&apos;de
              yapılmak zorundadır; birçok banka da yetkili imza sahibinin
              görüşmeye katılmasını ister.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Dubai şirketi için banka hesabı neden reddedilir?
            </h3>
            <p className="leading-8 text-gray-700">
              En sık nedenler fon kaynağının belgelenememesi, iş modelinin
              belirsizliği, karmaşık ortaklık yapısı ve lisans faaliyeti ile
              anlatılan iş arasındaki uyumsuzluktur. Banka kararı her
              başvuruda ayrı bir uyum değerlendirmesine dayanır.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Dubai&apos;de şirket kurarsam otomatik olarak vize alır mıyım?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Vize hakkı ofis tipine ve bölgeye göre belirlenen kotaya
              bağlıdır ve ayrı bir başvuruyla alınır. Şirket sahibi olmak
              uzun süreli oturum veya Golden Visa hakkı anlamına gelmez.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Dubai şirketinin kuruluş sonrası muhasebesini kim yapar?
            </h3>
            <p className="leading-8 text-gray-700">
              Sistem Global Danışmanlık olarak kuruluşu da kuruluş
              sonrasındaki muhasebe, KDV beyanı ve kurumlar vergisi
              raporlamasını da biz yürütüyoruz; ayrı bir yerel firma aramanız
              gerekmez.
            </p>
          </div>
        </div>
      </section>

      {/* SONUÇ + CTA */}
      <section id="sonuc" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          Sonuç
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Dubai&apos;de şirket kurmak için gereken belgeler sandığınızdan
          azdır; asıl risk belgelerin tutarsızlığı ve banka hesabının
          takvimi. Belge setini hem lisans hem banka için tek bir tutarlı
          anlatıyla hazırlamak, süreyi kısaltmanın en güvenilir yoludur.
        </p>
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <p className="leading-8 text-gray-700">
            Şirketinizin faaliyetine uygun belge setini ve banka hazırlığını
            birlikte değerlendirelim. Önce{" "}
            <Link href="/destek-uygunluk-analizi" className="text-orange-600 underline">
              destek uygunluk analizimizle
            </Link>{" "}
            Türkiye tarafındaki teşvik ihtimalini görebilir, ardından{" "}
            <Link href="/yurt-disinda-sirket-kurulusu/dubai" className="text-orange-600 underline">
              Dubai şirket kuruluşu hizmetimizin
            </Link>{" "}
            kapsamını inceleyebilirsiniz.
          </p>
        </div>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/blog/dubaide-sirket-nasil-kurulur"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">YURT DIŞI ŞİRKET • BAE (DUBAİ) • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Dubai&apos;de (BAE) Şirket Nasıl Kurulur?</h3>
          </Link>
          <Link
            href="/blog/dubai-free-zone-mu-mainland-mi-maliyet-karsilastirma"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">YURT DIŞI ŞİRKET • BAE (DUBAİ) • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Dubai Free Zone mu Mainland mı? Maliyet Karşılaştırması</h3>
          </Link>
          <Link
            href="/blog/dubaide-sirket-kurma-maliyeti-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">YURT DIŞI ŞİRKET • BAE (DUBAİ) • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Dubai&apos;de Şirket Kurma Maliyeti 2026</h3>
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Dubai'de şirket kurmak için hangi belgeler gerekir?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Ortak ve yöneticilerin geçerli pasaportları, adres belgesi, ana sözleşme ve ortaklık yapısı, %25 ve üzeri pay sahibi gerçek kişiler için UBO bilgisi, seçilen faaliyetler, önerilen şirket unvanı ve ofis/flexi-desk sözleşmesi çekirdek setin parçalarıdır. Bölgeye ve faaliyete göre ek belge istenebilir.",
                },
              },
              {
                "@type": "Question",
                name: "Dubai'de şirket kaç günde kurulur?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "DMCC'nin resmî sayfasına göre free zone lisansı yaklaşık 10 iş gününde alınabilir. Mainland genellikle daha uzun sürer. Banka hesabı ve vize süreçleri lisanstan bağımsızdır ve haftalar alabilir.",
                },
              },
              {
                "@type": "Question",
                name: "Dubai'de şirket kurmak için orada yaşamak gerekir mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır, kuruluş uzaktan yürütülebilir. Ancak ikamet vizesi ve Emirates ID için tıbbi test ve biyometri kaydı BAE'de yapılmak zorundadır; birçok banka da yetkili imza sahibinin görüşmeye katılmasını ister.",
                },
              },
              {
                "@type": "Question",
                name: "Dubai şirketi için banka hesabı neden reddedilir?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "En sık nedenler fon kaynağının belgelenememesi, iş modelinin belirsizliği, karmaşık ortaklık yapısı ve lisans faaliyeti ile anlatılan iş arasındaki uyumsuzluktur. Banka kararı her başvuruda ayrı bir uyum değerlendirmesine dayanır.",
                },
              },
              {
                "@type": "Question",
                name: "Dubai'de şirket kurarsam otomatik olarak vize alır mıyım?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. Vize hakkı ofis tipine ve bölgeye göre belirlenen kotaya bağlıdır ve ayrı bir başvuruyla alınır. Şirket sahibi olmak uzun süreli oturum veya Golden Visa hakkı anlamına gelmez.",
                },
              },
              {
                "@type": "Question",
                name: "Dubai şirketinin kuruluş sonrası muhasebesini kim yapar?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Sistem Global Danışmanlık olarak kuruluşu da kuruluş sonrasındaki muhasebe, KDV beyanı ve kurumlar vergisi raporlamasını da biz yürütüyoruz; ayrı bir yerel firma aramanız gerekmez.",
                },
              },
            ],
          }),
        }}
      />
    </BlogLayout>
  );
}
