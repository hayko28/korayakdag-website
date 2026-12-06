import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title:
    "E-İhracat Desteğinde Yıllık Üst Sınır Başlıyor: 2027'de Destek Tutarınız Neden Yarıya İnebilir? | Koray Akdağ",
  description:
    "E-İhracat Destekleri Genelgesi 16 Kasım 2026'da değişti: 2027'den itibaren yıllık destek e-ihracat değerinin yarısını aşamayacak. Çevrim içi mağaza eşiği ve diğer yenilikler.",
  keywords: [
    "e-ihracat desteği 2027",
    "e-ihracat destek üst limiti",
    "e-ihracat desteği yıllık üst sınır",
    "çevrim içi mağaza desteği şartları",
    "5986 sayılı karar",
    "e-ihracat desteklerine ilişkin genelge",
    "e-ihracat destek programı nasıl başvurulur",
    "pazaryeri komisyon gideri desteği",
  ],
  alternates: {
    canonical: "/blog/e-ihracat-destegi-yillik-ust-sinir-2027",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="E-İhracat Desteğinde Yıllık Üst Sınır Başlıyor: 2027'de Destek Tutarınız Neden Yarıya İnebilir?"
      description="Ticaret Bakanlığı'nın E-İhracat Desteklerine İlişkin Genelgesi 16 Kasım 2026'da önemli noktalarda değişti: 1 Ocak 2027'den itibaren bir şirkete ödenecek yıllık toplam destek, o şirketin yıllık e-ihracat değerinin yarısını aşamayacak. Çevrim içi mağaza desteği eşiğinin 1 milyon dolardan 500 bin dolara inmesi, Madrid Sistemi'nde marka tescil kolaylığı, kullanılmayan destek yıllarının telafi hakkı ve ön onay iptal/yeniden başvuru imkânıyla 5986 sayılı Karar'a dayanan güncel rehber."
      category="TİCARET BAKANLIĞI • E-İHRACAT DESTEKLERİ • 2027"
      date="Aralık 2026"
      readTime="12 Dakika"
      slug="e-ihracat-destegi-yillik-ust-sinir-2027"
      coverImage="https://images.unsplash.com/photo-1722413890417-67b8ce3f4005?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      ctaHeading="E-İhracat Desteklerinden Ne Kadar Yararlanabileceğinizi Birlikte Hesaplayalım"
      ctaText="Yıllık e-ihracat değerinize göre yeni üst sınırın sizi nasıl etkileyeceğinden, çevrim içi mağaza ve pazaryeri komisyon gideri desteklerine başvuru sürecine kadar tüm adımları birlikte değerlendirelim."
    >
      {/* GİRİŞ */}
      <p className="mb-8 text-lg leading-9 text-gray-700">
        Yurt dışı pazaryerlerinde mağaza açan veya kendi e-ticaret sitesi
        üzerinden yurt dışına satış yapan şirketler için Ticaret
        Bakanlığı&apos;nın e-ihracat destek paketi, tanıtımdan pazaryeri
        komisyonuna kadar önemli bir maliyet avantajı sağlıyor. Bu paketin
        uygulama usul ve esaslarını belirleyen E-İhracat Desteklerine İlişkin
        Genelge, 16 Kasım 2026&apos;da hem lehte hem aleyhte sayılabilecek
        birkaç noktada değişti. En kritik değişiklik, 1 Ocak 2027&apos;den
        itibaren devreye girecek yeni bir yıllık üst sınır kuralı: artık bir
        şirkete bir takvim yılında ödenecek toplam destek, o şirketin aynı
        yıldaki toplam e-ihracat değerinin yarısını hiçbir şekilde aşamayacak.
        Bu yazıda, genelgenin güncel metnine ve destek sisteminin dayandığı
        5986 sayılı Karar&apos;a dayanarak değişenleri, hâlâ yürürlükte olan
        destek kalemlerini ve bir şirketin bu sistemden nasıl
        yararlanabileceğini anlatıyoruz.
      </p>

      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ <strong>Yeni Madde 20/A:</strong> 1 Ocak 2027&apos;den itibaren
            gerçekleştirilen faaliyetlere ilişkin başvurularda, bir şirkete bir
            takvim yılında ödenecek toplam e-ihracat destek tutarı, o şirketin
            aynı yıla ait toplam e-ihracat değerinin <strong>yarısını (%50)</strong>{" "}
            geçemez.
          </li>
          <li>
            ✔ Bu, mevcut destek bazındaki oran ve TL üst limitlerinin yerine
            geçmiyor; <strong>ayrı, ek bir tavan</strong>. Ayrıca 2026
            başında yürürlüğe giren ve her bir destek kaleminde ödenecek
            tutarın giderin <strong>%75&apos;ini</strong> aşamayacağını
            söyleyen kuralla karıştırılmamalı.
          </li>
          <li>
            ✔ <strong>Çevrim içi mağaza desteği eşiği</strong> düşürüldü:
            destekten yararlanmak için bir önceki yılki gümrük beyannamesi ve
            e-ticaret ihracat tutarı toplamının <strong>500.000 ABD
            doları</strong>&apos;nı aşması yeterli (önceden bu eşik daha
            yüksekti).
          </li>
          <li>
            ✔ Marka tescilinde Madrid Sistemi kolaylığı geldi: faaliyet
            Madrid Sistemi&apos;ne taraf ülkelere yönelikse, yurt dışı marka
            tescil başvurusunun <strong>sisteme taraf en az bir ülkeyi
            kapsaması</strong> yeterli sayılıyor.
          </li>
          <li>
            ✔ Destek ödemesine konu edilmeyen yıllar artık <strong>bir
            defaya mahsus</strong> olmak üzere destek süresinin sonuna
            ekleniyor; yani kullanılmayan bir destek yılı artık tamamen
            kaybolmuyor.
          </li>
          <li>
            ✔ Henüz ödeme alınmamış ön onaylar, talep üzerine
            <strong> iptal edilip yeniden başvurulabiliyor</strong>; bu durumda
            3 yıllık azami destek süresi yeni ön onay tarihinden yeniden
            başlıyor.
          </li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="#program-ne" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            1. E-İhracat Destek Programı Kısaca Nedir?
          </Link>
          <Link href="#degisiklikler" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. 16 Kasım 2026&apos;da Tam Olarak Ne Değişti?
          </Link>
          <Link href="#karistirmayin" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. Karıştırmayın: %75 Oran Tavanı ile Yeni %50 Yıllık Sınır
          </Link>
          <Link href="#hesaplama" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Yıllık Üst Sınır Nasıl Hesaplanıyor?
          </Link>
          <Link href="#destek-kalemleri" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Hâlâ Yürürlükte Olan Destek Kalemleri
          </Link>
          <Link href="#sartlar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Kimler Yararlanabilir, Genel Şartlar Neler?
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

      {/* 1. PROGRAM NE */}
      <section id="program-ne" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. E-İhracat Destek Programı Kısaca Nedir?
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          E-ihracat destekleri, 24 Ağustos 2022 tarihli ve 5986 sayılı
          Cumhurbaşkanı Kararı ile yürürlüğe konuldu. Karar; şirketlerin,
          perakende e-ticaret sitelerinin, pazaryerlerinin, B2B platformlarının
          ve bunların bir araya geldiği E-İhracat Konsorsiyumlarının yurt
          dışına dijital kanallardan satış yapma kapasitesini artırmaya
          yönelik giderlerini destekliyor. Kararın uygulama usul ve esasları
          ise Ticaret Bakanlığı tarafından yayımlanan ve düzenli olarak
          güncellenen <strong>E-İhracat Desteklerine İlişkin Genelge</strong>{" "}
          ile belirleniyor; bu yazının konusu olan 16 Kasım 2026 değişikliği
          de bu genelgede yapıldı.
        </p>
        <p className="leading-8 text-gray-700">
          Destek sisteminin işleyişi{" "}
          <Link href="/blog/e-kip-e-kolay-ihracat-platformu-nedir-nasil-kullanilir" className="text-orange-600 underline">
            E-KİP (e-Kolay İhracat Platformu)
          </Link>
          &apos;ndeki ücretsiz danışmanlık hizmetinden farklı: E-KİP bir
          yol gösterme ve bilgilendirme hizmeti, e-ihracat destekleri ise
          Destek Yönetim Sistemi (DYS) üzerinden başvurulan ve gerçek giderlere
          karşılık nakdi ödeme yapılan bir destek mekanizması.
        </p>
      </section>

      {/* 2. DEĞİŞİKLİKLER */}
      <section id="degisiklikler" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. 16 Kasım 2026&apos;da Tam Olarak Ne Değişti?
        </h2>
        <div className="space-y-4">
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">1.</span>{" "}
            <strong>Yeni yıllık üst sınır (Madde 20/A).</strong> Genelgeye
            eklenen bu madde, yararlanıcıya verilecek yıllık toplam destek
            tutarının, o yararlanıcının toplam e-ihracat değerinin yarısını
            geçemeyeceğini öngörüyor. Hesaplamada, ödeme belgesi tarihiyle aynı
            takvim yılına ait e-ihracat tutarı esas alınıyor. Yararlanıcının
            organik bağı bulunan şirketler veya aynı holding/şirketler
            topluluğu bünyesindeki bir şirket üzerinden gerçekleştirdiği
            e-ihracat da bu hesaba dahil ediliyor.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">2.</span>{" "}
            <strong>Çevrim içi mağaza desteği eşiği düştü (Madde 18).</strong>{" "}
            Yurt dışı pazaryerlerinde mağaza açılması ve hedef ülke e-ticaret
            paydaşlarından alınan hizmetlere yönelik destekten yararlanmak
            için aranan ihracat tutarı eşiği, bir önceki takvim yılındaki
            gümrük beyannamesi ihracatı ile e-ticaret olarak beyan edilen
            ihracatın toplamının <strong>500.000 ABD doları</strong>&apos;nı
            aşması şeklinde yeniden belirlendi.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">3.</span>{" "}
            <strong>Madrid Sistemi&apos;nde marka tescil kolaylığı
            (Madde 5/7).</strong> Destek kapsamındaki ürünlerin yurt dışı
            marka tescilinde, faaliyetin Dünya Fikri Mülkiyet Örgütü&apos;nün
            (WIPO) Madrid Sistemi&apos;ne taraf ülkelere yönelik olması
            halinde, tescil başvurusunun sisteme taraf ülkelerden en az
            birini kapsaması yeterli sayılıyor; her ülke için ayrı başvuru
            şartı aranmıyor.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">4.</span>{" "}
            <strong>Kullanılmayan destek yılı artık kaybolmuyor.</strong>{" "}
            Dijital pazaryeri tanıtım, e-ihracat tanıtım, sipariş karşılama,
            yurt dışı pazaryeri entegrasyon, çevrim içi mağaza ve pazaryeri
            komisyon gideri desteklerinin her birinde, destek süresi boyunca
            hiç ödeme alınmayan yıllar artık bir defaya mahsus olmak üzere
            destek süresinin sonuna ekleniyor.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">5.</span>{" "}
            <strong>Ön onay iptal ve yeniden başvuru hakkı (Madde 28/5).</strong>{" "}
            Destek ödemesi henüz yapılmamış bir ön onay, yararlanıcının talebi
            üzerine incelemeci kuruluş tarafından iptal edilebiliyor.
            İptalden sonra yeniden ön onay alınırsa, 3 yıllık azami destek
            süresi yeni ön onay tarihini takip eden ayın ilk gününden itibaren
            yeniden işlemeye başlıyor.
          </div>
        </div>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Bu değişiklikler arasında şirketlerin bütçe planlamasını en çok
            etkileyecek olanı yıllık üst sınır. Özellikle e-ihracata yeni
            başlayan veya e-ihracat hacmi henüz küçük olan şirketlerde, destek
            başvurusuna konu giderler (dijital pazaryeri tanıtımı, pazaryeri
            komisyonu, çevrim içi mağaza açılışı gibi) kendi e-ihracat
            değerlerine kıyasla orantısız büyük kalabiliyor. Böyle bir
            şirkette, destek kalemi bazında hesaplanan tutar yüksek çıksa
            bile, nihai ödeme yeni yıllık sınır nedeniyle beklenenin altında
            kalabilir. Bu yüzden 2027 bütçesi hazırlanırken, destek
            tutarının dayanak giderin değil, o yılki e-ihracat değerinin bir
            fonksiyonu olduğu gözden kaçırılmamalı.
          </p>
        </div>
      </section>

      {/* 3. KARIŞTIRMAYIN */}
      <section id="karistirmayin" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Karıştırmayın: %75 Oran Tavanı ile Yeni %50 Yıllık Sınır
        </h2>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-red-700">
            ⚠️ Karıştırmayın
          </h3>
          <p className="mb-4 leading-8 text-gray-700">
            E-ihracat destek sisteminde birbirine benzeyen ama farklı
            seviyelerde çalışan iki ayrı yüzde sınırı var:
          </p>
          <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-red-500">
            <li>
              <strong>%75 tavanı (gider bazlı, 17 Ocak 2026&apos;dan beri
              yürürlükte):</strong> 10881 sayılı Karar ile 5986 sayılı
              Karar&apos;a eklenen hükme göre, tek bir destek kalemi için
              ödenecek destek miktarı, o kalemdeki desteğe konu giderin
              %75&apos;ini hiçbir durumda aşamaz. Bu, &quot;tek bir harcama
              için ne kadar geri alabilirim&quot; sorusunun cevabı.
            </li>
            <li>
              <strong>%50 yıllık sınırı (toplam destek bazlı, 1 Ocak
              2027&apos;den itibaren):</strong> Yeni Madde 20/A ile gelen bu
              sınır, bir yıl içinde alınan <em>tüm destek kalemlerinin
              toplamını</em> şirketin aynı yıldaki toplam e-ihracat değeriyle
              karşılaştırıyor. Bu, &quot;bu yıl toplamda ne kadar destek
              alabilirim&quot; sorusunun cevabı.
            </li>
          </ul>
          <p className="mt-4 leading-8 text-gray-700">
            Bir şirket, tek tek her destek kaleminde %75 tavanını hiç
            aşmadan hesaplanmış olsa bile, kalemlerin toplamı yıllık e-ihracat
            değerinin yarısını geçiyorsa, 2027&apos;den itibaren bu toplam
            yine de yarıya indirilerek ödenecek.
          </p>
        </div>
      </section>

      {/* 4. HESAPLAMA */}
      <section id="hesaplama" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Yıllık Üst Sınır Nasıl Hesaplanıyor?
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          Kuralın işleyişini basit, varsayımsal bir örnekle göstermek faydalı
          olacak. Gerçek bir vaka değil, sadece hesaplama mantığını açıklayan
          bir örnektir:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-4">Kalem</th>
                <th className="p-4">Tutar</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">2027 yılı toplam e-ihracat değeri</td>
                <td className="p-4">10.000.000 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Yeni yıllık üst sınır (e-ihracat değerinin yarısı)</td>
                <td className="p-4">5.000.000 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">
                  Destek kalemleri bazında (her biri ayrı ayrı %75 tavanına uygun) hesaplanan toplam hak ediş
                </td>
                <td className="p-4">6.200.000 TL</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-4 font-semibold">Fiilen ödenecek nihai destek tutarı</td>
                <td className="p-4 font-bold text-orange-600">5.000.000 TL</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Bu örnekte, destek kalemlerinin her biri kendi içinde mevzuata uygun
          şekilde hesaplanmış olsa da, toplam hak ediş yıllık üst sınırı
          aştığı için fiilen ödenecek tutar 5.000.000 TL ile sınırlı kalıyor.
          Dolayısıyla e-ihracat hacmi büyüdükçe bu sınırın baskısı azalıyor;
          asıl etkilenen grup, destek başvurusuna konu giderleri kendi
          e-ihracat hacmine göre yüksek olan, genellikle e-ihracata yeni
          başlamış şirketler.
        </p>
      </section>

      {/* 5. DESTEK KALEMLERİ */}
      <section id="destek-kalemleri" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Hâlâ Yürürlükte Olan Destek Kalemleri
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          10881 sayılı Karar değişikliğiyle bazı destekler (depo kira
          desteği, e-ihracatı geliştirme projesi desteği, Türkiye E-İhracat
          Platformu desteği) yürürlükten kaldırıldı; genelgede bu maddeler
          artık &quot;mülga&quot; olarak işaretli. Güncel olarak aktif olan
          destek kalemleri şunlar:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-4">Destek Kalemi</th>
                <th className="p-4">Kapsadığı Giderler (özet)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Pazara giriş rapor desteği</td>
                <td className="p-4">Ülke/sektör/ürün/rakip analizi raporları, veri tabanı üyelikleri, dijital pazarlama raporları</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Dijital pazaryeri tanıtım desteği</td>
                <td className="p-4">Yurt dışı pazaryerlerinde tıklama başına ödeme, sipariş başına ödeme, görüntüleme reklamı, ürün yorum hizmeti giderleri</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">E-ihracat tanıtım desteği</td>
                <td className="p-4">Yurt dışına yönelik pazarlama/tanıtım faaliyetleri, sosyal medya etkileyicisi ve çevrim içi satış aracısı giderleri</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Sipariş karşılama hizmeti desteği</td>
                <td className="p-4">Yurt dışındaki sipariş karşılama/depolama giderleri; ilgili ülkedeki e-ticaret satışlarının %10&apos;una kadar</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Yurt dışı pazaryeri entegrasyon desteği</td>
                <td className="p-4">Platform entegrasyonu için yazılım geliştirme, bulut hizmeti, bakım-onarım ve platform açma giderleri</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Çevrim içi mağaza ve hedef ülke e-ticaret paydaşı desteği</td>
                <td className="p-4">Yurt dışı pazaryerinde mağaza açılışı, tasarımı, yıllık ödemeleri ve e-ticaret paydaşından alınan danışmanlık hizmetleri</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-4 font-semibold">Pazaryeri komisyon gideri desteği</td>
                <td className="p-4">Yurt dışı pazaryerlerine ödenen satış komisyonu giderleri</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Her kalemin kendi oran ve TL cinsinden üst limitleri, Bakanlığın
          ayrı yayımladığı &quot;Genelge Ekleri ve Destek Üst
          Limitleri&quot; sayfasında güncellenir; bu yazıda anlatılan %75 ve
          %50 sınırları, bu kalem bazlı limitlerin üzerine binen ayrı
          kontrol mekanizmalarıdır.
        </p>
      </section>

      {/* 6. ŞARTLAR */}
      <section id="sartlar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Kimler Yararlanabilir, Genel Şartlar Neler?
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          Destekten şirketler, perakende e-ticaret siteleri, pazaryerleri,
          B2B platformları ve E-İhracat Konsorsiyumları yararlanabiliyor.
          Genelgenin ön şartları şöyle özetlenebilir:
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            <Link href="/blog/ihracatci-birligine-uye-olmak-zorunlu-mu-2026" className="text-orange-600 underline">
              İlgili ihracatçı birliğine üye olmak
            </Link>{" "}
            ve Destek Yönetim Sistemi&apos;ne (DYS) kayıtlı olmak zorunlu.
          </li>
          <li>
            MERSİS kayıtlarının ve NACE kodunun güncel ve faaliyetle uyumlu
            olması gerekiyor; başvuru öncesinde bu bilgilerin doğruluğu
            kontrol edilmeli.
          </li>
          <li>
            Destek konusu ürünün Türk ürünü sayılması için üretimin
            tamamının veya önemli bir bölümünün Türkiye&apos;de
            gerçekleştirilmesi ya da marka/TURQUALITY® Destek Programı
            kapsamındaki markalara ait bir ürün olması aranıyor.
          </li>
          <li>
            Perakende e-ticaret siteleri ve pazaryerleri için ayrıca asgari
            satış hacmi, çevrim içi faaliyet geçmişi ve güven damgası gibi
            ek şartlar var; bu şartlar Genelgenin ilgili maddelerinde
            ayrıntılı olarak düzenleniyor.
          </li>
          <li>
            Bir yararlanıcı, aynı anda yalnızca tek bir statüyle (şirket,
            perakende e-ticaret sitesi, pazaryeri veya B2B platformu)
            destek kapsamında değerlendiriliyor.
          </li>
        </ul>
      </section>

      {/* 7. DİKKAT */}
      <section id="dikkat" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Dikkat Edilmesi Gerekenler
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ 2027 bütçenizi hazırlarken destek tutarını giderin değil, yıllık
            e-ihracat değerinizin yarısını üst sınır alarak planlayın
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Çevrim içi mağaza desteğine başvurmadan önce bir önceki yılki
            GB ve BGB ihracat tutarlarınızın 500.000 dolar eşiğini aşıp
            aşmadığını kontrol edin
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Ürünü kendiniz üretmiyor, tedarik ediyorsanız bunu ispatlayan
            fatura, tedarik sözleşmesi veya satış yetki belgesini hazır
            bulundurun
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Ödemeler banka hesabından yapılmalı; müşteri çeki veya elden
            yapılan ödemeler destek kapsamında değerlendirilmiyor
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Yurt dışında düzenlenmiş fatura ve sözleşmelerde Bakanlık yurt
            dışı temsilcisinin onayı gerekebileceğini unutmayın
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Organik bağı olan şirketlerin e-ihracat değeri de yıllık sınır
            hesabına dahil edildiğinden grup şirketlerinizin toplam tablosunu
            birlikte değerlendirin
          </div>
        </div>
      </section>

      {/* 8. KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. Resmî Kaynaklar
        </h2>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            <a
              href="https://ticaret.gov.tr/data/6447baf113b8761694f892bb/E-%C4%B0HRACAT%20DESTEKLER%C4%B0NE%20%C4%B0L%C4%B0%C5%9EK%C4%B0N%20GENELGE%2016.11.2026.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Ticaret Bakanlığı: E-İhracat Desteklerine İlişkin Genelge
              (16.11.2026 güncel sürüm)
            </a>
          </li>
          <li>
            <a
              href="https://ticaret.gov.tr/destekler/e-ihracat-destekleri"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Ticaret Bakanlığı: E-İhracat Destekleri (program sayfası, 5986
              sayılı Karar ve genelge ekleri)
            </a>
          </li>
          <li>
            <a
              href="https://www.resmigazete.gov.tr/eskiler/2026/01/20260117-9.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Resmî Gazete: 17 Ocak 2026 tarihli ve 33140 sayılı, 10881 sayılı
              Karar (E-İhracat Destekleri Hakkında Kararda Değişiklik)
            </a>
          </li>
        </ul>
      </section>

      {/* CTA */}
      <section className="mt-24">
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 E-İhracat Desteklerinden Ne Kadar Yararlanabileceğinizi
            Birlikte Hesaplayalım
          </h3>
          <p className="leading-8 text-gray-700">
            Yıllık e-ihracat değerinizin yeni üst sınırı nasıl etkileyeceğini,
            hangi destek kalemlerinde başvuru şartlarını taşıdığınızı ve
            DYS üzerindeki başvuru sürecinizi birlikte değerlendirelim.{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              Bizimle iletişime geçebilirsiniz.
            </Link>{" "}
            Ayrıca{" "}
            <Link href="/destek-uygunluk-analizi" className="text-orange-600 underline">
              Destek Uygunluk Analizi hizmetimizi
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
              Yeni yıllık üst sınır kuralı ne zaman uygulanmaya başlıyor?
            </h3>
            <p className="leading-8 text-gray-700">
              Genelgenin geçici 3&apos;üncü maddesine göre, yıllık üst sınırı
              düzenleyen Madde 20/A, 1 Ocak 2027 tarihinden itibaren
              gerçekleştirilen faaliyetlere yönelik destek başvurularında
              uygulanıyor. 2026 yılında gerçekleştirilen faaliyetler bu
              sınırdan etkilenmiyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              %50 yıllık sınır ile %75 oran tavanı aynı şey mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. %75, tek bir destek kalemindeki giderin en fazla ne
              kadarının ödenebileceğini sınırlıyor (10881 sayılı Karar, 17
              Ocak 2026&apos;dan beri yürürlükte). %50 ise bir yıl içinde
              alınan tüm destek kalemlerinin toplamını, şirketin o yılki
              toplam e-ihracat değeriyle karşılaştıran ayrı ve daha üst
              seviyede bir sınır.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Çevrim içi mağaza desteğine başvurmak için ne kadar e-ihracat
              yapmış olmam gerekiyor?
            </h3>
            <p className="leading-8 text-gray-700">
              16 Kasım 2026 değişikliğiyle, bir önceki takvim yılındaki gümrük
              beyannamesi ihracatınız ile e-ticaret olarak beyan ettiğiniz
              ihracat tutarınızın toplamının 500.000 ABD dolarını aşması
              yeterli.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Destek süremde hiç ödeme almadığım bir yıl varsa bu hakkım
              kayboluyor mu?
            </h3>
            <p className="leading-8 text-gray-700">
              Artık hayır. 16 Kasım 2026 değişikliğiyle, destek süresi
              boyunca hiçbir ödemeye konu edilmeyen yıllar, bir defaya mahsus
              olmak üzere destek süresinin sonuna ekleniyor; böylece
              kullanılmayan bir yıl tamamen kaybolmuyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Ön onay aldım ama henüz destek ödemesi almadım; vazgeçip
              yeniden başvurabilir miyim?
            </h3>
            <p className="leading-8 text-gray-700">
              Evet. Madde 28&apos;in beşinci fıkrası uyarınca, destek
              ödemesi henüz yapılmamış bir ön onay, talebiniz üzerine
              incelemeci kuruluş tarafından iptal edilebiliyor. Yeniden ön
              onay alırsanız, 3 yıllık azami destek süreniz yeni ön onay
              tarihinden itibaren baştan işlemeye başlıyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Marka tescilimi her hedef ülkede ayrı ayrı mı yaptırmam
              gerekiyor?
            </h3>
            <p className="leading-8 text-gray-700">
              Hedef ülkeleriniz Madrid Sistemi&apos;ne taraf ülkelerden
              oluşuyorsa hayır. Güncellenen Madde 5/7&apos;ye göre, yurt dışı
              marka tescil başvurunuzun Madrid Sistemi&apos;ne taraf
              ülkelerden en az birini kapsaması, destek kapsamındaki tüm
              Madrid Sistemi ülkeleri için yeterli sayılıyor.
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
          E-ihracat destek paketi, yurt dışına dijital kanallardan satış yapan
          şirketler için hâlâ ciddi bir maliyet avantajı sunuyor; ama 16 Kasım
          2026 değişikliğiyle birlikte sistem artık tek tek giderleri değil,
          şirketin toplam e-ihracat performansını da dikkate alan bir mantığa
          doğru evriliyor. 2027&apos;den itibaren devreye girecek yıllık üst
          sınır, özellikle e-ihracat hacmi henüz küçük olan şirketlerin
          bütçe planlamasını doğrudan etkileyecek. Buna karşılık çevrim içi
          mağaza desteğindeki düşük eşik, Madrid Sistemi kolaylığı ve
          kullanılmayan yılların telafi hakkı, destekten daha fazla şirketin
          ve daha esnek şekilde yararlanmasını sağlıyor. Başvuru öncesinde
          hem kalem bazlı hem de yıllık toplam sınırı birlikte hesaplamak,
          sürpriz bir ödeme kesintisiyle karşılaşmamak için şart.
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar ve Hizmetler
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/destek-uygunluk-analizi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">HİZMET • DESTEK UYGUNLUK ANALİZİ</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Destek Uygunluk Analizi</h3>
          </Link>
          <Link
            href="/blog/e-kip-e-kolay-ihracat-platformu-nedir-nasil-kullanilir"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">TİCARET BAKANLIĞI • E-İHRACAT PLATFORMU • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">E-KİP (e-Kolay İhracat Platformu) Nedir?</h3>
          </Link>
          <Link
            href="/blog/e-ihracat-amazon-etsy-trendyol-global-satisa-nasil-baslanir"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">E-İHRACAT • PAZARYERİ SATIŞI</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Amazon, Etsy, Trendyol Global: Satışa Nasıl Başlanır?</h3>
          </Link>
          <Link
            href="/blog/ihracatci-birligine-uye-olmak-zorunlu-mu-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">İHRACAT DESTEKLERİ • İHRACATÇI BİRLİĞİ ÜYELİĞİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">İhracatçı Birliğine Üye Olmak Zorunlu mu?</h3>
          </Link>
          <Link
            href="/blog/madrid-protokolu-yurt-disinda-marka-tescili-nasil-yapilir"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">MARKA VE FİKRİ MÜLKİYET • YURT DIŞI TESCİL • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Madrid Protokolü ile Yurt Dışında Marka Tescili</h3>
          </Link>
          <Link
            href="/blog/pazara-giris-belgesi-destegi-sertifika-ruhsat-giderleri-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">TİCARET BAKANLIĞI • PAZARA GİRİŞ BELGESİ DESTEĞİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Pazara Giriş Belgesi Desteği</h3>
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
                name: "Yeni yıllık üst sınır kuralı ne zaman uygulanmaya başlıyor?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Genelgenin geçici 3'üncü maddesine göre, yıllık üst sınırı düzenleyen Madde 20/A, 1 Ocak 2027 tarihinden itibaren gerçekleştirilen faaliyetlere yönelik destek başvurularında uygulanıyor. 2026 yılında gerçekleştirilen faaliyetler bu sınırdan etkilenmiyor.",
                },
              },
              {
                "@type": "Question",
                name: "%50 yıllık sınır ile %75 oran tavanı aynı şey mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. %75, tek bir destek kalemindeki giderin en fazla ne kadarının ödenebileceğini sınırlıyor (10881 sayılı Karar, 17 Ocak 2026'dan beri yürürlükte). %50 ise bir yıl içinde alınan tüm destek kalemlerinin toplamını, şirketin o yılki toplam e-ihracat değeriyle karşılaştıran ayrı ve daha üst seviyede bir sınır.",
                },
              },
              {
                "@type": "Question",
                name: "Çevrim içi mağaza desteğine başvurmak için ne kadar e-ihracat yapmış olmam gerekiyor?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "16 Kasım 2026 değişikliğiyle, bir önceki takvim yılındaki gümrük beyannamesi ihracatınız ile e-ticaret olarak beyan ettiğiniz ihracat tutarınızın toplamının 500.000 ABD dolarını aşması yeterli.",
                },
              },
              {
                "@type": "Question",
                name: "Destek süremde hiç ödeme almadığım bir yıl varsa bu hakkım kayboluyor mu?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Artık hayır. 16 Kasım 2026 değişikliğiyle, destek süresi boyunca hiçbir ödemeye konu edilmeyen yıllar, bir defaya mahsus olmak üzere destek süresinin sonuna ekleniyor; böylece kullanılmayan bir yıl tamamen kaybolmuyor.",
                },
              },
              {
                "@type": "Question",
                name: "Ön onay aldım ama henüz destek ödemesi almadım; vazgeçip yeniden başvurabilir miyim?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Evet. Madde 28'in beşinci fıkrası uyarınca, destek ödemesi henüz yapılmamış bir ön onay, talebiniz üzerine incelemeci kuruluş tarafından iptal edilebiliyor. Yeniden ön onay alırsanız, 3 yıllık azami destek süreniz yeni ön onay tarihinden itibaren baştan işlemeye başlıyor.",
                },
              },
              {
                "@type": "Question",
                name: "Marka tescilimi her hedef ülkede ayrı ayrı mı yaptırmam gerekiyor?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hedef ülkeleriniz Madrid Sistemi'ne taraf ülkelerden oluşuyorsa hayır. Güncellenen Madde 5/7'ye göre, yurt dışı marka tescil başvurunuzun Madrid Sistemi'ne taraf ülkelerden en az birini kapsaması, destek kapsamındaki tüm Madrid Sistemi ülkeleri için yeterli sayılıyor.",
                },
              },
            ],
          }),
        }}
      />
    </BlogLayout>
  );
}
