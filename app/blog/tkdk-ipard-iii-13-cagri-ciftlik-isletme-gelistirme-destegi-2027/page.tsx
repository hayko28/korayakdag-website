import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title:
    "Kırsalda Ürün İşleme veya Yenilenebilir Enerji Yatırımı mı Planlıyorsunuz? TKDK IPARD III 13. Çağrısı Rehberi (2027) | Koray Akdağ",
  description:
    "TKDK'nın 18 Aralık 2026'da yayımladığı IPARD III 13. Başvuru Çağrı İlanı, M7 (302) Çiftlik Faaliyetlerinin Çeşitlendirilmesi ve İş Geliştirme tedbiri kapsamında 81 ilden yatırımcıya 52 milyon avro bütçeyle yüzde 60-70 oranında hibe sağlıyor. Kimler başvurabilir, hangi yatırımlar destekleniyor, başvuru takvimi ve dikkat edilmesi gerekenlerle güncel rehber.",
  keywords: [
    "tkdk ipard iii 13. çağrı",
    "ipard başvuru 2027",
    "çiftlik faaliyetlerinin çeşitlendirilmesi destek",
    "tkdk hibe 2027",
    "ipard 302 tedbiri",
    "kırsal kalkınma destek programı",
    "tarımsal ürün işleme hibesi",
  ],
  alternates: {
    canonical:
      "/blog/tkdk-ipard-iii-13-cagri-ciftlik-isletme-gelistirme-destegi-2027",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="Kırsalda Ürün İşleme veya Yenilenebilir Enerji Yatırımı Planlıyorsanız: TKDK IPARD III 13. Çağrısı Nasıl Başvurulur?"
      description="TKDK, 18 Aralık 2026 tarihinde IPARD III Programı'nın 13. Başvuru Çağrı İlanı'nı yayımladı. M7 (302) Çiftlik Faaliyetlerinin Çeşitlendirilmesi ve İş Geliştirme tedbiri kapsamında 81 ilden gerçek ve tüzel kişiler, ürün işleme ve paketlemeden yenilenebilir enerjiye kadar geniş bir yelpazede yüzde 60-70 oranında geri ödemesiz destek için başvurabiliyor. Kapsam, bütçe, tarihler ve dikkat edilmesi gerekenlerle güncel rehber."
      category="TKDK • IPARD III DESTEĞİ • 2027"
      date="Aralık 2026"
      readTime="12 Dakika"
      slug="tkdk-ipard-iii-13-cagri-ciftlik-isletme-gelistirme-destegi-2027"
      coverImage="https://images.unsplash.com/photo-1745964276896-96f8e8eb0e4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      programDurumu="acik"
      sonBasvuruTarihi="19 Şubat 2027"
      ctaHeading="İş Planınızı ve TKDK Başvuru Dosyanızı Birlikte Hazırlayalım"
      ctaText="IPARD III desteklerinde başvurunun kabulü kadar iş planının ve teknik projenin sıralama kriterlerine uygun kurgulanması da belirleyici. Yatırım fikrinizin bu çağrının kapsamına girip girmediğini ve uygun harcama bütçenizi birlikte netleştirelim."
    >
      {/* GİRİŞ */}
      <p className="mb-8 text-lg leading-9 text-gray-700">
        Tarım ve Kırsal Kalkınmayı Destekleme Kurumu (TKDK), 18 Aralık 2026
        tarihinde IPARD III Programı kapsamında 13. Başvuru Çağrı
        İlanı&apos;nı yayımladı. Çağrı, M7 (302) Çiftlik Faaliyetlerinin
        Çeşitlendirilmesi ve İş Geliştirme tedbirini kapsıyor ve yatırımcılara
        toplam 52 milyon avroluk bütçeyle uygun harcamanın yüzde 60 ile 70&apos;i
        arasında değişen oranda geri ödemesiz destek sunuyor. Bu yazıda,
        kimlerin başvurabileceğini, hangi yatırımların bu çağrı kapsamında
        olduğunu, başvuru takvimini ve dikkat edilmesi gereken noktaları
        güncel kaynaklara dayanarak özetliyoruz.
      </p>

      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ Çağrı, Türkiye&apos;nin <strong>81 ilinden</strong> gerçek ve tüzel
            kişilere açık; tüzel kişilerde yasal temsilcinin ortaklık payının
            en az <strong>yüzde 50</strong> olması gerekiyor (kooperatif ve
            üretici örgütleri bu şarttan muaf).
          </li>
          <li>
            ✔ Destek oranı uygun harcamanın <strong>yüzde 60 ile 70&apos;i</strong>{" "}
            arasında; proje başına azami destek tutarı{" "}
            <strong>500.000 avro</strong> (bu limit IPARD I, II ve III
            dönemlerinin toplamı için geçerli).
          </li>
          <li>
            ✔ Çağrının toplam bütçesi <strong>52 milyon avro</strong>.
          </li>
          <li>
            ✔ Desteklenen alanlar arasında bitkisel ürünlerin işlenmesi ve
            paketlenmesi, bal ve arıcılık ürünlerinin işlenmesi, zanaatkârlık,
            su ürünleri yetiştiriciliği, makine parkları ve yenilenebilir
            enerji yatırımları bulunuyor.
          </li>
          <li>
            ✔ Açık alanda bitkisel üretim, arıcılık üretiminin kendisi ve
            kırsal turizm/rekreasyon yatırımları <strong>bu çağrıda kapsam
            dışı</strong>.
          </li>
          <li>
            ✔ Başvurular, yatırımın yapılacağı ildeki TKDK İl Koordinatörlüğü
            veya İl İrtibat Ofisi&apos;nde <strong>12 Ocak 2027</strong>&apos;den
            itibaren kabul edilmeye başlanıyor.
          </li>
          <li>
            ✔ Online Proje Başvuru Sistemi <strong>12 Şubat 2027</strong> saat
            18.00&apos;de kapanıyor; projelerin fiziki son teslim tarihi{" "}
            <strong>19 Şubat 2027</strong> saat 18.00.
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
            1. TKDK ve IPARD III Nedir, Bu Çağrı Neyi Kapsıyor?
          </Link>
          <Link href="#kimler" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. Kimler Başvurabilir?
          </Link>
          <Link href="#yatirimlar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. Hangi Yatırımlar Destekleniyor?
          </Link>
          <Link href="#destek-oranlari" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Destek Oranı, Bütçe ve Üst Sınırlar
          </Link>
          <Link href="#takvim" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Başvuru Takvimi ve Süreç Adım Adım
          </Link>
          <Link href="#karistirmayin" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Karıştırmayın: Bu Çağrıda Kapsam Dışı Olanlar
          </Link>
          <Link href="#siralama" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            7. Değerlendirme ve Sıralama Kriterleri
          </Link>
          <Link href="#dikkat" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            8. Dikkat Edilmesi Gerekenler
          </Link>
          <Link href="#kaynaklar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            9. Resmî Kaynaklar
          </Link>
          <Link href="#sss" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            10. Sık Sorulan Sorular
          </Link>
        </div>
      </div>

      {/* 1. PROGRAM NE */}
      <section id="program-ne" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. TKDK ve IPARD III Nedir, Bu Çağrı Neyi Kapsıyor?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          TKDK, Avrupa Birliği&apos;nin aday ve potansiyel aday ülkelere
          sağladığı Katılım Öncesi Yardım Aracı&apos;nın kırsal kalkınma
          bileşeni olan IPARD Programı&apos;nı Türkiye&apos;de uygulayan kamu
          kurumudur. 2021-2027 dönemini kapsayan IPARD III, önceki IPARD I ve
          IPARD II dönemlerinin devamı niteliğinde ve kırsal alanda yatırım
          yapan gerçek ve tüzel kişilere AB ve ulusal kaynaklardan ortak
          finanse edilen hibe desteği sağlıyor.
        </p>
        <p className="mb-8 leading-8 text-gray-700">
          13. Başvuru Çağrı İlanı, IPARD III&apos;ün tedbirlerinden biri olan{" "}
          <strong>M7 (302) Çiftlik Faaliyetlerinin Çeşitlendirilmesi ve İş
          Geliştirme</strong> tedbirini kapsıyor. Bu tedbir, tarımsal üretimin
          kendisinden ziyade tarım ve kırsal alanla bağlantılı iş
          geliştirme faaliyetlerini hedefliyor: ürünün işlenmesi, paketlenmesi,
          katma değerli hale getirilmesi, kırsalda yeni bir iş kolu kurulması
          ve enerji/yatırım maliyetlerinin düşürülmesi gibi alanlar öne
          çıkıyor. Bu çağrı, önceki dönemlerde bazı başvuru turlarında yer
          verilen açık alanda bitkisel üretim ve arıcılık üretimi gibi tarımsal
          üretim faaliyetlerini değil, bu faaliyetlerin işlenmesi ve
          ticarileştirilmesi yönündeki yatırımları öncelikli olarak kapsıyor.
        </p>
      </section>

      {/* 2. KİMLER */}
      <section id="kimler" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. Kimler Başvurabilir?
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          Çağrı, coğrafi olarak Türkiye&apos;nin tamamını, yani 81 ili
          kapsıyor; önceki dönemlerde IPARD desteğinin yalnızca belirli
          illerde (öncelikli iller listesinde) uygulanmasına kıyasla bu
          durum, başvuru tabanını genişleten önemli bir değişiklik.
          Başvurabilecek kişi ve kuruluşlar şöyle özetlenebilir:
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            Gerçek kişi başvuru sahipleri (işletmesini şahıs işletmesi olarak
            yürüten üretici ve girişimciler).
          </li>
          <li>
            Tüzel kişi başvuru sahipleri; bu durumda yasal temsilcinin şirket
            ortaklık payının <strong>en az yüzde 50</strong> olması şartı
            aranıyor.
          </li>
          <li>
            Kooperatifler ve üretici örgütleri; bu kuruluşlar için yüzde 50
            ortaklık payı şartı uygulanmıyor.
          </li>
        </ul>
        <p className="mt-8 leading-8 text-gray-700">
          Genel uygunluk kriterleri arasında başvuru sahibinin TKDK&apos;ya
          daha önce aynı tedbir ve sektörden açık bir destek borcu bulunmaması,
          başvuru konusu yatırım için gerekli yasal izin ve ruhsatları
          alabilecek durumda olması ve yatırımın finansman kaynağını (öz kaynak
          veya banka/Tarım Kredi Kooperatifi kredisi) belgeleyebilmesi yer
          alıyor. Kesin ve güncel genel/spesifik uygunluk kriterleri, TKDK&apos;nın
          13. çağrıya özel yayımladığı başvuru çağrı rehberinde yer alıyor;
          başvuru öncesi bu rehberin güncel sürümünün kontrol edilmesi gerekiyor.
        </p>
      </section>

      {/* 3. YATIRIMLAR */}
      <section id="yatirimlar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Hangi Yatırımlar Destekleniyor?
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          M7 (302) tedbiri birden fazla alt sektörü kapsıyor ve 13. çağrıda bu
          alt sektörlerin bir kısmı başvuruya açık. Resmî duyurulara ve TKDK
          kaynaklarına göre öne çıkan destek kalemleri şöyle:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-4">Alan</th>
                <th className="p-4">Kapsam</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Ürün işleme ve paketleme</td>
                <td className="p-4">
                  Bitkisel ve hayvansal ürünlerin işlenmesi, paketlenmesi ve
                  depolanması (açık alanda bitkisel üretimin kendisi hariç)
                </td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Bal ve arıcılık ürünleri</td>
                <td className="p-4">
                  Arıcılık üretiminin kendisi değil, bal ve arıcılık
                  ürünlerinin işlenmesi ve paketlenmesi
                </td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Zanaatkârlık</td>
                <td className="p-4">
                  Katma değerli el sanatları ve yerel ürün geliştirme
                  yatırımları
                </td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Su ürünleri yetiştiriciliği</td>
                <td className="p-4">
                  Kırsal alanda su ürünleri üretimine yönelik yatırımlar
                </td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">Makine parkları</td>
                <td className="p-4">
                  Tarımsal mekanizasyon hizmeti sunan makine parkı
                  yatırımları
                </td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-4 font-semibold">Yenilenebilir enerji</td>
                <td className="p-4">
                  Başta güneş enerjisi olmak üzere yatırımın kendi enerji
                  maliyetini düşürmeye yönelik sistemler
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Desteklenen harcama kalemleri arasında genel olarak yapım işleri
          (inşaat/tadilat), makine-ekipman alımı, bazı hizmet alımları (teknik
          proje, danışmanlık) ve görünürlük (tabela, pano gibi AB finansmanını
          belirten unsurlar) giderleri yer alıyor. Hangi harcamanın uygun
          sayılacağı, TKDK&apos;nın her çağrı için güncellediği uygun ve uygun
          olmayan harcamalar listesinde ayrıntılı olarak belirtiliyor; bu
          listenin güncel sürümü yatırım bütçesi hazırlanmadan önce mutlaka
          kontrol edilmeli.
        </p>
      </section>

      {/* 4. DESTEK ORANLARI */}
      <section id="destek-oranlari" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Destek Oranı, Bütçe ve Üst Sınırlar
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          Destek, geri ödemesiz hibe şeklinde veriliyor ancak yatırımın
          tamamını değil, uygun harcamanın belirli bir yüzdesini karşılıyor.
          Kalan tutarı başvuru sahibi kendi öz kaynağından veya kredi yoluyla
          finanse etmek zorunda. Temel rakamlar şöyle:
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            <strong>Destek oranı:</strong> Uygun harcamanın yüzde 60 ile 70&apos;i
            arasında (kesin oran, yatırımın türüne ve başvuru sahibinin
            niteliğine göre değişebiliyor).
          </li>
          <li>
            <strong>Çağrının toplam bütçesi:</strong> 52 milyon avro.
          </li>
          <li>
            <strong>Proje başına azami destek:</strong> 500.000 avro. Bu
            sınır tek bir çağrı için değil, başvuru sahibinin IPARD I, IPARD
            II ve IPARD III dönemlerinde aynı tedbirden aldığı desteklerin
            toplamı için geçerli; yani daha önce IPARD desteğinden
            yararlanmış bir işletme, kalan hakkı kadar başvurabiliyor.
          </li>
        </ul>
        <p className="mt-8 leading-8 text-gray-700">
          Başvuru toplamının çağrı bütçesini aşması halinde, tüm projeler
          otomatik olarak desteklenmiyor; TKDK&apos;nın IPARD Programı
          sıralama kriterlerine göre puanlanıyor ve bütçe tükenene kadar en
          yüksek puanlı projelerden başlanarak destekleniyor.
        </p>
      </section>

      {/* 5. TAKVİM */}
      <section id="takvim" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Başvuru Takvimi ve Süreç Adım Adım
        </h2>
        <div className="space-y-4">
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">1.</span> İş planı,
            teknik proje ve yatırım bütçesini TKDK&apos;nın 13. çağrı başvuru
            rehberine uygun şekilde hazırlayın.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">2.</span> Başvuru
            paketinizi <strong>12 Ocak 2027&apos;den itibaren</strong>{" "}
            yatırımın yapılacağı ildeki TKDK İl Koordinatörlüğü veya İl
            İrtibat Ofisi&apos;ne elden teslim edin.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">3.</span> Aynı
            süreçte Online Proje Başvuru Sistemi üzerinden elektronik
            başvurunuzu tamamlayın; sistem <strong>12 Şubat 2027 saat
            18.00&apos;de</strong> kapanıyor.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">4.</span> Fiziki
            başvuru dosyasının teslimi için son tarih{" "}
            <strong>19 Şubat 2027 saat 18.00</strong>; bu tarihten sonra
            yapılan teslimler değerlendirmeye alınmıyor.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">5.</span> İl
            Koordinatörlüğü idari ve teknik kontrolleri tamamlar, proje IPARD
            sıralama kriterlerine göre puanlanır ve TKDK onayı sonrasında
            hibe sözleşmesi imzalanır.
          </div>
          <div className="rounded-xl border p-5">
            <span className="font-black text-orange-500">6.</span> Yatırımın
            tamamlanma süresi, yapım işi içermeyen projelerde en fazla{" "}
            <strong>9 ay</strong>, yapım işi içeren projelerde en fazla{" "}
            <strong>18 ay</strong>; ödeme talebi, harcamalar fiilen
            yapıldıktan ve yerinde kontrol tamamlandıktan sonra yapılıyor.
          </div>
        </div>
      </section>

      {/* 6. KARIŞTIRMAYIN */}
      <section id="karistirmayin" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Karıştırmayın: Bu Çağrıda Kapsam Dışı Olanlar
        </h2>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-red-700">
            ⚠️ Karıştırmayın
          </h3>
          <p className="mb-4 leading-8 text-gray-700">
            TKDK, aynı 302 tedbirini geçmiş çağrı dönemlerinde farklı alt
            sektörlerle (örneğin açık alanda bitkisel üretim için ayrı bir
            çağrı dönemi) açmıştı. Bu geçmiş dönemlerin rehberlerini internette
            ararken 13. çağrı ile karıştırmamak önemli:
          </p>
          <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-red-500">
            <li>
              <strong>Açık alanda bitkisel üretim bu çağrıda kapsam
              dışı.</strong> 13. çağrı, üretimin kendisini değil, ürünün
              işlenmesi ve paketlenmesi gibi iş geliştirme faaliyetlerini
              hedefliyor.
            </li>
            <li>
              <strong>Arıcılık üretiminin kendisi de kapsam dışı.</strong> Bu
              çağrıda desteklenen, bal ve arıcılık ürünlerinin işlenmesi ve
              paketlenmesi; arı kovanı/koloni yatırımı değil.
            </li>
            <li>
              <strong>Kırsal turizm ve rekreasyon yatırımları da bu çağrıda
              yer almıyor.</strong> Bu alan, 302 tedbirinin farklı bir alt
              bileşeni olarak başka bir çağrı döneminde açılmış olabilir.
            </li>
            <li>
              <strong>IPARD ile KOSGEB/TÜBİTAK desteklerini aynı yatırım
              kaleminde aynı anda kullanamazsınız.</strong> Aynı harcama
              kalemi için birden fazla kamu kaynağından destek alınması
              (mükerrer destek) IPARD mevzuatında açıkça yasak.
            </li>
          </ul>
        </div>
      </section>

      {/* 7. SIRALAMA */}
      <section id="siralama" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Değerlendirme ve Sıralama Kriterleri
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          Başvurular önce İl Koordinatörlüğü&apos;nde idari ve teknik kontrole
          tabi tutuluyor; eksik veya uygun olmayan başvurular bu aşamada
          reddedilebiliyor. Bütçeyi aşan başvuru talebi durumunda devreye
          giren IPARD sıralama kriterleri arasında kadın başvuru sahipliği,
          genç çiftçi/girişimci statüsü, yatırımın bulunduğu bölgenin
          kalkınma önceliği ve belirli oranda engellilik durumu gibi
          kriterler yer alıyor; 13. çağrıda bu kriterlere yüzde 40-59 arası
          ortopedik engellilik oranına sahip başvuru sahiplerine yönelik bir
          madde de eklendi.
        </p>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            IPARD başvurularında en sık gözden kaçan nokta, iş planının
            sadece "ne alınacağını" değil, yatırımın finansal
            sürdürülebilirliğini ve AB ile ulusal mevzuata uygunluğunu ikna
            edici biçimde ortaya koyması gerektiğidir. Bütçe çağrı
            büyüklüğüne göre sınırlı olduğundan, başvuru kabul edilmiş
            olmak tek başına desteği garanti etmiyor; sıralama kriterlerinde
            yüksek puan almayan bir proje, bütçe tükendiğinde listede
            arkada kalabiliyor. Bu nedenle başvuru dosyasını hazırlarken
            teknik projenin kapasite hesaplarıyla iş planındaki gelir
            projeksiyonlarının tutarlı olmasına ve sıralama kriterlerinde
            puan getiren unsurların (bölge, başvuru sahibinin niteliği gibi)
            baştan doğru konumlandırılmasına özen göstermek gerekiyor.
          </p>
        </div>
      </section>

      {/* 8. DİKKAT */}
      <section id="dikkat" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. Dikkat Edilmesi Gerekenler
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Başvurunuzu 12 Ocak 2027&apos;den önce hazırlamaya başlayın,
            il koordinatörlüğüne fiziki teslim için 19 Şubat 2027 son tarih
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Yatırım fikrinizin açık alan üretimi değil, ürün
            işleme/katma değer yaratma kapsamında olduğundan emin olun
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ 500.000 avroluk üst sınırın IPARD I, II, III toplamı için
            geçerli olduğunu, daha önce destek aldıysanız kalan hakkınızı
            TKDK&apos;ya sorarak netleştirin
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Uygun ve uygun olmayan harcama listesinin güncel sürümünü
            yatırım bütçesi hazırlamadan önce kontrol edin
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Tüzel kişi başvurularında yasal temsilcinin ortaklık payının
            en az yüzde 50 olduğunu şirket evraklarıyla doğrulayın
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Kesin oran, tutar ve kriterler için TKDK&apos;nın 13. çağrıya
            özel yayımladığı resmî başvuru rehberini esas alın, haber
            sitelerindeki özetlere değil
          </div>
        </div>
      </section>

      {/* 9. RESMİ KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          9. Resmî Kaynaklar
        </h2>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            <a
              href="https://www.tkdk.gov.tr/Duyuru/ipard-iii-programi-on-ucuncu-basvuru-cagri-ilani-yayimlandi-13232"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              TKDK - IPARD III Programı On Üçüncü Başvuru Çağrı İlanı
              Yayımlandı (18.12.2026)
            </a>
          </li>
          <li>
            <a
              href="https://www.tkdk.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              TKDK Resmî Web Sitesi
            </a>
          </li>
          <li>
            <a
              href="https://www.yatirimadestek.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Cumhurbaşkanlığı Yatırım Ofisi - Yatırıma Destek ve Tanıtım
              Genel Müdürlüğü, Devlet Destekleri Bilgi Kaynağı
            </a>
          </li>
        </ul>
        <p className="mt-6 text-sm text-gray-500">
          Not: Bu yazı, TKDK&apos;nın resmî duyurusu ve çağrıyı aktaran birden
          fazla bağımsız haber kaynağı karşılaştırılarak hazırlanmıştır.
          Kesin rakam, tarih ve şartlar için başvuru öncesi TKDK&apos;nın 13.
          çağrıya özel yayımladığı güncel başvuru rehberinin kontrol edilmesi
          gerekir.
        </p>
      </section>

      {/* CTA */}
      <section className="mt-24">
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 İş Planınızı ve TKDK Başvuru Dosyanızı Birlikte Hazırlayalım
          </h3>
          <p className="leading-8 text-gray-700">
            IPARD III gibi bütçesi sınırlı ve sıralama kriterine tabi
            programlarda, başvurunun kabul edilmesi kadar iş planının ve
            teknik projenin güçlü kurgulanması da sonucu belirliyor.
            Yatırım fikrinizin bu çağrının kapsamına girip girmediğini,
            uygun harcama bütçenizi ve hangi destek programının (TKDK, KOSGEB
            veya Yatırım Teşvik Belgesi) işletmeniz için daha uygun olduğunu
            birlikte değerlendirelim.{" "}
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

      {/* 10. SSS */}
      <section id="sss" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          10. Sık Sorulan Sorular
        </h2>
        <div className="space-y-6">
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              TKDK IPARD III 13. çağrısı hangi illerde geçerli?
            </h3>
            <p className="leading-8 text-gray-700">
              Çağrı, Türkiye&apos;nin 81 ilinden başvuruya açık. Önceki
              dönemlerde uygulanan öncelikli il sınırlaması bu çağrıda
              bulunmuyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Açık alanda sebze/meyve üretimi yapıyorum, bu çağrıya
              başvurabilir miyim?
            </h3>
            <p className="leading-8 text-gray-700">
              Açık alanda bitkisel üretimin kendisi bu çağrı kapsamında
              desteklenmiyor. Ancak ürettiğiniz ürünü işleme, paketleme veya
              katma değerli hale getirme yatırımınız varsa bu çağrı kapsamına
              girebilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Destek tutarının üst sınırı 500.000 avro mu, yoksa daha önce
              IPARD desteği aldıysam bu tutar azalır mı?
            </h3>
            <p className="leading-8 text-gray-700">
              500.000 avro, başvuru sahibinin IPARD I, IPARD II ve IPARD III
              dönemlerinde aynı tedbirden toplamda alabileceği azami destek
              tutarıdır. Daha önce destek aldıysanız, bu çağrıda
              başvurabileceğiniz tutar kalan hakkınızla sınırlı olur.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Başvurumu yalnızca online sistem üzerinden yapmam yeterli mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Online Proje Başvuru Sistemi üzerinden elektronik
              başvurunun yanı sıra, başvuru paketinin fiziki olarak da
              yatırımın yapılacağı ildeki TKDK İl Koordinatörlüğü veya İl
              İrtibat Ofisi&apos;ne, 19 Şubat 2027 saat 18.00&apos;e kadar
              teslim edilmesi gerekiyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Başvurum kabul edilirse yatırımı ne kadar sürede tamamlamam
              gerekiyor?
            </h3>
            <p className="leading-8 text-gray-700">
              Yapım işi içermeyen projelerde azami 9 ay, yapım işi (inşaat,
              tadilat gibi) içeren projelerde azami 18 ay içinde yatırımın
              tamamlanması ve ödeme talebinin yapılması gerekiyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Şirketimin yasal temsilcisi ortaklık payının yarısından azına
              sahipse başvurabilir miyim?
            </h3>
            <p className="leading-8 text-gray-700">
              Genel kuralda tüzel kişi başvurularında yasal temsilcinin
              ortaklık payının en az yüzde 50 olması aranıyor. Kooperatif ve
              üretici örgütleri bu şarttan muaf; farklı bir ortaklık yapınız
              varsa başvuru öncesi TKDK İl Koordinatörlüğü&apos;ne danışmanız
              gerekir.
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
          TKDK IPARD III 13. çağrısı, kırsal alanda ürün işleme, paketleme,
          zanaatkârlık, su ürünleri yetiştiriciliği veya yenilenebilir enerji
          yatırımı planlayan gerçek ve tüzel kişiler için 81 il genelinde
          yüzde 60-70 oranında geri ödemesiz destek anlamına geliyor. Ancak
          52 milyon avroluk bütçe sınırlı olduğundan ve başvurular sıralama
          kriterlerine göre değerlendirildiğinden, yalnızca başvuru yapmak
          değil, iş planını ve teknik projeyi bu kriterlere göre güçlü
          kurgulamak da belirleyici. 12 Ocak 2027&apos;de başlayacak başvuru
          sürecine hazırlanmak isteyen işletmelerin ilk adımı, yatırım
          fikrinin çağrının kapsamına girip girmediğini netleştirmek ve
          belgelerini vakit kaybetmeden hazırlamaya başlamak olmalı.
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
            href="/kosgeb-danismanlik"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">HİZMET • KOSGEB DANIŞMANLIĞI</div>
            <h3 className="text-lg font-bold text-[#071A2F]">KOSGEB Danışmanlığı</h3>
          </Link>
          <Link
            href="/yatirim-tesvik-belgesi-danismanligi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">HİZMET • YATIRIM TEŞVİK BELGESİ</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Yatırım Teşvik Belgesi Danışmanlığı</h3>
          </Link>
          <Link
            href="/blog/makine-ekipman-yatirimi-kosgeb-mi-yatirim-tesvik-belgesi-mi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">DEVLET DESTEKLERİ • MAKİNE EKİPMAN</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Makine Ekipman Yatırımı: KOSGEB mi Yatırım Teşvik Belgesi mi?</h3>
          </Link>
          <Link
            href="/blog/kosgeb-tubitak-yatirim-tesvik-belgesi-ayni-anda-kullanilir-mi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">DEVLET DESTEKLERİ • MÜKERRER DESTEK</div>
            <h3 className="text-lg font-bold text-[#071A2F]">KOSGEB, TÜBİTAK ve Yatırım Teşvik Belgesi Birlikte Kullanılabilir mi?</h3>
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
                name: "TKDK IPARD III 13. çağrısı hangi illerde geçerli?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Çağrı, Türkiye'nin 81 ilinden başvuruya açık. Önceki dönemlerde uygulanan öncelikli il sınırlaması bu çağrıda bulunmuyor.",
                },
              },
              {
                "@type": "Question",
                name: "Açık alanda sebze/meyve üretimi yapıyorum, bu çağrıya başvurabilir miyim?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Açık alanda bitkisel üretimin kendisi bu çağrı kapsamında desteklenmiyor. Ancak ürettiğiniz ürünü işleme, paketleme veya katma değerli hale getirme yatırımınız varsa bu çağrı kapsamına girebilir.",
                },
              },
              {
                "@type": "Question",
                name: "Destek tutarının üst sınırı 500.000 avro mu, yoksa daha önce IPARD desteği aldıysam bu tutar azalır mı?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "500.000 avro, başvuru sahibinin IPARD I, IPARD II ve IPARD III dönemlerinde aynı tedbirden toplamda alabileceği azami destek tutarıdır. Daha önce destek aldıysanız, bu çağrıda başvurabileceğiniz tutar kalan hakkınızla sınırlı olur.",
                },
              },
              {
                "@type": "Question",
                name: "Başvurumu yalnızca online sistem üzerinden yapmam yeterli mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. Online Proje Başvuru Sistemi üzerinden elektronik başvurunun yanı sıra, başvuru paketinin fiziki olarak da yatırımın yapılacağı ildeki TKDK İl Koordinatörlüğü veya İl İrtibat Ofisi'ne, 19 Şubat 2027 saat 18.00'e kadar teslim edilmesi gerekiyor.",
                },
              },
              {
                "@type": "Question",
                name: "Başvurum kabul edilirse yatırımı ne kadar sürede tamamlamam gerekiyor?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yapım işi içermeyen projelerde azami 9 ay, yapım işi (inşaat, tadilat gibi) içeren projelerde azami 18 ay içinde yatırımın tamamlanması ve ödeme talebinin yapılması gerekiyor.",
                },
              },
              {
                "@type": "Question",
                name: "Şirketimin yasal temsilcisi ortaklık payının yarısından azına sahipse başvurabilir miyim?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Genel kuralda tüzel kişi başvurularında yasal temsilcinin ortaklık payının en az yüzde 50 olması aranıyor. Kooperatif ve üretici örgütleri bu şarttan muaf; farklı bir ortaklık yapınız varsa başvuru öncesi TKDK İl Koordinatörlüğü'ne danışmanız gerekir.",
                },
              },
            ],
          }),
        }}
      />
    </BlogLayout>
  );
}
