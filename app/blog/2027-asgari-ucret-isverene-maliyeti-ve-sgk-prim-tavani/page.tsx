import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title:
    "2027 Asgari Ücret Belli Oldu: İşverene Aylık Maliyet ve SGK Prim Tavanına Etkisi Ne Oldu? | Koray Akdağ",
  description:
    "Asgari Ücret Tespit Komisyonu'nun 22 Aralık 2026 tarihli ve 2026/1 sayılı kararı, 25 Aralık 2026 tarihli ve 33471 sayılı Resmî Gazete'de yayımlandı: 2027'de brüt asgari ücret 42.966 TL, net asgari ücret 36.521,10 TL oldu. SGK primine esas kazanç tavanının 386.694 TL'ye çıkması, işverene toplam maliyet senaryoları ve şirketlerin yıl başı öncesi kontrol etmesi gerekenlerle resmî kaynaklara dayanan güncel rehber.",
  keywords: [
    "2027 asgari ücret ne kadar oldu",
    "2027 asgari ücret işverene maliyeti",
    "asgari ücret tespit komisyonu kararı 2027",
    "SGK prime esas kazanç tavanı 2027",
    "2027 net asgari ücret",
    "asgari ücret desteği 2027",
    "33471 sayılı Resmî Gazete",
    "2027 bordro parametreleri",
  ],
  alternates: {
    canonical: "/blog/2027-asgari-ucret-isverene-maliyeti-ve-sgk-prim-tavani",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="2027 Asgari Ücret Belli Oldu: İşverene Aylık Maliyet ve SGK Prim Tavanına Etkisi Ne Oldu?"
      description="Asgari Ücret Tespit Komisyonu'nun 22 Aralık 2026 tarihli ve 2026/1 sayılı kararı, 25 Aralık 2026 tarihli ve 33471 sayılı Resmî Gazete'de yayımlandı. 2027'de brüt asgari ücret 42.966 TL, net asgari ücret 36.521,10 TL oldu. Bu yazıda kararın dayanağını, SGK primine esas kazanç tavanının neden 386.694 TL'ye çıktığını, işverene toplam aylık maliyet senaryolarını ve şirketlerin yıl başı öncesi kontrol etmesi gereken noktaları resmî kaynaklara dayanarak anlatıyoruz."
      category="SGK VE BORDRO • 2027 ASGARİ ÜCRET • İŞVEREN MALİYETİ"
      date="Aralık 2026"
      readTime="12 Dakika"
      slug="2027-asgari-ucret-isverene-maliyeti-ve-sgk-prim-tavani"
      coverImage="https://images.unsplash.com/photo-1631511258193-252ab3da6b8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      ctaHeading="2027 Bordro Parametrelerinizi ve SGK Teşvik Hesaplarınızı Birlikte Güncelleyelim"
      ctaText="Yeni asgari ücrete göre prime esas kazanç tavanınızı, işveren maliyetinizi ve varsa yararlandığınız SGK prim indirimlerinin tutarını birlikte gözden geçirir, bordro ve SGK süreçlerinizi Sistem Global Danışmanlık olarak biz yürütürüz."
    >
      {/* GİRİŞ */}
      <p className="mb-8 text-lg leading-9 text-gray-700">
        Her yıl Aralık ayının son haftası, Türkiye&apos;deki hemen her işveren
        için aynı soruyu gündeme getirir: yeni asgari ücret ne kadar oldu ve
        bu, şirketin bordro maliyetini nasıl etkileyecek? 2027 için bu soru,{" "}
        <strong>Asgari Ücret Tespit Komisyonu</strong>&apos;nun 22 Aralık
        2026 tarihli toplantısının ardından yanıtlandı. Karar, 25 Aralık 2026
        tarihli ve <strong>33471 sayılı Resmî Gazete</strong>&apos;de
        yayımlanarak yürürlüğe girdi. Ancak rakam sadece bordro çalışanının
        maaşıyla sınırlı değil; SGK primine esas kazanç tavanından işsizlik
        sigortası primine, teşvik tutarlarından yıllık bütçe planlamasına
        kadar pek çok kalemi birden etkiliyor. Bu yazıda kararın resmî
        dayanağını, güncel tutarları ve şirketlerin yıl başı öncesi kontrol
        etmesi gereken noktaları anlatıyoruz.
      </p>

      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ 2027&apos;de <strong>brüt asgari ücret 42.966,00 TL/ay</strong>{" "}
            (günlük 1.432,20 TL), <strong>net asgari ücret 36.521,10 TL/ay</strong>{" "}
            oldu. Karar 1 Ocak - 31 Aralık 2027 döneminde geçerli.
          </li>
          <li>
            ✔ Karar, Asgari Ücret Tespit Komisyonu&apos;nun 22/12/2026
            tarihli ve <strong>2026/1 sayılı kararı</strong> olarak, 25
            Aralık 2026 tarihli ve 33471 sayılı Resmî Gazete&apos;de
            yayımlandı.
          </li>
          <li>
            ✔ SGK primine esas kazanç (PEK) tavanı, brüt asgari ücretin 9
            katı olarak hesaplanıyor (7566 sayılı Kanun madde 24) ve
            2027&apos;de <strong>386.694,00 TL/ay</strong>&apos;a çıktı
            (2026&apos;da 297.270,00 TL idi).
          </li>
          <li>
            ✔ Asgari ücretli bir çalışanın işverene aylık toplam maliyeti,
            uygulanan SGK prim indirimine göre yaklaşık{" "}
            <strong>51.022 TL ile 53.170 TL</strong> arasında değişiyor.
          </li>
          <li>
            ✔ Çalışma Bakanı Vedat Işıkhan&apos;ın açıklamasına göre asgari
            ücret desteği 2027&apos;de aylık <strong>2.270 TL</strong>&apos;ye
            çıkarıldı (2026&apos;da 1.270 TL idi); uygulamanın tam usul ve
            esasları ayrı bir düzenlemeyle netleşecek.
          </li>
          <li>
            ✔ Kıdem tazminatı tavanı, asgari ücrete değil memur maaş
            katsayısına bağlı; 2027&apos;nin ilk altı ayına ait tavan Ocak
            ayında ayrıca açıklanacak.
          </li>
          <li>
            ✔ Şirketlerin 1 Ocak 2027&apos;den itibaren bordro sistemlerini,
            SGK prim indirimi hesaplamalarını ve yıllık bütçe projeksiyonlarını
            yeni tutarlara göre güncellemesi gerekiyor.
          </li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="#karar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            1. Asgari Ücret Tespit Komisyonu Kararı Ne Diyor?
          </Link>
          <Link href="#tutarlar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. 2027 Brüt ve Net Asgari Ücret Tutarları
          </Link>
          <Link href="#pek-tavani" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. SGK Primine Esas Kazanç Tavanı Neden Bu Kadar Arttı?
          </Link>
          <Link href="#isveren-maliyeti" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. İşverene Toplam Aylık Maliyet Ne Kadar Oldu?
          </Link>
          <Link href="#destek" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Asgari Ücret Desteği 2027&apos;de Ne Durumda?
          </Link>
          <Link href="#yapilmasi-gerekenler" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Şirketlerin Yıl Başı Öncesi Yapması Gerekenler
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

      {/* 1. KARAR */}
      <section id="karar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Asgari Ücret Tespit Komisyonu Kararı Ne Diyor?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Asgari ücret, 4857 sayılı İş Kanunu&apos;nun 39. maddesi uyarınca
          işçi, işveren ve Devlet temsilcilerinden oluşan Asgari Ücret Tespit
          Komisyonu tarafından belirleniyor. Komisyon, 2027 yılı için
          yaptığı görüşmeleri 22 Aralık 2026&apos;da tamamladı ve kararını
          oy birliğiyle aldı. Karar, Asgari Ücret Yönetmeliği&apos;nin 6. ve
          11. maddelerine dayanıyor ve <strong>22/12/2026 tarihli, 2026/1
          sayılı</strong> karar olarak, <strong>25 Aralık 2026 tarihli ve
          33471 sayılı Resmî Gazete</strong>&apos;de yayımlandı.
        </p>
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8">
          <h3 className="mb-4 text-xl font-bold text-[#071A2F]">
            Karar özeti
          </h3>
          <ul className="ml-6 list-disc space-y-2 text-gray-700 marker:text-orange-500">
            <li>Karar no: 2026/1</li>
            <li>Karar tarihi: 22 Aralık 2026</li>
            <li>Resmî Gazete: 25 Aralık 2026, Sayı 33471</li>
            <li>Yürürlük: 1 Ocak 2027 - 31 Aralık 2027</li>
            <li>Günlük brüt asgari ücret: 1.432,20 TL</li>
            <li>Aylık brüt asgari ücret: 42.966,00 TL</li>
          </ul>
        </div>
      </section>

      {/* 2. TUTARLAR */}
      <section id="tutarlar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. 2027 Brüt ve Net Asgari Ücret Tutarları
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Brüt tutar, işverenin bordroya yansıttığı ve SGK primi ile gelir
          vergisinin üzerinden hesaplandığı tutar. Net tutar ise asgari
          ücrete tanınan gelir vergisi ve damga vergisi istisnası sonrasında
          çalışanın eline geçen miktar. 2026 ile karşılaştırmalı tablo
          şöyle:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Kalem</th>
                <th className="p-5">2026</th>
                <th className="p-5">2027</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Günlük brüt asgari ücret</td>
                <td className="p-5">1.101,00 TL</td>
                <td className="p-5">1.432,20 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Aylık brüt asgari ücret</td>
                <td className="p-5">33.030,00 TL</td>
                <td className="p-5"><strong>42.966,00 TL</strong></td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Aylık net asgari ücret</td>
                <td className="p-5">28.080,16 TL (yaklaşık)</td>
                <td className="p-5"><strong>36.521,10 TL</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm leading-7 text-gray-500">
          Not: 2026 net tutarı kıyaslama amacıyla yaklaşık olarak verilmiştir;
          2027 brüt ve net tutarları Asgari Ücret Tespit Komisyonu&apos;nun
          resmî kararında doğrudan açıklanmıştır.
        </p>
      </section>

      {/* 3. PEK TAVANI */}
      <section id="pek-tavani" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. SGK Primine Esas Kazanç Tavanı Neden Bu Kadar Arttı?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Asgari ücretteki artış, yalnızca düşük ücretli çalışanları değil,
          tavana yakın veya tavanın üzerinde kazanan çalışanların da
          maliyetini etkiliyor. Bunun nedeni, SGK primine esas kazanç (PEK)
          üst sınırının (tavanının) doğrudan asgari ücrete bağlı olması.
          7566 sayılı Kanun&apos;un 5510 sayılı Kanun&apos;un 82. maddesinde
          yaptığı değişiklikle, 1 Ocak 2026&apos;dan itibaren bu çarpan
          7,5 kattan <strong>9 kata</strong> yükseltildi. Bu değişiklik
          2027&apos;de de geçerliliğini koruyor.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Kalem</th>
                <th className="p-5">2026</th>
                <th className="p-5">2027</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Brüt aylık asgari ücret (taban)</td>
                <td className="p-5">33.030,00 TL</td>
                <td className="p-5">42.966,00 TL</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">PEK tavanı (asgari ücret × 9)</td>
                <td className="p-5">297.270,00 TL</td>
                <td className="p-5"><strong>386.694,00 TL</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 leading-8 text-gray-700">
          Pratik sonucu şu: tavanın üzerinde brüt ücret alan bir çalışanın
          2026&apos;da prime tabi tutulan en yüksek kısmı 297.270 TL iken,
          2027&apos;de bu sınır 386.694 TL&apos;ye çıkıyor. Hem işveren hem
          işçi primi bu tavana kadar hesaplandığı için, üst gelir grubundaki
          çalışanlarda işveren prim maliyeti de aynı oranda artıyor.
          İşsizlik sigortası primi de aynı tavana tabi.
        </p>
      </section>

      {/* 4. İŞVEREN MALİYETİ */}
      <section id="isveren-maliyeti" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. İşverene Toplam Aylık Maliyet Ne Kadar Oldu?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Asgari ücretli bir çalışanın işverene toplam maliyeti, brüt
          ücretin üzerine SGK işveren primi (%21,75) ve işsizlik sigortası
          işveren payının (%2) eklenmesiyle hesaplanıyor. Ancak işyerinin
          hangi SGK prim indiriminden yararlandığına göre bu toplam
          değişiyor. Resmî oranlara dayanan hesaplamaya göre 2027 Ocak ayı
          için üç senaryo şöyle:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Senaryo</th>
                <th className="p-5">İşverene Aylık Toplam Maliyet</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">
                  İmalat sektörü, 5 puanlık prim indirimi uygulanıyor
                </td>
                <td className="p-5">51.022,13 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">
                  Diğer sektörler, genel 2 puanlık prim indirimi uygulanıyor
                </td>
                <td className="p-5">52.311,11 TL</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">
                  Hiçbir prim indirimi uygulanmıyor
                </td>
                <td className="p-5">53.170,43 TL</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm leading-7 text-gray-500">
          Not: Bu rakamlar, resmî SGK ve işsizlik sigortası prim oranları
          esas alınarak hesaplanmıştır ve asgari ücret desteği tutarı henüz
          düşülmemiştir; destek sonrası net maliyet, işyerinizin destek
          kapsamına ve prim gün sayısına göre değişir. İmalat sektöründeki
          5 puanlık indirimin kapsamını ve 2027 sonuna kadar uzatıldığını{" "}
          <Link
            href="/blog/imalat-sektorunde-5-puanlik-sgk-prim-indirimi-2027-sonuna-uzatildi"
            className="text-orange-600 underline"
          >
            ilgili yazımızda
          </Link>{" "}
          ayrıca ele aldık.
        </p>
      </section>

      {/* 5. DESTEK */}
      <section id="destek" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Asgari Ücret Desteği 2027&apos;de Ne Durumda?
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          Çalışma ve Sosyal Güvenlik Bakanı Vedat Işıkhan, komisyon
          görüşmeleri sırasında asgari ücret desteğinin 2027&apos;de aylık{" "}
          <strong>2.270 TL</strong>&apos;ye çıkarılacağını açıkladı (2026
          yılında bu tutar 1.270 TL olarak uygulanıyordu). Destek, çalışanın
          hesabına değil işverenin SGK prim borcuna mahsup ediliyor ve
          uygun prim gün sayısı ile yasal yararlanma şartlarına göre
          hesaplanıyor.
        </p>
        <p className="leading-8 text-gray-700">
          Bu açıklama henüz bir Bakan beyanı niteliğinde; desteğin tam
          uygulama usul ve esasları, kapsamı ve varsa yeni şartları ayrı
          bir Cumhurbaşkanı Kararı veya SGK genelgesiyle netleşecek. Bordro
          planlamanızda kesin tutarı kullanmadan önce bu düzenlemenin
          yayımlanıp yayımlanmadığını SGK&apos;nın resmî duyurularından
          teyit etmenizi öneririz.
        </p>
      </section>

      {/* 6. YAPILMASI GEREKENLER */}
      <section id="yapilmasi-gerekenler" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Şirketlerin Yıl Başı Öncesi Yapması Gerekenler
        </h2>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            Bordro sisteminde brüt/net asgari ücret, PEK taban ve tavan
            tutarlarını 1 Ocak 2027 itibarıyla güncelleyin.
          </li>
          <li>
            Asgari ücretle veya asgari ücrete yakın ücretle çalışan
            personel sayınızı ve bunun yıllık bütçenize etkisini yeniden
            hesaplayın.
          </li>
          <li>
            Yararlandığınız SGK prim indirimlerinin (5 puan imalat, 2 puan
            genel indirim gibi) 2027 tavanına göre güncellenen tutarlarını
            teyit edin.
          </li>
          <li>
            Asgari ücretin üzerinde ücret alan çalışanlarınız için de PEK
            tavanındaki artışın prim maliyetine etkisini kontrol edin.
          </li>
          <li>
            Toplu iş sözleşmesi, prim, ikramiye veya yemek/yol yardımı gibi
            asgari ücrete endeksli ödemeleriniz varsa bunları yeniden
            hesaplayın.
          </li>
          <li>
            Asgari ücret desteğinin resmî uygulama usulü yayımlandığında,
            işyerinizin bu destekten ne kadar yararlanacağını SGK bildirgesi
            üzerinden takip edin.
          </li>
        </ul>
      </section>

      {/* 7. DİKKAT */}
      <section id="dikkat" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Dikkat Edilmesi Gerekenler
        </h2>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-red-700">
            ⚠️ Karıştırmayın: Brüt Asgari Ücret, Net Asgari Ücret ve
            İşverene Maliyet Üç Ayrı Rakamdır
          </h3>
          <p className="mb-4 leading-8 text-gray-700">
            Haberlerde geçen &quot;asgari ücret 42.966 TL oldu&quot; ifadesi{" "}
            <strong>brüt</strong> tutarı anlatır; bu, bordroda görünen ve
            SGK priminin üzerinden hesaplandığı rakamdır. Çalışanın eline
            geçen <strong>net</strong> tutar, gelir vergisi ve damga vergisi
            istisnası sonrasında 36.521,10 TL&apos;dir. İşverenin cebinden
            çıkan asıl maliyet ise bu ikisinden de farklıdır: brüt ücrete
            SGK işveren primi ve işsizlik sigortası işveren payı eklenince
            ortaya çıkan ve 51.000 TL&apos;yi aşan tutardır.
          </p>
          <p className="leading-8 text-gray-700">
            Bütçe planlaması yaparken bu üç rakamı birbirinin yerine
            kullanmak, hem personel maliyeti projeksiyonlarını hem de
            fiyatlandırma kararlarını yanlış hesaplamanıza yol açabilir.
          </p>
        </div>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Yıl başında en sık gözden kaçan nokta, yalnızca asgari ücretle
            çalışan personelin bordrosunun güncellenmesi, tavana yakın veya
            tavanın üzerinde ücret alan çalışanların prim hesabının
            unutulmasıdır. PEK tavanı asgari ücrete bağlı olarak değiştiği
            için, maaşı hiç değişmeyen bir çalışanın bile işveren prim
            maliyeti, yalnızca tavan yükseldiği için artabilir. Bu nedenle
            yıl başı bordro güncellemesini yalnızca asgari ücretli
            personelle sınırlı tutmamak, tüm ücret bordrosunu yeni taban ve
            tavana göre topluca gözden geçirmek gerekir.
          </p>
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
              href="https://www.resmigazete.gov.tr/eskiler/2026/12/20261225.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Resmî Gazete, 25 Aralık 2026 tarihli ve 33471 sayılı nüsha
              (Asgari Ücret Tespit Komisyonu Kararı, 2026/1)
            </a>
          </li>
          <li>
            <a
              href="https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=5510&MevzuatTur=1&MevzuatTertip=5"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanunu,
              madde 82 (mevzuat.gov.tr)
            </a>
          </li>
          <li>
            <a
              href="https://www.csgb.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Çalışma ve Sosyal Güvenlik Bakanlığı Resmî Web Sitesi
            </a>
          </li>
          <li>
            <a
              href="https://www.sgk.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Sosyal Güvenlik Kurumu Resmî Web Sitesi
            </a>
          </li>
        </ul>
      </section>

      {/* CTA */}
      <section className="mt-24">
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Bordronuzu ve SGK Teşvik Hesaplarınızı 2027&apos;ye Göre
            Birlikte Güncelleyelim
          </h3>
          <p className="leading-8 text-gray-700">
            Yeni asgari ücretin ve SGK primine esas kazanç tavanındaki
            artışın işyerinizdeki gerçek maliyet ve teşvik etkisini birlikte
            hesaplayabiliriz.{" "}
            <Link href="/destek-uygunluk-analizi" className="text-orange-600 underline">
              Destek Uygunluk Analizi
            </Link>{" "}
            sayfamızdan şirketinizin genel teşvik uygunluğunu da
            inceleyebilir,{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              bizimle iletişime geçebilirsiniz.
            </Link>{" "}
            Diğer SGK teşviklerinin tamamı için{" "}
            <Link
              href="/blog/sgk-tesvikleri-2026-hangi-isverenler-hangi-prim-destegi"
              className="text-orange-600 underline"
            >
              SGK teşvikleri rehberimizi
            </Link>{" "}
            de inceleyebilirsiniz.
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
              2027 yılı asgari ücreti ne kadar oldu?
            </h3>
            <p className="leading-8 text-gray-700">
              2027&apos;de brüt asgari ücret aylık 42.966,00 TL (günlük
              1.432,20 TL), net asgari ücret ise aylık 36.521,10 TL olarak
              belirlendi. Karar, Asgari Ücret Tespit Komisyonu&apos;nun
              22/12/2026 tarihli ve 2026/1 sayılı kararıyla alındı ve 25
              Aralık 2026 tarihli ve 33471 sayılı Resmî Gazete&apos;de
              yayımlandı.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Asgari ücretli bir çalışanın işverene toplam maliyeti ne kadar?
            </h3>
            <p className="leading-8 text-gray-700">
              Uygulanan SGK prim indirimine göre değişiyor: imalat
              sektöründeki 5 puanlık indirimde yaklaşık 51.022 TL, genel 2
              puanlık indirimde yaklaşık 52.311 TL, hiçbir indirim
              uygulanmıyorsa yaklaşık 53.170 TL/ay. Bu tutarlara asgari
              ücret desteği henüz dahil değildir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              SGK primine esas kazanç tavanı 2027&apos;de ne kadar oldu?
            </h3>
            <p className="leading-8 text-gray-700">
              386.694,00 TL/ay. Bu tutar, 7566 sayılı Kanun&apos;un 5510
              sayılı Kanun&apos;un 82. maddesinde yaptığı değişiklikle
              belirlenen &quot;brüt asgari ücretin 9 katı&quot; formülüyle
              hesaplanıyor (42.966 TL × 9).
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Maaşı asgari ücretin üzerinde olan çalışanlar için de maliyet
              artıyor mu?
            </h3>
            <p className="leading-8 text-gray-700">
              Evet, eğer çalışanın ücreti prime esas kazanç tavanına yakın
              veya üzerindeyse. Tavan asgari ücrete bağlı olarak arttığı
              için, maaşı değişmeyen bir çalışanın işveren prim maliyeti
              bile, sadece tavan yükseldiği için yükselebilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Asgari ücret desteği 2027&apos;de devam ediyor mu?
            </h3>
            <p className="leading-8 text-gray-700">
              Çalışma Bakanı&apos;nın açıklamasına göre destek tutarı
              aylık 2.270 TL&apos;ye çıkarılacak (2026&apos;da 1.270 TL
              idi). Ancak tam uygulama usul ve esasları ayrı bir resmî
              düzenlemeyle netleşecek; kesin kapsam ve şartlar için SGK
              genelgesini takip etmeniz önerilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Kıdem tazminatı tavanı 2027&apos;de ne kadar olacak?
            </h3>
            <p className="leading-8 text-gray-700">
              Kıdem tazminatı tavanı asgari ücrete değil, memur maaş
              katsayısına bağlı olarak belirleniyor. 2027&apos;nin ilk altı
              ayına ait tavan, memur maaş zammı netleştikten sonra Ocak
              ayında ayrıca açıklanacak.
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
          2027 asgari ücreti, 25 Aralık 2026 tarihli ve 33471 sayılı Resmî
          Gazete&apos;de yayımlanan kararla netleşti ve 1 Ocak 2027&apos;den
          itibaren yürürlüğe girecek. Ancak şirketler için asıl önemli olan,
          bu rakamın tek başına değil; SGK primine esas kazanç tavanındaki
          artış, mevcut prim indirimlerinin güncellenen tutarları ve asgari
          ücret desteğindeki değişiklikle birlikte değerlendirilmesidir. Yıl
          başı öncesinde bordro parametrelerinizi, teşvik hesaplamalarınızı
          ve bütçe projeksiyonlarınızı bu güncel tutarlara göre gözden
          geçirmeniz, hem maliyet planlamasında hem de mevzuata uyumda
          gecikme yaşamamanızı sağlar.
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/blog/imalat-sektorunde-5-puanlik-sgk-prim-indirimi-2027-sonuna-uzatildi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">SGK TEŞVİKLERİ • İMALAT SEKTÖRÜ • 2027</div>
            <h3 className="text-lg font-bold text-[#071A2F]">İmalat Sektöründe 5 Puanlık SGK Prim İndirimi 2027&apos;de Devam Ediyor mu?</h3>
          </Link>
          <Link
            href="/blog/sgk-tesvikleri-2026-hangi-isverenler-hangi-prim-destegi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">SGK TEŞVİKLERİ • BORDRO • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">SGK Teşvikleri 2026: Hangi İşverenler Hangi Prim Desteğinden Yararlanabilir?</h3>
          </Link>
          <Link
            href="/blog/kidem-tazminati-ihbar-suresi-fesih-mevzuati-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">İŞ HUKUKU • KIDEM TAZMİNATI • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Kıdem Tazminatı, İhbar Süresi ve Fesih Mevzuatı: 2026 Rehberi</h3>
          </Link>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"2027 yılı asgari ücreti ne kadar oldu?","acceptedAnswer":{"@type":"Answer","text":"2027'de brüt asgari ücret aylık 42.966,00 TL (günlük 1.432,20 TL), net asgari ücret ise aylık 36.521,10 TL olarak belirlendi. Karar, Asgari Ücret Tespit Komisyonu'nun 22/12/2026 tarihli ve 2026/1 sayılı kararıyla alındı ve 25 Aralık 2026 tarihli ve 33471 sayılı Resmî Gazete'de yayımlandı."}},{"@type":"Question","name":"Asgari ücretli bir çalışanın işverene toplam maliyeti ne kadar?","acceptedAnswer":{"@type":"Answer","text":"Uygulanan SGK prim indirimine göre değişiyor: imalat sektöründeki 5 puanlık indirimde yaklaşık 51.022 TL, genel 2 puanlık indirimde yaklaşık 52.311 TL, hiçbir indirim uygulanmıyorsa yaklaşık 53.170 TL/ay. Bu tutarlara asgari ücret desteği henüz dahil değildir."}},{"@type":"Question","name":"SGK primine esas kazanç tavanı 2027'de ne kadar oldu?","acceptedAnswer":{"@type":"Answer","text":"386.694,00 TL/ay. Bu tutar, 7566 sayılı Kanun'un 5510 sayılı Kanun'un 82. maddesinde yaptığı değişiklikle belirlenen 'brüt asgari ücretin 9 katı' formülüyle hesaplanıyor (42.966 TL × 9)."}},{"@type":"Question","name":"Maaşı asgari ücretin üzerinde olan çalışanlar için de maliyet artıyor mu?","acceptedAnswer":{"@type":"Answer","text":"Evet, eğer çalışanın ücreti prime esas kazanç tavanına yakın veya üzerindeyse. Tavan asgari ücrete bağlı olarak arttığı için, maaşı değişmeyen bir çalışanın işveren prim maliyeti bile, sadece tavan yükseldiği için yükselebilir."}},{"@type":"Question","name":"Asgari ücret desteği 2027'de devam ediyor mu?","acceptedAnswer":{"@type":"Answer","text":"Çalışma Bakanı'nın açıklamasına göre destek tutarı aylık 2.270 TL'ye çıkarılacak (2026'da 1.270 TL idi). Ancak tam uygulama usul ve esasları ayrı bir resmî düzenlemeyle netleşecek; kesin kapsam ve şartlar için SGK genelgesini takip etmeniz önerilir."}},{"@type":"Question","name":"Kıdem tazminatı tavanı 2027'de ne kadar olacak?","acceptedAnswer":{"@type":"Answer","text":"Kıdem tazminatı tavanı asgari ücrete değil, memur maaş katsayısına bağlı olarak belirleniyor. 2027'nin ilk altı ayına ait tavan, memur maaş zammı netleştikten sonra Ocak ayında ayrıca açıklanacak."}}]}) }}
      />
    </BlogLayout>
  );
}
