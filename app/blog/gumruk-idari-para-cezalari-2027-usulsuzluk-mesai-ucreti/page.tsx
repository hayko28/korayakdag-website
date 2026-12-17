import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title:
    "Gümrük İdari Para Cezaları 2027: Usulsüzlük Cezası ve Mesai Ücretleri Ne Kadar Arttı? | Koray Akdağ",
  description:
    "Ticaret Bakanlığı'nın 10 Aralık 2026 tarihli ve 33456 sayılı Resmî Gazete'de yayımladığı Gümrük Genel Tebliği (Gümrük İşlemleri) Seri No: 219 ile 2027 yılında uygulanacak gümrük ceza ve ücretleri yüzde 27,83 oranında artırıldı. Usulsüzlük cezası 1.909 TL'ye, ihracatta saatlik mesai ücreti 176 TL'ye yükseldi; gümrük vergisi geri verme/kaldırmada yerel onay yetkisi de 6 milyon TL'nin üzerine çıktı. İhracat ve ithalat yapan şirketler için resmî tebliğe dayanan güncel rehber.",
  keywords: [
    "gümrük idari para cezaları 2027",
    "gümrükte usulsüzlük cezası",
    "gümrük kanunu 241 ceza",
    "gümrükte mesai ücreti",
    "gümrük genel tebliği seri no 219",
    "ihracatta gümrük cezası",
    "gümrük vergisi geri verme kaldırma",
    "2027 yeniden değerleme oranı gümrük",
    "ithalat ihracat gümrük cezaları",
    "gümrük yönetmeliği 500 madde",
  ],
  alternates: {
    canonical: "/blog/gumruk-idari-para-cezalari-2027-usulsuzluk-mesai-ucreti",
  },
};

