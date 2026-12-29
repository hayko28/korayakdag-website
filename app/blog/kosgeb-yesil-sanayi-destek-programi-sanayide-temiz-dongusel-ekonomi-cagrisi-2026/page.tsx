import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title:
    "KOSGEB Yeşil Sanayi Destek Programı 2026: 7 Milyon TL'ye Kadar Destekte Proje Başvurusu Rehberi | Koray Akdağ",
  description:
    "KOSGEB'in Dünya Bankası destekli Türkiye Yeşil Sanayi Projesi kapsamında açtığı Sanayide Temiz ve Döngüsel Ekonomi Teklif Çağrısı'nda (2026-01) ön başvurusu kabul edilen imalat KOBİ'leri 31 Ocak 2027'ye kadar proje başvurusu yapabiliyor. Proje başına 7 milyon TL'ye kadar, %70 oranında geri ödemeli destek, kapsam, şartlar, başvuru takvimi ve TÜBİTAK 1832 çağrısıyla karıştırılmaması gereken noktalarla resmî kaynaklara dayanan güncel rehber.",
  keywords: [
    "kosgeb yeşil sanayi destek programı",
    "sanayide temiz ve döngüsel ekonomi teklif çağrısı",
    "kosgeb yeşil dönüşüm destek 2026",
    "kosgeb 7 milyon tl destek",
    "kosgeb proje başvurusu nasıl yapılır",
    "türkiye yeşil sanayi projesi",
    "kosgeb geri ödemeli destek 2027",
  ],
  alternates: {
    canonical:
      "/blog/kosgeb-yesil-sanayi-destek-programi-sanayide-temiz-dongusel-ekonomi-cagrisi-2026",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="Ön Başvurunuz Kabul Edildiyse Şimdi Ne Yapmalısınız? KOSGEB Yeşil Sanayi Destek Programında Proje Başvurusu Rehberi"
      description="KOSGEB, Dünya Bankası destekli Türkiye Yeşil Sanayi Projesi kapsamında imalat KOBİ'lerine yönelik Sanayide Temiz ve Döngüsel Ekonomi Teklif Çağrısı'nı (2026-01) açtı. Ön başvurusu kabul edilen işletmeler 31 Ocak 2027'ye kadar proje başvurusunu tamamlayabiliyor. Destek tutarı, oranı, geri ödeme koşulları, kapsam ve sık karıştırılan noktalarla resmî kaynaklara dayanan güncel rehber."
      category="KOSGEB • YEŞİL SANAYİ DESTEK PROGRAMI • 2026/2027"
      date="Aralık 2026"
      readTime="12 Dakika"
      slug="kosgeb-yesil-sanayi-destek-programi-sanayide-temiz-dongusel-ekonomi-cagrisi-2026"
      coverImage="https://images.unsplash.com/photo-1786913507799-0ddbb3e7dbb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      programDurumu="acik"
      sonBasvuruTarihi="31 Ocak 2027"
      ctaHeading="Proje Başvuru Dosyanızı Birlikte Hazırlayalım"
      ctaText="Ön başvurusu kabul edilen işletmeniz için proje başvuru formu, bütçe tablosu ve gerekçelendirme metnini KBS üzerinden eksiksiz tamamlamak kurul değerlendirmesinin sonucunu doğrudan etkiliyor. Projenizi birlikte değerlendirelim."
    >
      {/* GİRİŞ */}
      <p className="mb-8 text-lg leading-9 text-gray-700">
        KOSGEB, Dünya Bankası destekli Türkiye Yeşil Sanayi Projesi kapsamında
        imalat sektöründeki küçük ve orta ölçekli işletmelere yönelik
        <strong> Sanayide Temiz ve Döngüsel Ekonomi Teklif Çağrısı&apos;nı</strong>{" "}
        (2026-01) devreye aldı. 16 Kasım - 9 Aralık 2026 tarihleri arasında
        yürütülen ön başvuru ve ön değerlendirme aşamasının ardından, sonuçları
        kabul edilen işletmeler şu anda <strong>proje başvurusu</strong>{" "}
        aşamasında. Bu yazıda, programın kapsamını, destek tutarını, geri
        ödeme koşullarını ve ön başvurusu kabul edilen bir işletmenin 31 Ocak
        2027&apos;ye kadar hangi adımları takip etmesi gerektiğini KOSGEB&apos;in
        resmî kaynaklarına dayanarak netleştiriyoruz.
      </p>

      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ Program, Dünya Bankası destekli <strong>Türkiye Yeşil Sanayi
            Projesi</strong>&apos;nin KOSGEB bileşeni; yalnızca{" "}
            <strong>NACE Rev.2.1 C bölümünde (imalat)</strong> faaliyet
            gösteren küçük ve orta ölçekli işletmelere açık, mikro işletmeler
            kapsam dışı.
          </li>
          <li>
            ✔ Destek üst limiti proje başına <strong>7.000.000 TL</strong>,
            destek oranı <strong>%70</strong>, proje süresi{" "}
            <strong>12 ay</strong>.
          </li>
          <li>
            ✔ Bu bir <strong>hibe değil, geri ödemeli destek</strong>; Sanayi
            ve Teknoloji Bakanı&apos;nın açıklamasına göre faizsiz, ilk 24 ayı
            ödemesiz olmak üzere toplam 36 ay vadeyle geri ödeniyor.
          </li>
          <li>
            ✔ Kapsam: enerji verimliliği, su verimliliği, hammadde
            verimliliği, sürdürülebilir atık geri dönüşümü, endüstriyel
            simbiyoz ve döngüsel ekonomi projeleri.
          </li>
          <li>
            ✔ <strong>Ön başvuru 9 Aralık 2026&apos;da kapandı.</strong> Şu an
            açık olan aşama, yalnızca ön başvurusu kabul edilen işletmelerin
            yapabileceği <strong>proje başvurusu</strong>; son tarih{" "}
            <strong>31 Ocak 2027</strong>.
          </li>
          <li>
            ✔ Aranan temel şartlar arasında en az 2 yıldır faaliyette olmak,
            geçerli Sanayi Sicil Belgesi, bilanço esasına göre defter tutmak
            ve asgari 1.000.000 TL proje bütçesi var.
          </li>
          <li>
            ✔ Aynı çatı proje kapsamında yürüyen <strong>TÜBİTAK 1832
            Sanayide Yeşil Dönüşüm Çağrısı</strong> farklı bir programdır;
            ikisini birbirine karıştırmamak gerekir.
          </li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="#program-nedir" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            1. Program Nedir, Kimler Başvurabilir?
          </Link>
          <Link href="#destek-tutari" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. Destek Tutarı, Oranı ve Geri Ödeme Koşulları
          </Link>
          <Link href="#hangi-projeler" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. Hangi Projeler Destekleniyor?
          </Link>
          <Link href="#takvim" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Başvuru Takvimi
          </Link>
          <Link href="#proje-basvurusu" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Ön Başvurum Kabul Edildi, Şimdi Ne Yapmalıyım?
          </Link>
          <Link href="#karistirmayin" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Karıştırmayın: KOSGEB mi, TÜBİTAK 1832 mi?
          </Link>
          <Link href="#dikkat" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            7. Dikkat Edilmesi Gerekenler
          </Link>
          <Link href="#kaynaklar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            8. Resmî Kaynaklar
          </Link>
          <Link href="#sss" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            9. Sık Sorulan Sorular
          </Link>
        </div>
      </div>

      {/* 1. PROGRAM NEDİR */}
      <section id="program-nedir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Program Nedir, Kimler Başvurabilir?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Yeşil Sanayi Destek Programı, KOSGEB ile Dünya Bankası arasında
          imzalanan kredi anlaşmasına dayanan, KOSGEB, TÜBİTAK ve Sanayi ve
          Teknoloji Bakanlığı&apos;nın ortak yürüttüğü Türkiye Yeşil Sanayi
          Projesi&apos;nin bir parçası. Projede KOSGEB&apos;in rolü,
          işletmelerin somut yeşil dönüşüm yatırımlarını (enerji/su/hammadde
          verimliliği, atık yönetimi, döngüsel ekonomi gibi) desteklemek;
          TÜBİTAK ise aynı çatı altında Ar-Ge ve inovasyon odaklı yeşil
          dönüşüm projelerini destekliyor.
        </p>
        <p className="mb-6 leading-8 text-gray-700">
          Program kapsamında 16 Kasım 2026&apos;da açılan ve Sanayi ve
          Teknoloji Bakanı Mehmet Fatih Kacır tarafından duyurulan{" "}
          <strong>Sanayide Temiz ve Döngüsel Ekonomi Teklif Çağrısı</strong>{" "}
          için başvuru koşulları şöyle özetlenebilir:
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            İşletme, <strong>NACE Rev.2.1 C bölümünde (imalat sanayi)</strong>{" "}
            faaliyet gösteren küçük veya orta ölçekli bir işletme (KOBİ)
            olmalı; mikro ölçekli işletmeler bu çağrı kapsamında başvuru
            yapamıyor.
          </li>
          <li>
            İşletme, başvuru tarihi itibarıyla <strong>en az 2 yıldır</strong>{" "}
            faaliyette olmalı.
          </li>
          <li>
            Ön başvuru tarihi itibarıyla geçerli bir{" "}
            <strong>Sanayi Sicil Belgesi</strong>&apos;ne sahip olmalı.
          </li>
          <li>
            Son onaylı mali yılda <strong>bilanço esasına</strong> göre defter
            tutmuş olmalı.
          </li>
          <li>
            <strong>Findeks kredi notu</strong> orta risk, düşük risk, iyi
            veya çok iyi grubunda yer almalı.
          </li>
          <li>
            Son onaylı bilançosu veya net satış hasılatı, başvurduğu proje
            bütçesinden <strong>yüksek</strong> olmalı.
          </li>
          <li>
            Proje bütçesi en az <strong>1.000.000 TL</strong> olmalı.
          </li>
        </ul>
        <p className="mt-8 leading-8 text-gray-700">
          Ayrıca programın genel yönergesine göre, işletme payının en az
          %75&apos;i özel sektöre ait olmalı (kamu veya kamuya ait kuruluşların
          hakimiyetinde olmamalı) ve işletmenin çevresel/sosyal risk açısından
          düşük veya orta seviyede değerlendirilmesi gerekiyor.
        </p>
      </section>

      {/* 2. DESTEK TUTARI */}
      <section id="destek-tutari" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. Destek Tutarı, Oranı ve Geri Ödeme Koşulları
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Sanayide Temiz ve Döngüsel Ekonomi Teklif Çağrısı, programın genel
          yönergesinde yer alan alt bileşen limitlerinden farklı olarak kendi
          özel üst limitini ve oranını belirliyor. KOSGEB&apos;in resmî
          program sayfasında yer alan bilgilere göre:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-4">Kriter</th>
                <th className="p-4">Tutar / Koşul</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Toplam çağrı bütçesi</td>
                <td className="p-4">3.000.000.000 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Proje başına destek üst limiti</td>
                <td className="p-4">7.000.000 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Destek oranı</td>
                <td className="p-4">%70</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Proje süresi</td>
                <td className="p-4">12 ay (genel yönergede 8-24 ay arası esnek)</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Destek niteliği</td>
                <td className="p-4">Geri ödemeli (hibe değil)</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-4 font-semibold">Asgari proje bütçesi</td>
                <td className="p-4">1.000.000 TL</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Sanayi ve Teknoloji Bakanı&apos;nın 17 Kasım 2026 tarihli
          duyurusuna göre destek faizsiz uygulanacak ve geri ödeme, ilk 24 ayı
          ödemesiz olmak üzere toplam 36 ay vadeyle yapılacak. Bu geri ödeme
          takviminin tam hukuki çerçevesi, KOSGEB&apos;in işletmeyle
          imzalayacağı taahhütname ve sözleşmede netleşiyor; bu nedenle kesin
          ödeme planınızı KOSGEB biriminizle teyit etmeniz önemli.
        </p>
        <p className="mt-6 leading-8 text-gray-700">
          Programın genel yönergesi ayrıca 6-7 Şubat 2023 depreminden
          etkilenen 11 il ve ilçelerinde faaliyet gösteren KOBİ&apos;ler için
          destek oranının azami <strong>%90&apos;a</strong> kadar
          çıkabileceğini öngörüyor; bu çağrıya özel olarak bu oranın
          uygulanıp uygulanmayacağını KOSGEB biriminizden ayrıca teyit edin.
        </p>
      </section>

      {/* 3. HANGİ PROJELER */}
      <section id="hangi-projeler" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Hangi Projeler Destekleniyor?
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          Çağrı, işletmenin üretim sürecinde kaynak kullanımını azaltan veya
          atığı değere dönüştüren somut yatırım projelerine odaklanıyor.
          Destek kapsamındaki altı ana başlık şöyle:
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">1.</span>{" "}
            <strong>Enerji verimliliği:</strong> üretim hatlarında enerji
            tüketimini azaltan makine/ekipman değişimi, izolasyon, geri
            kazanım sistemleri.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">2.</span>{" "}
            <strong>Su verimliliği:</strong> su tüketimini azaltan ve/veya
            arıtılmış suyu üretim sürecine geri kazandıran sistemler.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">3.</span>{" "}
            <strong>Hammadde verimliliği:</strong> yapay zekâ destekli süreç
            optimizasyonu dahil, hammadde kaybını azaltan uygulamalar.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">4.</span>{" "}
            <strong>Sürdürülebilir atık geri dönüşümü:</strong> üretim atığını
            yeniden değerlendiren veya bertaraf maliyetini azaltan sistemler.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">5.</span>{" "}
            <strong>Endüstriyel simbiyoz:</strong> bir işletmenin atığının
            veya yan ürününün başka bir işletme/sektör tarafından girdi
            olarak kullanılmasını sağlayan projeler.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">6.</span>{" "}
            <strong>Döngüsel ekonomi:</strong> ürün yaşam döngüsü yönetimi,
            makine modernizasyonu ve benzeri kapsamlı dönüşüm projeleri.
          </div>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Desteklenen proje gider kalemleri arasında personel, makine ve
          ekipman, yazılım ile danışmanlık/eğitim/test-analiz/belgelendirme
          gibi hizmet alımları yer alıyor. Buna karşılık gayrimenkul alımı,
          bina inşaatı, taşıt aracı alım ve kiralaması, projeyle
          ilişkilendirilmemiş personel giderleri ile vergi, stopaj, resim,
          harç ve sosyal güvenlik primleri yönerge gereği desteklenmiyor.
        </p>
      </section>

      {/* 4. TAKVİM */}
      <section id="takvim" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Başvuru Takvimi
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          Çağrı, art arda gelen aşamalardan oluşan bir süreçle işliyor. KOSGEB&apos;in
          resmî duyurusuna göre takvim şöyle:
        </p>
        <div className="space-y-4">
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">16 Kasım - 9 Aralık 2026</span>
            {" "}: Ön başvuru dönemi (tamamlandı).
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">10 - 18 Aralık 2026</span>
            {" "}: Birinci aşama (ön) değerlendirme.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">18 Aralık 2026</span>
            {" "}: Ön başvuru sonuçlarının açıklanması.
          </div>
          <div className="rounded-xl border-2 border-emerald-500 bg-emerald-50 p-5 font-semibold text-emerald-800">
            <span className="font-black text-emerald-600">21 Aralık 2026 - 31 Ocak 2027</span>
            {" "}: Proje başvurusu dönemi (şu anda açık aşama budur).
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">31 Mart 2027</span>
            {" "}: Desteklenecek işletmelerin ilan edilmesi (kurul değerlendirmesi sonucu).
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">1 Nisan 2027</span>
            {" "}: Program başlangıcı.
          </div>
        </div>
      </section>

      {/* 5. PROJE BAŞVURUSU */}
      <section id="proje-basvurusu" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Ön Başvurum Kabul Edildi, Şimdi Ne Yapmalıyım?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Ön başvurusu 18 Aralık 2026&apos;da kabul edilen işletmeler için asıl
          kritik aşama şimdi başlıyor: <strong>proje başvurusu</strong>.
          KOSGEB&apos;in yönergesine göre süreç şöyle işliyor:
        </p>
        <div className="space-y-4">
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">1.</span> KOBİ Bilgi
            Sistemi (KBS) üzerinden <strong>Proje Başvuru Formu</strong>&apos;nu
            doldurun: projenin amacı, kapsamı, hedefleri, çıktıları,
            faaliyet-zaman planı ve bütçesi birbiriyle tutarlı ve ilişkili
            olmalı.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">2.</span> Faaliyet-zaman
            planınızı KBS üzerinde <strong>4&apos;er aylık dönemler</strong>{" "}
            halinde oluşturun; proje süreniz 8 ay ile 24 ay arasında, 4&apos;ün
            katları şeklinde belirlenmeli.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">3.</span> Her gider
            kalemini, en çok ilgili olduğu faaliyetle ilişkilendirin; proje
            bütçesinin toplamı asgari 1.000.000 TL ve destek üst limiti olan 7
            milyon TL&apos;yi gider grubu bazında aşmamalı.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">4.</span> Danışmanlık,
            eğitim, test-analiz veya belgelendirme hizmeti alacaksanız, bu
            hizmetleri yalnızca yönergede tanımlanan yetkili hizmet
            sağlayıcılarından (üniversite, kamu kurumu, TSE, TÜRKAK akrediteli
            kuruluş, KOBİ Danışmanı gibi) temin edin.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">5.</span> Başvurunuzu,
            ilan edilen son tarihe (31 Ocak 2027) kadar KBS üzerinden{" "}
            <strong>onaylayın</strong>; onaylanmayan başvurular
            değerlendirmeye alınmıyor.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">6.</span> Fiyat
            araştırması belgelerinizi saklayın; KOSGEB yetkilileri gerekli
            görürse bu belgeleri talep edebiliyor.
          </div>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Proje başvurunuz KBS üzerinden kontrol edildikten sonra, teknik
          uygulanabilirlik, finansal sürdürülebilirlik, çevresel etki, sosyal
          etki, yasal uyum, ölçeklenebilirlik ve stratejik uygunluk
          kriterlerine göre bağımsız değerlendiricilerden oluşan kurul
          tarafından puanlanıyor; ortalama puanı 45&apos;in altında kalan
          projeler reddediliyor, 45 ve üzeri puan alanlar kurul gündemine
          alınıyor.
        </p>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Bu tür teklif çağrılarında en sık gözden kaçan nokta, proje
            başvuru formundaki faaliyet-zaman planı ile bütçe tablosunun
            birebir örtüşmesi gerektiğidir. Kurul, projeyi yalnızca teknik
            içeriğiyle değil, her gider kaleminin hangi faaliyetle
            ilişkilendirildiğiyle de değerlendiriyor. Bütçesi yüksek ama
            faaliyet gerekçesi zayıf bırakılan gider kalemleri, puanlamada
            &quot;bütçe ve risk yönetimi&quot; kriteri üzerinden düşük puan
            almaya ve dolayısıyla desteklenmeme riskine yol açıyor. Proje
            başvurusunu KBS&apos;ye yüklemeden önce her faaliyetin somut bir
            çıktıya, her gider kaleminin de somut bir faaliyete bağlanmış
            olmasını ayrıca kontrol etmek gerekiyor.
          </p>
        </div>
      </section>

      {/* 6. KARIŞTIRMAYIN */}
      <section id="karistirmayin" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Karıştırmayın: KOSGEB mi, TÜBİTAK 1832 mi?
        </h2>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-red-700">
            ⚠️ Karıştırmayın
          </h3>
          <p className="mb-4 leading-8 text-gray-700">
            Türkiye Yeşil Sanayi Projesi aynı anda hem KOSGEB hem de TÜBİTAK
            üzerinden yürüdüğü için, işletmeler bu iki programı sık sık
            birbirine karıştırıyor:
          </p>
          <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-red-500">
            <li>
              <strong>KOSGEB Yeşil Sanayi Destek Programı</strong> (bu
              yazının konusu), işletmenin üretim sürecinde kaynak
              verimliliğini artıran veya atığı değerlendiren{" "}
              <strong>somut yatırım</strong> projelerini destekliyor; destek
              geri ödemeli ve KOSGEB tarafından yürütülüyor.
            </li>
            <li>
              <strong>TÜBİTAK 1832 Sanayide Yeşil Dönüşüm Çağrısı</strong>,
              yeni bir ürün, süreç veya standart geliştirmeye yönelik{" "}
              <strong>Ar-Ge ve inovasyon</strong> projelerini destekliyor;
              başvuru, değerlendirme ve destek mekanizması tamamen farklı,
              ayrı bir kurum (TÜBİTAK) tarafından yürütülüyor.
            </li>
            <li>
              Bir işletme, projesinin niteliğine göre bu iki programdan
              yalnızca kendi kapsamına uyan birine başvurabilir; &quot;yeşil
              dönüşüm desteği&quot; aramasıyla karşılaşılan haberlerin hangi
              kuruma ait olduğunu başvurudan önce netleştirmek gerekiyor.
            </li>
          </ul>
        </div>
      </section>

      {/* 7. DİKKAT */}
      <section id="dikkat" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Dikkat Edilmesi Gerekenler
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Ön başvurusu kabul edilmeyen işletme bu çağrı için proje
            başvurusu yapamaz; bir sonraki çağrı dönemini takip etmesi gerekir
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Bu destek bir kredi/geri ödemeli yardımdır, hibe değildir; geri
            ödeme planınızı projeye başlamadan önce nakit akışınıza göre
            planlayın
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Sanayi Sicil Belgeniz güncel değilse başvuru öncesinde
            yenileyin, belge eksikliği başvuruyu KBS üzerinden otomatik
            engelliyor
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Findeks kredi notunuzu başvuru öncesi kontrol edin; orta riskin
            altındaki bir not başvuru koşulunu karşılamıyor
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Gayrimenkul, bina inşaatı, taşıt alımı ve kiralaması bu çağrı
            kapsamında desteklenmiyor; bütçenizi destekli gider gruplarına göre
            kurgulayın
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Geri ödeme faiz oranı ve kesin vade koşullarını KOSGEB&apos;in
            sizinle imzalayacağı taahhütname ve sözleşme üzerinden teyit edin
          </div>
        </div>
      </section>

      {/* 8. RESMİ KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. Resmî Kaynaklar
        </h2>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            <a
              href="https://www.kosgeb.gov.tr/site/tr/genel/destekdetay/9022/yesil-sanayi-destek-programi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              KOSGEB - Yeşil Sanayi Destek Programı Resmî Sayfası
            </a>
          </li>
          <li>
            <a
              href="https://www.kosgeb.gov.tr/site/tr/genel/detay/9508"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              KOSGEB - KOBİ&apos;lerin Yeşil Dönüşümüne 3 Milyar TL&apos;lik
              Destek (Resmî Duyuru)
            </a>
          </li>
          <li>
            <a
              href="https://webdosya.kosgeb.gov.tr/Content/Upload/Dosya/YE%C5%9E%C4%B0L%20SANAY%C4%B0%20DP/2026/Yes%CC%A7il_Sanayi_Destek_Program%C4%B1_Yo%CC%88nergesi_.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Yeşil Sanayi Destek Programı Yönergesi (Rev.No:04)
            </a>
          </li>
          <li>
            <a
              href="https://tubitak.gov.tr/tr/destekler/sanayi/ulusal-destek-programlari/1832-sanayide-yesil-donusum-cagrisi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              TÜBİTAK 1832 - Sanayide Yeşil Dönüşüm Çağrısı
            </a>
          </li>
        </ul>
      </section>

      {/* CTA */}
      <section className="mt-24">
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Proje Başvuru Dosyanızı Birlikte Hazırlayalım
          </h3>
          <p className="leading-8 text-gray-700">
            Ön başvurusu kabul edilen işletmenizin proje başvuru formunu,
            faaliyet-zaman planını ve bütçe gerekçelendirmesini KBS üzerinden
            kurulun puanlama kriterlerine uygun şekilde hazırlamak, 31 Ocak
            2027 son tarihine kadar tamamlanması gereken kritik bir iş.
            İşletmenizin projesini birlikte değerlendirelim.{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              Bizimle iletişime geçebilirsiniz.
            </Link>{" "}
            Ayrıca{" "}
            <Link href="/destek-uygunluk-analizi" className="text-orange-600 underline">
              Destek Uygunluk Analizi hizmetimizi
            </Link>{" "}
            ve{" "}
            <Link href="/kosgeb-danismanlik" className="text-orange-600 underline">
              KOSGEB danışmanlığı hizmetimizi
            </Link>{" "}
            inceleyebilirsiniz.
          </p>
        </div>
      </section>

      {/* 9. SSS */}
      <section id="sss" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          9. Sık Sorulan Sorular
        </h2>
        <div className="space-y-6">
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Ön başvuru dönemini kaçırdım, hâlâ başvurabilir miyim?
            </h3>
            <p className="leading-8 text-gray-700">
              Bu çağrı için ön başvuru 9 Aralık 2026&apos;da kapandı ve şu anda
              yalnızca ön başvurusu kabul edilen işletmeler proje başvurusu
              yapabiliyor. KOSGEB bu tür teklif çağrılarını periyodik olarak
              tekrarladığı için, programın resmî sayfasını takip ederek
              ileride açılacak yeni bir çağrı dönemine hazırlıklı olabilirsiniz.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Mikro ölçekli işletmeler bu çağrıdan yararlanabilir mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Program yönergesi, destek programından yalnızca küçük ve
              orta ölçekli işletmelerin (KOBİ) yararlanabileceğini, mikro
              ölçekli işletmelerin başvuru yapamayacağını açıkça belirtiyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Bu destek hibe mi, yoksa geri ödemeli bir kredi mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Geri ödemeli bir destektir, hibe değildir. Sanayi ve Teknoloji
              Bakanı&apos;nın açıklamasına göre destek faizsiz uygulanıyor ve
              geri ödeme, ilk 24 ayı ödemesiz olmak üzere toplam 36 ay vadeyle
              gerçekleştiriliyor. Kesin sözleşme koşullarını KOSGEB biriminizle
              teyit etmeniz gerekir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              KOSGEB Yeşil Sanayi Destek Programı ile TÜBİTAK&apos;ın 1832
              Sanayide Yeşil Dönüşüm Çağrısı aynı program mı?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. İkisi de Türkiye Yeşil Sanayi Projesi şemsiyesi altında
              yürüse de ayrı programlardır. KOSGEB programı somut yatırım
              projelerini, TÜBİTAK&apos;ın 1832 çağrısı ise Ar-Ge ve inovasyon
              odaklı projeleri destekler; başvuru ve değerlendirme süreçleri
              tamamen farklıdır.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Sanayi Sicil Belgem yoksa başvurabilir miyim?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Çağrının ön şartlarından biri, ön başvuru tarihi
              itibarıyla geçerli bir Sanayi Sicil Belgesi&apos;ne sahip
              olmaktır. Belgeniz yoksa veya güncel değilse, bir sonraki çağrı
              dönemine hazırlanırken önce bu belgeyi almanız/yenilemeniz
              gerekir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Proje bütçem asgari 1 milyon TL şartının altında kalıyor, ne
              yapmalıyım?
            </h3>
            <p className="leading-8 text-gray-700">
              Çağrı, asgari 1.000.000 TL proje bütçesi şartı arıyor. Bütçeniz
              bu tutarın altında kalıyorsa, bu çağrı kapsamında başvuru
              yapamazsınız; KOSGEB&apos;in daha küçük ölçekli yatırım ve
              işletme geliştirme programlarına (örneğin İş Geliştirme Destek
              Programı) bakmanız daha uygun olabilir.
            </p>
          </div>
        </div>
      </section>

      {/* SONUÇ */}
      <section id="sonuc" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          Sonuç
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          KOSGEB&apos;in Sanayide Temiz ve Döngüsel Ekonomi Teklif Çağrısı,
          imalat KOBİ&apos;lerinin enerji, su ve hammadde verimliliği gibi
          alanlarda yapacağı somut yatırımlar için proje başına 7 milyon
          TL&apos;ye kadar, %70 oranında geri ödemeli destek sunuyor. Ön
          başvuru dönemi kapanmış olsa da, kabul edilen işletmeler için asıl
          kritik iş şimdi başlıyor: 31 Ocak 2027&apos;ye kadar proje başvuru
          formunu, faaliyet-zaman planını ve bütçe gerekçelendirmesini kurulun
          değerlendirme kriterlerine uygun şekilde eksiksiz tamamlamak. Bu
          süreci iyi yöneten işletmeler için destek, üretim maliyetlerini
          kalıcı olarak azaltan bir yatırımın finansmanına dönüşebilir.
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar ve Hizmetler
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/kosgeb-danismanlik"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">HİZMET • KOSGEB DANIŞMANLIĞI</div>
            <h3 className="text-lg font-bold text-[#071A2F]">KOSGEB Danışmanlığı</h3>
          </Link>
          <Link
            href="/destek-uygunluk-analizi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">HİZMET • DESTEK UYGUNLUK ANALİZİ</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Destek Uygunluk Analizi</h3>
          </Link>
          <Link
            href="/blog/ab-skdm-cbam-turk-ihracatciyi-nasil-etkiliyor-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">SÜRDÜRÜLEBİLİRLİK • SKDM (CBAM) • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">SKDM (CBAM) Türk İhracatçıyı Nasıl Etkiliyor?</h3>
          </Link>
          <Link
            href="/blog/yesil-mutabakat-eylem-plani-2026-2030-guncellendi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">SÜRDÜRÜLEBİLİRLİK • YEŞİL MUTABAKAT • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Yeşil Mutabakat Eylem Planı 2026-2030</h3>
          </Link>
          <Link
            href="/blog/sanayi-sicil-belgesi-nasil-alinir-ssbs-basvuru-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">SANAYİ SİCİL BELGESİ • ÜRETİM ŞİRKETLERİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Sanayi Sicil Belgesi Nasıl Alınır?</h3>
          </Link>
          <Link
            href="/blog/kobi-tanimi-2026-siniflandirma-ve-destek-uygunlugu"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">KOBİ TANIMI • DEVLET DESTEKLERİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">2026 Güncel KOBİ Tanımı ve Sınıflandırma</h3>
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
                name: "Ön başvuru dönemini kaçırdım, hâlâ başvurabilir miyim?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Bu çağrı için ön başvuru 9 Aralık 2026'da kapandı ve şu anda yalnızca ön başvurusu kabul edilen işletmeler proje başvurusu yapabiliyor. KOSGEB bu tür teklif çağrılarını periyodik olarak tekrarladığı için, programın resmî sayfasını takip ederek ileride açılacak yeni bir çağrı dönemine hazırlıklı olabilirsiniz.",
                },
              },
              {
                "@type": "Question",
                name: "Mikro ölçekli işletmeler bu çağrıdan yararlanabilir mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. Program yönergesi, destek programından yalnızca küçük ve orta ölçekli işletmelerin (KOBİ) yararlanabileceğini, mikro ölçekli işletmelerin başvuru yapamayacağını açıkça belirtiyor.",
                },
              },
              {
                "@type": "Question",
                name: "Bu destek hibe mi, yoksa geri ödemeli bir kredi mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Geri ödemeli bir destektir, hibe değildir. Sanayi ve Teknoloji Bakanı'nın açıklamasına göre destek faizsiz uygulanıyor ve geri ödeme, ilk 24 ayı ödemesiz olmak üzere toplam 36 ay vadeyle gerçekleştiriliyor. Kesin sözleşme koşullarını KOSGEB biriminizle teyit etmeniz gerekir.",
                },
              },
              {
                "@type": "Question",
                name: "KOSGEB Yeşil Sanayi Destek Programı ile TÜBİTAK'ın 1832 Sanayide Yeşil Dönüşüm Çağrısı aynı program mı?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. İkisi de Türkiye Yeşil Sanayi Projesi şemsiyesi altında yürüse de ayrı programlardır. KOSGEB programı somut yatırım projelerini, TÜBİTAK'ın 1832 çağrısı ise Ar-Ge ve inovasyon odaklı projeleri destekler; başvuru ve değerlendirme süreçleri tamamen farklıdır.",
                },
              },
              {
                "@type": "Question",
                name: "Sanayi Sicil Belgem yoksa başvurabilir miyim?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. Çağrının ön şartlarından biri, ön başvuru tarihi itibarıyla geçerli bir Sanayi Sicil Belgesi'ne sahip olmaktır. Belgeniz yoksa veya güncel değilse, bir sonraki çağrı dönemine hazırlanırken önce bu belgeyi almanız/yenilemeniz gerekir.",
                },
              },
              {
                "@type": "Question",
                name: "Proje bütçem asgari 1 milyon TL şartının altında kalıyor, ne yapmalıyım?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Çağrı, asgari 1.000.000 TL proje bütçesi şartı arıyor. Bütçeniz bu tutarın altında kalıyorsa, bu çağrı kapsamında başvuru yapamazsınız; KOSGEB'in daha küçük ölçekli yatırım ve işletme geliştirme programlarına (örneğin İş Geliştirme Destek Programı) bakmanız daha uygun olabilir.",
                },
              },
            ],
          }),
        }}
      />
    </BlogLayout>
  );
}