export default function GumrukIdariParaCezalari2027Page() {
  return (
    <BlogLayout
      title="Gümrükte Usulsüzlük Cezası 2027'de Ne Kadar Oldu? İhracatçı ve İthalatçılar İçin Güncel Tarife"
      description="Ticaret Bakanlığı'nın 10 Aralık 2026 tarihli ve 33456 sayılı Resmî Gazete'de yayımladığı Gümrük Genel Tebliği (Gümrük İşlemleri) Seri No: 219 ile 2027'de uygulanacak gümrük ceza ve ücretleri yüzde 27,83 artırıldı. Usulsüzlük cezası, mesai ücretleri ve gümrük vergisi iade yetkisindeki yeni tutarlarla ihracat ve ithalat yapan şirketler için güncel rehber."
      category="GÜMRÜK MEVZUATI • İDARİ PARA CEZALARI • 2027"
      date="Aralık 2026"
      readTime="12 Dakika"
      coverImage="https://images.unsplash.com/photo-1700777685830-f501e67260e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      slug="gumruk-idari-para-cezalari-2027-usulsuzluk-mesai-ucreti"
      ctaHeading="Gümrük ve Dış Ticaret Süreçlerinizi Birlikte Gözden Geçirelim"
      ctaText="İhracat veya ithalat işlemlerinizde usulsüzlük riski taşıyan noktaları, mesai dışı işlem planlamanızı ve varsa bekleyen bir gümrük vergisi iade talebinizi birlikte değerlendirelim."
    >
      {/* GİRİŞ */}
      <p className="mb-8 text-lg leading-9 text-gray-700">
        İhracat veya ithalat yapan her şirketin er ya da geç karşılaştığı bir
        kalem var: gümrük idaresinin kestiği usulsüzlük cezası ya da mesai
        dışı işlem için ödenen ek ücret. Bu tutarlar da tıpkı vergi
        cezaları gibi her yıl otomatik olarak güncelleniyor. Ticaret
        Bakanlığı, 10 Aralık 2026 tarihli ve 33456 sayılı Resmî
        Gazete&apos;de yayımladığı Gümrük Genel Tebliği (Gümrük İşlemleri)
        Seri No: 219 ile 2027&apos;de uygulanacak ceza ve ücretleri yüzde
        27,83 oranında artırdı. Bu yazıda hangi tutarın ne kadar
        olduğunu, bu cezaların hangi durumda kesildiğini ve dış ticaret
        yapan şirketlerin nelere dikkat etmesi gerektiğini resmî tebliğ
        metnine dayanarak anlatıyoruz.
      </p>

      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ Gümrük işlemlerindeki ceza ve ücretler, 2026 için açıklanan{" "}
            <strong>%27,83</strong> yeniden değerleme oranı esas alınarak
            1 Ocak 2027&apos;den itibaren güncellendi.
          </li>
          <li>
            ✔ Genel usulsüzlük cezası (Gümrük Kanunu m.241/1 ve Gümrük
            Yönetmeliği m.584) 1.494 TL&apos;den <strong>1.909 TL</strong>&apos;ye
            yükseldi.
          </li>
          <li>
            ✔ Mesai saatleri dışında gümrük işlemi yaptırmanın saatlik
            ücreti ihracatta <strong>176 TL</strong>&apos;ye, diğer
            işlemlerde <strong>415 TL</strong>&apos;ye çıktı.
          </li>
          <li>
            ✔ Türk plakalı kamyonlar için kamyon başına mesai ücreti
            ihracatta 415 TL, diğer işlemlerde 651 TL oldu.
          </li>
          <li>
            ✔ Gümrük müdürlüklerinin, fazla veya yersiz tahsil edilen
            gümrük vergisini kendi yetkisiyle iade edebileceği (geri
            verme/kaldırma) üst sınır <strong>6.046.000 TL</strong>&apos;ye,
            bölge müdürlüklerinin yetki sınırı ise{" "}
            <strong>60.587.000 TL</strong>&apos;ye yükseldi.
          </li>
          <li>
            ✔ Tutarlar 1 Ocak - 31 Aralık 2027 arasında geçerli; ihracat,
            ithalat veya transit işlemi yapan tüm şirketleri ve gümrük
            müşavirlerini ilgilendiriyor.
          </li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="#nedir" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            1. Bu Tutarlar Nereden Geliyor?
          </Link>
          <Link href="#tutarlar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. 2027 Yılı Tutarları (Tam Liste)
          </Link>
          <Link href="#usulsuzluk" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. Usulsüzlük Cezası Ne Zaman Kesilir?
          </Link>
          <Link href="#mesai" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Mesai Dışı İşlem Ücretleri
          </Link>
          <Link href="#geriverme" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Gümrük Vergisi İadesinde Yetki Sınırı Neden Önemli?
          </Link>
          <Link href="#kimler" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Kimler Etkileniyor?
          </Link>
          <Link href="#karistirmayin" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            7. Karıştırmayın: Gümrük Cezası mı, VUK Cezası mı?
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

      {/* 1. NEREDEN GELİYOR */}
      <section id="nedir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Bu Tutarlar Nereden Geliyor?
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          4458 sayılı Gümrük Kanunu ve buna bağlı ikincil mevzuat, gümrük
          idaresiyle ilgili belirli para cezalarını ve ücretleri kanunda
          sabit bir rakam olarak değil, her yıl güncellenecek şekilde
          düzenler. Artış oranı olarak da Vergi Usul Kanunu uyarınca her
          yıl açıklanan yeniden değerleme oranı esas alınır. 2027 için
          esas alınan oran, Kasım 2026&apos;da{" "}
          <Link
            href="/blog/2027-yeniden-degerleme-orani-sirketlere-etkisi"
            className="text-orange-600 underline"
          >
            TÜİK verileriyle açıklanan %27,83
          </Link>{" "}
          yeniden değerleme oranıdır.
        </p>
        <p className="mb-6 leading-8 text-gray-700">
          Bu mekanizma işlerken Ticaret Bakanlığı, her yıl Aralık ayında
          bir Gümrük Genel Tebliği yayımlayarak gelecek yılın tutarlarını
          ilan eder. 2027 yılı için yayımlanan tebliğ, üç farklı
          düzenlemedeki tutarları birden güncelliyor: Gümrük Kanunu&apos;nun
          241. maddesindeki usulsüzlük cezası, 2009/15481 sayılı Bakanlar
          Kurulu Kararı&apos;nın (Gümrük Kanunu&apos;nun Bazı Maddelerinin
          Uygulanması Hakkında Karar) 122. maddesindeki mesai ücretleri ve
          Gümrük Yönetmeliği&apos;nin 500. ve 584. maddelerindeki tutarlar.
        </p>
        <div className="my-10 rounded-2xl border border-blue-200 bg-blue-50 p-8">
          <h3 className="mb-6 text-2xl font-bold text-[#071A2F]">
            📌 Tebliğin Künyesi
          </h3>
          <ul className="space-y-4 text-lg text-gray-700">
            <li>✔ Yayımlayan: Ticaret Bakanlığı</li>
            <li>✔ Yayım tarihi: 10 Aralık 2026, Resmî Gazete Sayı: 33456</li>
            <li>
              ✔ Tam adı: &quot;Gümrük Genel Tebliği (Gümrük İşlemleri)
              (Seri No: 219)&quot;
            </li>
            <li>✔ Yürürlük: 1 Ocak 2027</li>
            <li>
              ✔ Dayanak: VUK 599 Sıra No&apos;lu Genel Tebliğ&apos;deki
              %27,83 yeniden değerleme oranı, Gümrük Kanunu m.241,
              2009/15481 sayılı BKK m.122, Gümrük Yönetmeliği m.500 ve m.584
            </li>
          </ul>
        </div>
      </section>

      {/* 2. TUTARLAR */}
      <section id="tutarlar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. 2027 Yılı Tutarları (Tam Liste)
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Aşağıdaki tablo, 2025, 2026 ve 2027 tutarlarını karşılaştırmalı
          olarak gösteriyor. Her satırda görüldüğü gibi artış oranı
          sabit: bir önceki yılın tutarı, o yıl için açıklanan yeniden
          değerleme oranıyla çarpılıyor.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left text-sm md:text-base">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-4">Kalem</th>
                <th className="p-4">2025</th>
                <th className="p-4">2026</th>
                <th className="p-4">2027</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">
                  Usulsüzlük cezası (Gümrük Kanunu m.241/1, Yönetmelik m.584)
                </td>
                <td className="p-4">1.191 TL</td>
                <td className="p-4">1.494 TL</td>
                <td className="p-4 font-bold text-orange-600">1.909 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">
                  Mesai ücreti, saat başına (ihracat işlemleri)
                </td>
                <td className="p-4">110 TL</td>
                <td className="p-4">138 TL</td>
                <td className="p-4 font-bold text-orange-600">176 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">
                  Mesai ücreti, saat başına (diğer işlemler)
                </td>
                <td className="p-4">259 TL</td>
                <td className="p-4">325 TL</td>
                <td className="p-4 font-bold text-orange-600">415 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">
                  Türk plakalı kamyon, kamyon başına (ihracat işlemleri)
                </td>
                <td className="p-4">259 TL</td>
                <td className="p-4">325 TL</td>
                <td className="p-4 font-bold text-orange-600">415 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">
                  Türk plakalı kamyon, kamyon başına (diğer işlemler)
                </td>
                <td className="p-4">407 TL</td>
                <td className="p-4">510 TL</td>
                <td className="p-4 font-bold text-orange-600">651 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4 font-semibold">
                  Gümrük müdürlüklerinin geri verme/kaldırma yetki üst sınırı
                </td>
                <td className="p-4">3.770.000 TL</td>
                <td className="p-4">4.730.000 TL</td>
                <td className="p-4 font-bold text-orange-600">6.046.000 TL</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold">
                  Bölge müdürlüklerinin geri verme/kaldırma yetki üst sınırı
                </td>
                <td className="p-4">37.700.000 TL</td>
                <td className="p-4">47.397.000 TL</td>
                <td className="p-4 font-bold text-red-600">60.587.000 TL</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm text-gray-500">
          Not: Tutarlar, Ticaret Bakanlığı&apos;nın 10 Aralık 2026 tarihli
          ve 33456 sayılı Resmî Gazete&apos;de yayımlanan Gümrük Genel
          Tebliği (Gümrük İşlemleri) Seri No: 219&apos;a dayanır. 2025 ve
          2026 tutarları karşılaştırma amacıyla önceki yıl tebliğlerinden
          alınmıştır.
        </p>
      </section>

      {/* 3. USULSÜZLÜK */}
      <section id="usulsuzluk" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Usulsüzlük Cezası Ne Zaman Kesilir?
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Gümrük Kanunu&apos;nun 241. maddesinin birinci fıkrası, gümrük
          idaresine karşı yerine getirilmesi gereken bir işlemin, kanunun
          veya ikincil mevzuatın öngördüğü şekil ve sürede
          tamamlanmamasını genel bir usulsüzlük olarak tanımlar ve bunun
          için tek bir sabit ceza öngörür. Pratikte bu ceza, daha ağır bir
          yaptırım türüne (örneğin kaçakçılık veya vergi kaybına yönelik
          cezalar gibi) girmeyen, beyan ve belge düzenine ilişkin görece
          küçük eksikliklerde karşımıza çıkar.
        </p>
        <p className="mb-6 leading-8 text-gray-700">
          Gümrük Yönetmeliği&apos;nin 584. maddesi de benzer nitelikteki
          bir usulsüzlüğü, yönetmelik düzeyinde ayrıca düzenler; bu
          nedenle tebliğde iki ayrı madde için aynı tutar (2027&apos;de
          1.909 TL) birlikte güncellenir. Her iki madde de aynı mantığa
          dayanır: gümrük idaresiyle olan işlemlerde şekil ve süreye
          uyulmaması, doğrudan bir vergi kaybına yol açmasa bile idari bir
          yaptırımı beraberinde getirir.
        </p>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <p className="leading-8 text-gray-700">
            Tutar tek başına bakıldığında küçük görünse de, bu ceza
            beyanname başına değil, her bir usulsüzlük tespiti için ayrı
            ayrı uygulanabiliyor. Düzenli olarak çok sayıda beyanname
            veren bir ihracatçı veya ithalatçı için, aynı hatanın tekrar
            etmesi hâlinde toplam tutar hızla büyüyebilir.
          </p>
        </div>
      </section>

      {/* 4. MESAİ */}
      <section id="mesai" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Mesai Dışı İşlem Ücretleri
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Gümrük idareleri normal çalışma saatleri ve günleri dışında
          (hafta sonu, resmî tatil veya mesai saati sonrası) işlem
          yapmıyor; ancak bir şirket acil bir sevkiyatı bekletmek
          istemiyorsa, mesai dışı işlem talep edebiliyor. Bunun karşılığı
          olarak 2009/15481 sayılı Bakanlar Kurulu Kararı&apos;nın 122.
          maddesi uyarınca bir ücret tarifesi uygulanıyor. Bu tarife, 2027
          için şu şekilde:
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#071A2F]">
              Saat Başına Mesai Ücreti
            </h3>
            <p className="text-gray-700">
              İhracat işlemlerinde saat başına <strong>176 TL</strong>,
              ithalat ve diğer işlemlerde ise saat başına{" "}
              <strong>415 TL</strong>. İhracatın bilinçli olarak daha
              düşük bir tarifeye tabi tutulması, ihracatı teşvik etme
              amacını yansıtıyor.
            </p>
          </div>
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#071A2F]">
              Kamyon Başına Ücret
            </h3>
            <p className="text-gray-700">
              Kara sınır kapılarından geçiş yapan Türk plakalı kamyonlar
              için ayrıca kamyon başına bir ücret uygulanıyor: ihracatta{" "}
              <strong>415 TL</strong>, diğer işlemlerde{" "}
              <strong>651 TL</strong>.
            </p>
          </div>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Bu ücretler, özellikle teslim süresi kritik olan sektörlerde
          (gıda, tekstil sevkiyatı, yedek parça, mevsimlik ürün ihracatı
          gibi) lojistik maliyetin bir parçası olarak önceden planlamaya
          dahil edilmesi gereken bir kalem.
        </p>
      </section>

      {/* 5. GERİ VERME */}
      <section id="geriverme" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Gümrük Vergisi İadesinde Yetki Sınırı Neden Önemli?
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Gümrük Kanunu&apos;nun 210 ve devamı maddeleri, fazla veya
          yersiz tahsil edilen gümrük vergisinin şirkete geri ödenmesini
          (&quot;geri verme&quot;) veya henüz tahsil edilmemiş bir
          verginin artık aranmamasına karar verilmesini (&quot;kaldırma&quot;)
          düzenliyor. Gümrük Yönetmeliği&apos;nin 500. maddesi ise bu
          kararı kimin verebileceğini, tutara göre üç kademeli bir
          yetki sistemiyle belirliyor.
        </p>
        <p className="mb-6 leading-8 text-gray-700">
          2027 itibarıyla <strong>6.046.000 TL</strong>&apos;ye kadar olan
          geri verme/kaldırma talepleri, başvurunun yapıldığı gümrük
          müdürlüğü tarafından doğrudan sonuçlandırılabiliyor.{" "}
          <strong>60.587.000 TL</strong>&apos;ye kadar olan talepler
          gümrük ve dış ticaret bölge müdürlüklerinin yetkisinde; bu
          tutarın üzerindeki talepler ise Ticaret Bakanlığı&apos;nın
          onayına gidiyor. Yetki sınırının her yıl yükselmesi, pratikte
          daha büyük tutarlı iade taleplerinin de yerel düzeyde, Bakanlık
          onayı beklenmeden sonuçlandırılabilmesi anlamına geliyor; bu da
          süreci şirket lehine hızlandıran bir detay.
        </p>
      </section>

      {/* 6. KİMLER ETKİLENİYOR */}
      <section id="kimler" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Kimler Etkileniyor?
        </h2>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-orange-200 bg-orange-50 p-8">
            <h3 className="mb-6 text-2xl font-bold text-orange-700">
              ⚠️ Doğrudan İlgilenmesi Gerekenler
            </h3>
            <ul className="space-y-4 text-gray-700">
              <li>✔ Düzenli ihracat veya ithalat yapan üretici ve ticaret şirketleri</li>
              <li>✔ Gümrük müşavirlik hizmeti veren firmalar</li>
              <li>✔ Kara sınır kapılarından sık kamyon sevkiyatı yapan lojistik şirketleri</li>
              <li>✔ Hafta sonu veya tatil günü teslim zorunluluğu olan sektörler (perakende, gıda, otomotiv yan sanayi gibi)</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
            <h3 className="mb-6 text-2xl font-bold text-green-700">
              ✅ Riski Daha Düşük Olanlar
            </h3>
            <ul className="space-y-4 text-gray-700">
              <li>✔ Beyanname süreçlerini deneyimli bir gümrük müşaviriyle yürüten şirketler</li>
              <li>✔ Yetkilendirilmiş Yükümlü Statüsü (YYS) sahibi, iç kontrol süreçleri güçlü firmalar</li>
              <li>✔ Sevkiyat planlamasını mesai saatleri içinde tamamlayacak şekilde yönetenler</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 7. KARIŞTIRMAYIN */}
      <section id="karistirmayin" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Karıştırmayın: Gümrük Cezası mı, VUK Cezası mı?
        </h2>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-red-700">
            ⚠️ İki Ayrı Mevzuat, İki Ayrı Yaptırım
          </h3>
          <p className="leading-8 text-gray-700">
            Bu yazıdaki gümrük usulsüzlük cezası, Vergi Usul Kanunu&apos;ndaki
            usulsüzlük ve özel usulsüzlük cezalarıyla sıkça karıştırılır;
            ikisi de aynı yeniden değerleme oranıyla her yıl güncellendiği
            için bu karışıklık doğal. Ancak ikisi tamamen farklı
            mevzuatlara ve farklı idarelere dayanıyor.{" "}
            <strong>Gümrük Kanunu m.241 ve Gümrük Yönetmeliği m.584</strong>{" "}
            kapsamındaki cezalar, gümrük idaresi (Ticaret Bakanlığı&apos;na
            bağlı gümrük müdürlükleri) tarafından, beyanname ve gümrük
            işlemlerindeki şekil/süre eksikliklerine uygulanır.{" "}
            <strong>VUK usulsüzlük cezaları</strong> ise Gelir İdaresi
            Başkanlığı tarafından, fatura/defter düzeni ve vergi beyan
            yükümlülüklerine aykırılıklar için kesilir. Bir ihracat
            işleminde her iki idareyle de ayrı ayrı muhatap olunabilir;
            biri diğerinin yerine geçmez. Ayrıca gümrük cezasını, asıl
            ödenmesi gereken gümrük vergisiyle karıştırmamak gerekir: ceza
            bir yaptırımdır, vergi ise malın ithal veya ihracından doğan
            asıl mali yükümlülüktür.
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
            ✅ Tutarlar 1 Ocak 2027&apos;den itibaren geçerli; 2026 içindeki işlemlere 2026 tutarları uygulanır
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Mesai dışı işlem talebini önceden planlayın; saat ve kamyon başına ücret birikerek maliyeti artırabilir
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Usulsüzlük cezası beyanname başına değil, tespit edilen her ihlal için ayrı uygulanabilir
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Gümrük vergisi iade/kaldırma talebinizi, güncel yetki sınırlarını bilerek doğru merciye yönlendirin
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Gümrük ve VUK cezalarını ayrı sistemler olarak takip edin; biri ödendi diye diğeri uygulanmaz sanmayın
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Beyanname ve belge süreçlerinizi, ihracat/ithalat danışmanlığınızla birlikte düzenli kontrol ettirin
          </div>
        </div>

        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Şirketlerin gümrük usulsüzlük cezalarını küçük bir tutar
            olduğu için önemsememesi sık görülen bir yaklaşım; ama asıl
            risk tek bir cezanın büyüklüğünde değil, aynı hatanın tekrar
            eden beyannamelerde defalarca tespit edilmesinde ortaya
            çıkıyor. Gümrük mevzuatına uyumda en sık gözden kaçan nokta,
            mesai dışı işlem taleplerinin lojistik planlamayla değil,
            son anda operasyonel bir zorunluluk olarak gündeme
            gelmesidir; bu da hem ek maliyeti hem de hata riskini
            artırıyor.
          </p>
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
              href="https://www.resmigazete.gov.tr/eskiler/2026/12/20261210-12.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Gümrük Genel Tebliği (Gümrük İşlemleri) (Seri No: 219), 10 Aralık 2026 tarihli ve 33456 sayılı Resmî Gazete
            </a>
          </li>
          <li>
            <a
              href="https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=4458&MevzuatTur=1&MevzuatTertip=5"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              4458 Sayılı Gümrük Kanunu (mevzuat.gov.tr)
            </a>
          </li>
          <li>
            <a
              href="https://ticaret.gov.tr/gumruk-islemleri/mevzuat/tebligler"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Ticaret Bakanlığı - Gümrük İşlemleri Mevzuatı ve Tebliğler
            </a>
          </li>
          <li>
            <Link
              href="/blog/2027-yeniden-degerleme-orani-sirketlere-etkisi"
              className="text-orange-600 underline"
            >
              2027 Yeniden Değerleme Oranı %27,83 Oldu: Şirketlere Etkisi
            </Link>
          </li>
        </ul>
      </section>

      {/* 10. SSS */}
      <section id="sss" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          10. Sık Sorulan Sorular
        </h2>
        <div className="space-y-6">
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Gümrükteki ceza ve ücretler neden her yıl değişiyor?
            </h3>
            <p className="leading-8 text-gray-700">
              Gümrük Kanunu, Bakanlar Kurulu Kararı ve Gümrük
              Yönetmeliği&apos;ndeki ilgili maddeler, bu tutarların her
              yıl bir önceki yılın Vergi Usul Kanunu&apos;na göre
              belirlenen yeniden değerleme oranında artırılmasını
              öngörür. 2027 tutarları, 2026 için açıklanan %27,83 oranına
              göre hesaplanmıştır.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Usulsüzlük cezası hangi durumda kesilir?
            </h3>
            <p className="leading-8 text-gray-700">
              Gümrük idaresine karşı yerine getirilmesi gereken bir
              işlemin, mevzuatın öngördüğü şekil veya sürede
              tamamlanmaması genel bir usulsüzlük olarak değerlendirilir
              ve 2027&apos;de bu ihlal için 1.909 TL ceza uygulanır. Daha
              ağır bir yaptırımı gerektiren durumlar (vergi kaybı,
              kaçakçılık gibi) bu maddenin kapsamı dışındadır ve ayrı
              hükümlere tabidir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Mesai dışı gümrük işlemi her zaman mı mümkün?
            </h3>
            <p className="leading-8 text-gray-700">
              Mesai dışı işlem talebi, ilgili gümrük idaresinin kapasitesi
              ve onayına bağlıdır; otomatik bir hak değildir. Talep kabul
              edilirse, 2027&apos;de ihracatta saat başına 176 TL,
              ithalatta 415 TL ve kamyon başına ayrıca 415-651 TL
              arasında ek ücret uygulanır.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Fazla ödediğim gümrük vergisini nasıl geri alabilirim?
            </h3>
            <p className="leading-8 text-gray-700">
              Gümrük Kanunu&apos;nun 210 ve devamı maddelerine göre, fazla
              veya yersiz tahsil edilen gümrük vergisi için ilgili gümrük
              idaresine geri verme/kaldırma başvurusu yapılır. 2027&apos;de
              6.046.000 TL&apos;ye kadar olan talepler gümrük müdürlüğü
              tarafından, 60.587.000 TL&apos;ye kadar olanlar bölge
              müdürlüğü tarafından, bu tutarın üzerindekiler ise Ticaret
              Bakanlığı tarafından sonuçlandırılır.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Gümrük usulsüzlük cezası ile vergi usulsüzlük cezası aynı şey mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Gümrük usulsüzlük cezası Gümrük Kanunu ve Gümrük
              Yönetmeliği&apos;ne, vergi usulsüzlük cezası ise Vergi Usul
              Kanunu&apos;na dayanır. Birincisini gümrük idaresi, ikincisini
              Gelir İdaresi Başkanlığı uygular; bir şirket aynı dönemde
              her ikisinden de ayrı ayrı ceza alabilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              2026 yılında gerçekleşen bir işleme 2027 tutarları mı uygulanır?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Yeni tutarlar 1 Ocak 2027&apos;den itibaren geçerli
              olduğu için, 2026 içinde gerçekleşen işlem ve ihlallere o
              tarihte yürürlükte olan 2026 tutarları (örneğin usulsüzlük
              cezasında 1.494 TL) uygulanır.
            </p>
          </div>
        </div>
      </section>

      {/* SONUÇ */}
      <section id="sonuc" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          Sonuç
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Gümrük işlemlerindeki ceza ve ücretler, çoğu şirketin dış
          ticaret maliyetini hesaplarken göz ardı ettiği ama her yıl
          düzenli olarak artan bir kalem. 2027&apos;de usulsüzlük cezası
          1.909 TL&apos;ye, mesai ücretleri ihracatta 176 TL&apos;ye,
          diğer işlemlerde 415 TL&apos;ye kadar çıktı.
        </p>
        <p className="text-lg leading-9 text-gray-700">
          Bu tutarlardan kaçınmanın yolu karmaşık bir işlem değil:
          beyanname ve belge süreçlerini düzenli kontrol ettirmek, mesai
          dışı işlem ihtiyacını önceden planlamak ve varsa bekleyen bir
          gümrük vergisi iade talebini güncel yetki sınırlarına göre
          doğru merciye yönlendirmek. Yıl başına girerken bu kalemleri
          bir kez gözden geçirmek, 2027&apos;de beklenmedik bir maliyetle
          karşılaşma riskini azaltır.
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/blog/gumruk-mevzuati-yetkilendirilmis-yukumlu-statusu-yys-nedir"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">GÜMRÜK MEVZUATI • İHRACAT DESTEKLERİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Yetkilendirilmiş Yükümlü Statüsü (YYS) Nedir?</h3>
          </Link>
          <Link
            href="/blog/ttk-idari-para-cezalari-2027-ticari-defter-hamiline-pay-senedi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">TİCARET HUKUKU • TTK İDARİ PARA CEZALARI • 2027</div>
            <h3 className="text-lg font-bold text-[#071A2F]">TTK&apos;da 2027 İdari Para Cezaları Açıklandı</h3>
          </Link>
          <Link
            href="/blog/2027-yeniden-degerleme-orani-sirketlere-etkisi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">VERGİ DANIŞMANLIĞI • YENİDEN DEĞERLEME ORANI • 2027</div>
            <h3 className="text-lg font-bold text-[#071A2F]">2027 Yeniden Değerleme Oranı %27,83 Oldu</h3>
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
                name: "Gümrükteki ceza ve ücretler neden her yıl değişiyor?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Gümrük Kanunu, Bakanlar Kurulu Kararı ve Gümrük Yönetmeliği'ndeki ilgili maddeler, bu tutarların her yıl bir önceki yılın Vergi Usul Kanunu'na göre belirlenen yeniden değerleme oranında artırılmasını öngörür. 2027 tutarları, 2026 için açıklanan %27,83 oranına göre hesaplanmıştır.",
                },
              },
              {
                "@type": "Question",
                name: "Usulsüzlük cezası hangi durumda kesilir?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Gümrük idaresine karşı yerine getirilmesi gereken bir işlemin, mevzuatın öngördüğü şekil veya sürede tamamlanmaması genel bir usulsüzlük olarak değerlendirilir ve 2027'de bu ihlal için 1.909 TL ceza uygulanır. Daha ağır bir yaptırımı gerektiren durumlar bu maddenin kapsamı dışındadır ve ayrı hükümlere tabidir.",
                },
              },
              {
                "@type": "Question",
                name: "Mesai dışı gümrük işlemi her zaman mı mümkün?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Mesai dışı işlem talebi, ilgili gümrük idaresinin kapasitesi ve onayına bağlıdır; otomatik bir hak değildir. Talep kabul edilirse, 2027'de ihracatta saat başına 176 TL, ithalatta 415 TL ve kamyon başına ayrıca 415-651 TL arasında ek ücret uygulanır.",
                },
              },
              {
                "@type": "Question",
                name: "Fazla ödediğim gümrük vergisini nasıl geri alabilirim?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Gümrük Kanunu'nun 210 ve devamı maddelerine göre, fazla veya yersiz tahsil edilen gümrük vergisi için ilgili gümrük idaresine geri verme/kaldırma başvurusu yapılır. 2027'de 6.046.000 TL'ye kadar olan talepler gümrük müdürlüğü tarafından, 60.587.000 TL'ye kadar olanlar bölge müdürlüğü tarafından, bu tutarın üzerindekiler ise Ticaret Bakanlığı tarafından sonuçlandırılır.",
                },
              },
              {
                "@type": "Question",
                name: "Gümrük usulsüzlük cezası ile vergi usulsüzlük cezası aynı şey mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. Gümrük usulsüzlük cezası Gümrük Kanunu ve Gümrük Yönetmeliği'ne, vergi usulsüzlük cezası ise Vergi Usul Kanunu'na dayanır. Birincisini gümrük idaresi, ikincisini Gelir İdaresi Başkanlığı uygular; bir şirket aynı dönemde her ikisinden de ayrı ayrı ceza alabilir.",
                },
              },
              {
                "@type": "Question",
                name: "2026 yılında gerçekleşen bir işleme 2027 tutarları mı uygulanır?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. Yeni tutarlar 1 Ocak 2027'den itibaren geçerli olduğu için, 2026 içinde gerçekleşen işlem ve ihlallere o tarihte yürürlükte olan 2026 tutarları (örneğin usulsüzlük cezasında 1.494 TL) uygulanır.",
                },
              },
            ],
          }),
        }}
      />
    </BlogLayout>
  );
}
