import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title:
    "GEKAP 2027 Tutarları: Plastik Poşet 1,30 TL Oldu, Ambalaj Kullanan Şirketler Ne Ödeyecek? | Koray Akdağ",
  description:
    "Çevre, Şehircilik ve İklim Değişikliği Bakanlığı'nın 18 Aralık 2026 tarihli ve 33464 sayılı Resmî Gazete'de yayımladığı 2027/1 sayılı tebliğle, Geri Kazanım Katılım Payı (GEKAP) tutarları 2027 için yüzde 27,83 artırıldı. Plastik poşet, lastik, pil/akü, elektrikli-elektronik eşya ve ambalaj türlerine göre resmî tutarlar, kimlerin mükellef olduğu, beyan dönemi ve dikkat edilmesi gerekenlerle güncel rehber.",
  keywords: [
    "gekap 2027 tutarları",
    "geri kazanım katılım payı 2027",
    "plastik poşet gekap tutarı",
    "gekap beyannamesi kimler verir",
    "ambalaj gekap tutarları 2027",
    "gekap beyan dönemi",
    "2872 sayılı kanun ek madde 11",
    "gekap mükellefi kimdir",
  ],
  alternates: {
    canonical: "/blog/gekap-2027-tutarlari-plastik-poset-ambalaj-kimler-odeyecek",
  },
};

export default function Gekap2027TutarlariPage() {
  return (
    <BlogLayout
      title="Plastik Poşet 1,30 TL'ye Çıktı: GEKAP 2027 Tutarları Açıklandı, Ambalaj Kullanan Şirketler Ne Ödeyecek?"
      description="Çevre, Şehircilik ve İklim Değişikliği Bakanlığı'nın 18 Aralık 2026 tarihli ve 33464 sayılı Resmî Gazete'de yayımladığı 2027/1 sayılı tebliğle, Geri Kazanım Katılım Payı (GEKAP) tutarları 2027 için yüzde 27,83 artırıldı. Plastik poşet, lastik, pil/akü, elektrikli-elektronik eşya ve ambalaj türlerinde geçerli yeni tutarlar, mükellefiyet ve beyan süreciyle güncel rehber."
      category="SÜRDÜRÜLEBİLİRLİK • GEKAP (GERİ KAZANIM KATILIM PAYI) • 2027"
      date="Aralık 2026"
      readTime="12 Dakika"
      coverImage="https://images.unsplash.com/photo-1721622248651-6189e9663ab1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      slug="gekap-2027-tutarlari-plastik-poset-ambalaj-kimler-odeyecek"
      ctaHeading="GEKAP Mükellefiyetinizi Birlikte Netleştirelim"
      ctaText="Ürettiğiniz veya ithal ettiğiniz ürünler, kullandığınız ambalaj türü ve sattığınız elektrikli-elektronik eşya kalemleri üzerinden GEKAP mükellefi olup olmadığınızı, mükellefiyseniz hangi dönemde ne tutar beyan etmeniz gerektiğini muhasebe ve vergi danışmanlığı sürecinizin bir parçası olarak birlikte değerlendirelim; ayrı bir yerel danışman aramanıza gerek yok."
    >
      {/* GİRİŞ */}
      <p className="mb-8 text-lg leading-9 text-gray-700">
        Çevre Kanunu&apos;ndaki idari para cezalarıyla aynı Aralık ayında,
        üretim ve ithalat yapan şirketleri çok daha geniş bir yelpazede
        ilgilendiren başka bir tebliğ daha yayımlandı: Geri Kazanım Katılım
        Payı (GEKAP) tutarları. Çevre, Şehircilik ve İklim Değişikliği
        Bakanlığı, 18 Aralık 2026 tarihli ve 33464 sayılı Resmî
        Gazete&apos;de yayımladığı 2027/1 sayılı tebliğle, plastik poşetten
        araç lastiğine, pil ve akülerden ambalaj malzemesine kadar onlarca
        ürün kaleminin GEKAP tutarını 2027 için yeniden belirledi. Bu yazıda
        hem idari para cezalarından hem de daha önce yazdığımız{" "}
        <Link
          href="/blog/cevre-kanunu-idari-para-cezalari-2027"
          className="text-orange-600 underline"
        >
          Çevre Kanunu idari para cezalarından
        </Link>{" "}
        tamamen farklı bir mekanizma olan GEKAP&apos;ın ne olduğunu, kimlerin
        ödediğini, 2027&apos;de geçerli resmî tutarları ve beyan sürecini
        tebliğ metnine dayanarak anlatıyoruz.
      </p>

      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ GEKAP tutarları, 2026 yeniden değerleme oranı olan{" "}
            <strong>%27,83</strong> esas alınarak 1 Ocak 2027&apos;den
            itibaren yeniden belirlendi.
          </li>
          <li>
            ✔ Plastik poşet (plastik alışveriş torbası) tutarı adet başına{" "}
            <strong>1,30 TL</strong> oldu.
          </li>
          <li>
            ✔ Binek araç lastiği 42 TL/adet, otobüs/kamyon lastiği 89
            TL/adet, iş makinası lastiği 210 TL/adet olarak uygulanacak.
          </li>
          <li>
            ✔ Pil ve akü türlerinde kilogram başına 1 TL ile 10 TL arasında,
            lityum içeren araç bataryalarında 310 TL/kg GEKAP uygulanıyor.
          </li>
          <li>
            ✔ Ambalaj malzemelerinde (plastik, metal, kompozit, kâğıt-karton,
            cam, ahşap) hem kilogram hem adet başına ayrı tutarlar var;
            içecek ambalajları hacme göre kademeli fiyatlandırılıyor.
          </li>
          <li>
            ✔ GEKAP, ürünü veya ambalajı piyasaya ilk süren üretici ve
            ithalatçılar tarafından üçer aylık dönemler hâlinde beyan edilip
            ödeniyor; Çevre Kanunu&apos;ndaki idari para cezalarıyla karıştırılmamalı.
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
            1. GEKAP Nedir, Hangi Tebliğe Dayanıyor?
          </Link>
          <Link href="#kimler" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. GEKAP&apos;ı Kim Öder?
          </Link>
          <Link href="#tutarlar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. 2027 Yılı Ürün Bazlı GEKAP Tutarları
          </Link>
          <Link href="#ambalaj" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Ambalaj Türüne Göre 2027 Tutarları
          </Link>
          <Link href="#beyan" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Beyan Dönemi ve Ödeme Süreci
          </Link>
          <Link href="#karistirmayin" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Karıştırmayın: GEKAP mi, Çevre Cezası mı?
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

      {/* 1. GEKAP NEDİR */}
      <section id="nedir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. GEKAP Nedir, Hangi Tebliğe Dayanıyor?
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Geri Kazanım Katılım Payı, 2872 sayılı Çevre Kanunu&apos;na eklenen
          ek 11. madde uyarınca, kanuna ekli (1) sayılı listede yer alan
          ürünleri piyasaya süren üretici ve ithalatçılardan alınan bir
          katılım payıdır. Amaç, bu ürünlerin kullanım ömrü sonunda geri
          kazanımını, toplanmasını ve bertarafını finanse etmek. Tutarlar
          sabit değil: her yıl, bir önceki yıl için Vergi Usul
          Kanunu&apos;na göre belirlenen{" "}
          <Link
            href="/blog/2027-yeniden-degerleme-orani-sirketlere-etkisi"
            className="text-orange-600 underline"
          >
            yeniden değerleme oranında
          </Link>{" "}
          güncelleniyor. 2027 için esas alınan oran da diğer vergi ve ceza
          kalemlerinde kullanılan %27,83&apos;tür.
        </p>
        <div className="my-10 rounded-2xl border border-blue-200 bg-blue-50 p-8">
          <h3 className="mb-6 text-2xl font-bold text-[#071A2F]">
            📌 Tebliğin Künyesi
          </h3>
          <ul className="space-y-4 text-lg text-gray-700">
            <li>✔ Yayımlayan: Çevre, Şehircilik ve İklim Değişikliği Bakanlığı</li>
            <li>✔ Yayım tarihi: 18 Aralık 2026, Resmî Gazete Sayı: 33464</li>
            <li>✔ Tam adı: &quot;2872 Sayılı Çevre Kanunu Uyarınca Alınacak Geri Kazanım Katılım Payı Tutarlarına İlişkin Tebliğ (2027/1)&quot;</li>
            <li>✔ Yürürlük: 1 Ocak 2027 - 31 Aralık 2027</li>
            <li>✔ Dayanak: 2872 sayılı Çevre Kanunu ek madde 11 ve VUK mükerrer 298&apos;deki %27,83 yeniden değerleme oranı</li>
          </ul>
        </div>
      </section>

      {/* 2. KİM ÖDER */}
      <section id="kimler" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. GEKAP&apos;ı Kim Öder?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          GEKAP&apos;ın mükellefi, kanuna ekli listede yer alan ürünü veya
          ambalajı Türkiye piyasasına ilk süren taraftır. Pratikte bu, iki
          ana grupta toplanıyor:
        </p>
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-orange-200 bg-orange-50 p-8">
            <h3 className="mb-6 text-2xl font-bold text-orange-700">
              📦 Ürünü Üreten veya İthal Eden
            </h3>
            <ul className="space-y-4 text-gray-700">
              <li>✔ Plastik poşet üreten veya satış noktasında tüketiciye veren işletmeler</li>
              <li>✔ Lastik üreticileri ve lastik ithalatçıları</li>
              <li>✔ Pil, akü ve araç bataryası üreten/ithal eden şirketler</li>
              <li>✔ Madeni yağ ve bitkisel yağ üreten/ithal eden işletmeler</li>
              <li>✔ Televizyon, bilişim ekipmanı, beyaz eşya ve diğer elektrikli-elektronik eşya üreticileri/ithalatçıları</li>
              <li>✔ İlaç üreticileri ve ithalatçıları</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
            <h3 className="mb-6 text-2xl font-bold text-green-700">
              🧴 Ambalajı Piyasaya Süren
            </h3>
            <ul className="space-y-4 text-gray-700">
              <li>✔ Kendi ürününü plastik, metal, kompozit, kâğıt-karton, cam veya ahşap ambalajla paketleyip satan şirketler</li>
              <li>✔ İçecek, gıda, kozmetik, temizlik ürünü gibi ambalajlı ürün üreten işletmeler</li>
              <li>✔ Ambalaj malzemesini kendisi üretmese bile, bu ambalajla ürününü ilk kez piyasaya süren taraf (genellikle ambalajı dolduran/ürünü paketleyen şirket)</li>
              <li>✔ İhracatta kullanılan ambalajlar genel kural olarak kapsam dışında değerlendiriliyor; iç piyasaya yönelik satışlardaki ambalaj esas alınıyor</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. TUTARLAR */}
      <section id="tutarlar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. 2027 Yılı Ürün Bazlı GEKAP Tutarları
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Tebliğ eki listede, 1 Ocak - 31 Aralık 2027 arasında uygulanacak
          tutarlar ürün cinsine göre ayrı ayrı belirleniyor. Aşağıdaki
          tabloda şirketleri en çok ilgilendiren kalemler yer alıyor.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left text-sm md:text-base">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-4">Ürün Cinsi</th>
                <th className="p-4">2027 Tutarı</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Plastik poşet (plastik alışveriş torbası)</td>
                <td className="p-4 font-bold text-orange-600">1,30 TL/adet</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Lastik (binek araç)</td>
                <td className="p-4 font-bold text-orange-600">42 TL/adet</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Lastik (otobüs, kamyon, kamyonet, yükleyici/kazıcı ve diğerleri)</td>
                <td className="p-4 font-bold text-orange-600">89 TL/adet</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Lastik (iş makinası lastikleri)</td>
                <td className="p-4 font-bold text-orange-600">210 TL/adet</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Dolgu lastikler</td>
                <td className="p-4 font-bold text-orange-600">100 TL/adet</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Akümülatör (kurşun asitli)</td>
                <td className="p-4 font-bold text-orange-600">4,20 TL/kg</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Akümülatör (nikel kadmiyumlu)</td>
                <td className="p-4 font-bold text-orange-600">10,00 TL/kg</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Çinko karbon / alkali silindirik piller</td>
                <td className="p-4 font-bold text-orange-600">42 TL/kg</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Lityum silindirik şarjlı ve primer piller (araç bataryası hariç)</td>
                <td className="p-4 font-bold text-orange-600">100 TL/kg</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Otomotiv pilleri (kurşun içerenler hariç) / lityum içeren araç bataryaları</td>
                <td className="p-4 font-bold text-orange-600">310 TL/kg</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Madeni yağ</td>
                <td className="p-4 font-bold text-orange-600">10,00 TL/kg</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Bitkisel yağ</td>
                <td className="p-4 font-bold text-orange-600">2,10 TL/kg</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Elektrikli-elektronik eşya: TV/monitör, bilişim-telekomünikasyon ekipmanı, küçük ev aleti</td>
                <td className="p-4 font-bold text-orange-600">4,20 TL/kg</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Beyaz eşya (buzdolabı/iklimlendirme hariç)</td>
                <td className="p-4 font-bold text-orange-600">5,40 TL/kg</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Buzdolabı / soğutucu / iklimlendirme cihazı</td>
                <td className="p-4 font-bold text-orange-600">6,70 TL/kg</td>
              </tr>
              <tr>
                <td className="p-4">Aydınlatma ekipmanları</td>
                <td className="p-4 font-bold text-orange-600">2,10 TL/adet</td>
              </tr>
              <tr>
                <td className="p-4">İlaç</td>
                <td className="p-4 font-bold text-orange-600">0,21 TL/kutu veya şişe</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm text-gray-500">
          Not: Tutarlar, Çevre, Şehircilik ve İklim Değişikliği
          Bakanlığı&apos;nın 18 Aralık 2026 tarihli ve 33464 sayılı Resmî
          Gazete&apos;de yayımlanan 2027/1 sayılı tebliğ ekindeki listeye
          dayanır ve kuruş cinsinden verilen orijinal tutarlar bu tabloda TL
          olarak gösterilmiştir.
        </p>
      </section>

      {/* 4. AMBALAJ TUTARLARI */}
      <section id="ambalaj" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Ambalaj Türüne Göre 2027 Tutarları
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Ambalaj malzemeleri için tebliğ ayrı bir tablo kullanıyor; içecek
          ambalajları hacme göre adet başına, diğer ambalajlar ise genellikle
          kilogram başına ücretlendiriliyor.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left text-sm md:text-base">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-4">Ambalaj Türü</th>
                <th className="p-4">2027 Tutarı</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Plastik ambalaj - içecek ambalajı (1,501 litre üzeri)</td>
                <td className="p-4 font-bold text-orange-600">0,53 TL/adet</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Plastik ambalaj - diğerleri (poşet hariç)</td>
                <td className="p-4 font-bold text-orange-600">8,90 TL/kg</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Metal ambalaj - içecek ambalajı</td>
                <td className="p-4 font-bold text-orange-600">0,38 TL/adet</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Metal ambalaj - diğerleri</td>
                <td className="p-4 font-bold text-orange-600">10,00 TL/kg</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Kompozit ambalaj (kâğıt-karton ağırlıklı içecek, 0,501 litre üzeri)</td>
                <td className="p-4 font-bold text-orange-600">0,53 TL/adet</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Kompozit ambalaj - diğerleri</td>
                <td className="p-4 font-bold text-orange-600">10,00 TL/kg</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Kâğıt-karton ambalaj</td>
                <td className="p-4 font-bold text-orange-600">4,20 TL/kg</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Cam ambalaj - içecek ambalajı (5,01 litre üzeri)</td>
                <td className="p-4 font-bold text-orange-600">1,30 TL/adet</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-4">Cam ambalaj - diğerleri</td>
                <td className="p-4 font-bold text-orange-600">4,20 TL/kg</td>
              </tr>
              <tr>
                <td className="p-4">Ahşap ambalaj</td>
                <td className="p-4 font-bold text-orange-600">2,10 TL/adet</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm text-gray-500">
          Not: İçecek ambalajlarında hacim arttıkça adet başına tutar da
          kademeli olarak yükseliyor; örneğin plastik içecek ambalajında
          0,33 litreye kadar 0,13 TL/adet, 1,501 litre üzerinde 0,53
          TL/adet uygulanıyor. Tam kademeli tablo için tebliğ ekine
          bakılmalıdır.
        </p>
      </section>

      {/* 5. BEYAN DÖNEMİ */}
      <section id="beyan" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Beyan Dönemi ve Ödeme Süreci
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          GEKAP, Gelir İdaresi Başkanlığı&apos;nın Dijital Vergi Dairesi
          üzerinden verilen GEKAP Beyannamesi ile beyan ediliyor. Beyan
          dönemi üçer aylık dilimler hâlinde işliyor ve her dönemin beyan
          ve ödeme süresi, dönemi izleyen ayın sonuna kadar devam ediyor:
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl">🗓️</div>
            <h3 className="text-lg font-bold">Ocak - Şubat - Mart</h3>
            <p className="mt-2 text-sm text-gray-600">Beyan ve ödeme süresi Nisan ayı sonuna kadar</p>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl">🗓️</div>
            <h3 className="text-lg font-bold">Nisan - Mayıs - Haziran</h3>
            <p className="mt-2 text-sm text-gray-600">Beyan ve ödeme süresi Temmuz ayı sonuna kadar</p>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl">🗓️</div>
            <h3 className="text-lg font-bold">Temmuz - Ağustos - Eylül</h3>
            <p className="mt-2 text-sm text-gray-600">Beyan ve ödeme süresi Ekim ayı sonuna kadar</p>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl">🗓️</div>
            <h3 className="text-lg font-bold">Ekim - Kasım - Aralık</h3>
            <p className="mt-2 text-sm text-gray-600">Beyan ve ödeme süresi izleyen yılın Ocak ayı sonuna kadar</p>
          </div>
        </div>
        <p className="mt-8 text-lg leading-9 text-gray-700">
          Beyanname, ilgili dönemde GEKAP kapsamına giren bir işlemi (ürün
          veya ambalaj piyasaya sürme) gerçekleştiren mükellefler tarafından
          verilir. GEKAP kapsamında bir işlemi için ilk kez beyanname
          verildiğinde vergi dairesi mükellefiyeti otomatik olarak açıyor.
          Tahakkuk eden tutar, beyanname verme süresi içinde ödenmesi
          gereken bir tutar.
        </p>
      </section>

      {/* 6. KARIŞTIRMAYIN */}
      <section id="karistirmayin" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Karıştırmayın: GEKAP mi, Çevre Cezası mı?
        </h2>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-red-700">
            ⚠️ İki Ayrı Tebliğ, İki Ayrı Mekanizma
          </h3>
          <p className="leading-8 text-gray-700">
            Aralık ayında yayımlanan iki ayrı tebliğ sık sık birbirine
            karıştırılıyor. <strong>GEKAP</strong>, bir ürünü veya ambalajı
            piyasaya sürmenin bir maliyeti, yani sürekli ve düzenli ödenen
            bir katılım payı. <strong>Çevre Kanunu idari para cezaları</strong>{" "}
            ise bir ihlalin (örneğin çevre izni almadan tesis işletmenin
            veya atık yönetimi yükümlülüğünü yerine getirmemenin) sonucunda
            kesilen bir yaptırım. Bir şirket GEKAP mükellefi olup düzenli
            beyan verirken aynı zamanda çevre izni ihlali nedeniyle ayrı bir
            idari para cezasıyla karşılaşabilir; bu iki yükümlülük birbirinin
            yerine geçmez ve birinin yerine getirilmesi diğerini ortadan
            kaldırmaz.
          </p>
        </div>
      </section>

      {/* 7. DİKKAT + UZMAN NOTU */}
      <section id="dikkat" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Dikkat Edilmesi Gerekenler
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Tutarlar 1 Ocak 2027&apos;den itibaren geçerli; 2026 içindeki piyasaya sürüm işlemlerinde 2026 tutarları uygulanır
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Beyan üçer aylık dönemler hâlinde Dijital Vergi Dairesi üzerinden yapılır, kâğıt beyanname kabul edilmez
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ GEKAP kapsamına giren bir işlemi olmayan şirketlerin beyanname verme zorunluluğu bulunmuyor
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ İçecek ambalajlarında tutar hacme göre kademeli artıyor; en doğru hesap için ürün bazında kontrol gerekir
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ GEKAP, Çevre Kanunu&apos;ndaki idari para cezalarından ayrı bir yükümlülük; ikisi birbirinin yerine geçmez
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Mükellefiyet ve beyan sürecinizi ayrı bir yerel danışman aramadan, mevcut muhasebe/vergi danışmanlığı ilişkinizle birlikte yönetebilirsiniz
          </div>
        </div>

        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Şirketlerin GEKAP değerlendirmesinde en sık gözden kaçırdığı
            nokta, mükellefiyetin yalnızca ana faaliyet konusuyla sınırlı
            olmadığı. Bir şirket kendi ürettiği ürün açısından GEKAP
            kapsamına girmese bile, o ürünü ambalajlayıp satışa sunduğu anda
            ambalaj üzerinden ayrı bir GEKAP yükümlülüğü doğabiliyor. Bu
            nedenle değerlendirme hem üretilen/ithal edilen ürün kategorisi
            hem de kullanılan ambalaj türü üzerinden birlikte yapılmalı;
            yalnızca birine bakmak eksik bir sonuca yol açabilir.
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
              href="https://www.resmigazete.gov.tr/eskiler/2026/12/20261218-6.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              2872 Sayılı Çevre Kanunu Uyarınca Alınacak Geri Kazanım Katılım Payı Tutarlarına İlişkin Tebliğ (2027/1), 18 Aralık 2026 tarihli ve 33464 sayılı Resmî Gazete
            </a>
          </li>
          <li>
            <a
              href="https://www.mevzuat.gov.tr/MevzuatMetin/1.5.2872.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              2872 Sayılı Çevre Kanunu (ek madde 11 dahil, mevzuat.gov.tr)
            </a>
          </li>
          <li>
            <a
              href="https://www.csb.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Çevre, Şehircilik ve İklim Değişikliği Bakanlığı
            </a>
          </li>
          <li>
            <a
              href="https://www.gib.gov.tr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Gelir İdaresi Başkanlığı (GEKAP Beyannamesi / Dijital Vergi Dairesi)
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
              GEKAP tutarları neden her yıl artıyor?
            </h3>
            <p className="leading-8 text-gray-700">
              2872 sayılı Çevre Kanunu&apos;nun ek 11. maddesi, GEKAP
              tutarlarının her yıl, bir önceki yıl için Vergi Usul
              Kanunu&apos;na göre belirlenen yeniden değerleme oranında
              güncellenmesini öngörür. 2027 tutarları, 2026 için açıklanan
              %27,83 oranına göre hesaplanmıştır.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              2027&apos;de plastik poşet GEKAP tutarı ne kadar?
            </h3>
            <p className="leading-8 text-gray-700">
              Plastik poşet (plastik alışveriş torbası) için 1 Ocak - 31
              Aralık 2027 arasında geçerli GEKAP tutarı adet başına 1,30
              TL&apos;dir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Ambalaj kullanan her şirket GEKAP öder mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır, yalnızca kanuna ekli listedeki ambalaj türlerini
              (plastik, metal, kompozit, kâğıt-karton, cam, ahşap)
              kullanarak ürününü ilk kez iç piyasaya süren taraf GEKAP
              mükellefi sayılır. İhracatta kullanılan ambalajlar genel
              kural olarak bu kapsamın dışında değerlendirilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              GEKAP beyannamesi ne zaman verilir?
            </h3>
            <p className="leading-8 text-gray-700">
              GEKAP Beyannamesi üçer aylık dönemler hâlinde Dijital Vergi
              Dairesi üzerinden verilir. Örneğin Ekim-Kasım-Aralık 2026
              dönemine ait beyan ve ödeme süresi, izleyen yılın Ocak ayı
              sonuna kadar devam eder.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              GEKAP ile Çevre Kanunu idari para cezaları aynı şey mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. GEKAP, ürünü veya ambalajı piyasaya sürmenin düzenli
              olarak ödenen bir katılım payıdır. Çevre Kanunu idari para
              cezaları ise çevre izni, atık yönetimi veya gürültü gibi
              yükümlülüklerin ihlali hâlinde kesilen ayrı bir yaptırımdır.
              Bir şirket her iki yükümlülükle de aynı anda karşı karşıya
              kalabilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              GEKAP kapsamına giren hiçbir işlemim yoksa beyanname vermem gerekir mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır, GEKAP tebliğ ve yönetmeliklerinde sayılan ürün veya
              ambalaj türlerinin ticaretini/kullanımını yapmayan şirketlerin
              beyanname verme zorunluluğu bulunmuyor. Mükellefiyet, ilgili
              dönemde kapsama giren bir işlem gerçekleştirildiğinde ortaya
              çıkıyor.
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
          GEKAP, çoğu şirketin yalnızca ambalajlı ürün satan firmaların
          sorunu sandığı ama aslında plastik poşetten lastiğe, pilden
          elektrikli-elektronik eşyaya kadar çok geniş bir ürün yelpazesini
          kapsayan bir yükümlülük. 2027&apos;de tutarlar yüzde 27,83
          arttı ve plastik poşet gibi günlük kullanılan kalemlerde bile
          hissedilir bir maliyete dönüştü.
        </p>
        <p className="text-lg leading-9 text-gray-700">
          Yıl sonuna girerken yapılması gereken şey basit: ürettiğiniz veya
          ithal ettiğiniz ürünlerin ve kullandığınız ambalaj türlerinin
          kanuna ekli listede yer alıp almadığını kontrol etmek, GEKAP
          mükellefiyetiniz varsa üçer aylık beyan takvimine uymak ve bu
          süreci Çevre Kanunu&apos;ndaki idari para cezası yükümlülüklerinden
          ayrı tutarak değerlendirmek.
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/blog/cevre-kanunu-idari-para-cezalari-2027"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">SÜRDÜRÜLEBİLİRLİK • ÇEVRE KANUNU İDARİ PARA CEZALARI • 2027</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Çevre Kanunu Cezaları Yüzde 27,83 Arttı</h3>
          </Link>
          <Link
            href="/blog/2027-yeniden-degerleme-orani-sirketlere-etkisi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">VERGİ DANIŞMANLIĞI • YENİDEN DEĞERLEME ORANI • 2027</div>
            <h3 className="text-lg font-bold text-[#071A2F]">2027 Yeniden Değerleme Oranı %27,83 Oldu</h3>
          </Link>
          <Link
            href="/blog/karbon-ayak-izi-hesaplama-kobiler-icin-rehber-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">SÜRDÜRÜLEBİLİRLİK • KARBON AYAK İZİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Karbon Ayak İzi Hesaplama ve Raporlama</h3>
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
                name: "GEKAP tutarları neden her yıl artıyor?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "2872 sayılı Çevre Kanunu'nun ek 11. maddesi, GEKAP tutarlarının her yıl, bir önceki yıl için Vergi Usul Kanunu'na göre belirlenen yeniden değerleme oranında güncellenmesini öngörür. 2027 tutarları, 2026 için açıklanan %27,83 oranına göre hesaplanmıştır.",
                },
              },
              {
                "@type": "Question",
                name: "2027'de plastik poşet GEKAP tutarı ne kadar?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Plastik poşet (plastik alışveriş torbası) için 1 Ocak - 31 Aralık 2027 arasında geçerli GEKAP tutarı adet başına 1,30 TL'dir.",
                },
              },
              {
                "@type": "Question",
                name: "Ambalaj kullanan her şirket GEKAP öder mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır, yalnızca kanuna ekli listedeki ambalaj türlerini (plastik, metal, kompozit, kâğıt-karton, cam, ahşap) kullanarak ürününü ilk kez iç piyasaya süren taraf GEKAP mükellefi sayılır. İhracatta kullanılan ambalajlar genel kural olarak bu kapsamın dışında değerlendirilir.",
                },
              },
              {
                "@type": "Question",
                name: "GEKAP beyannamesi ne zaman verilir?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "GEKAP Beyannamesi üçer aylık dönemler hâlinde Dijital Vergi Dairesi üzerinden verilir. Örneğin Ekim-Kasım-Aralık 2026 dönemine ait beyan ve ödeme süresi, izleyen yılın Ocak ayı sonuna kadar devam eder.",
                },
              },
              {
                "@type": "Question",
                name: "GEKAP ile Çevre Kanunu idari para cezaları aynı şey mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. GEKAP, ürünü veya ambalajı piyasaya sürmenin düzenli olarak ödenen bir katılım payıdır. Çevre Kanunu idari para cezaları ise çevre izni, atık yönetimi veya gürültü gibi yükümlülüklerin ihlali hâlinde kesilen ayrı bir yaptırımdır. Bir şirket her iki yükümlülükle de aynı anda karşı karşıya kalabilir.",
                },
              },
              {
                "@type": "Question",
                name: "GEKAP kapsamına giren hiçbir işlemim yoksa beyanname vermem gerekir mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır, GEKAP tebliğ ve yönetmeliklerinde sayılan ürün veya ambalaj türlerinin ticaretini/kullanımını yapmayan şirketlerin beyanname verme zorunluluğu bulunmuyor. Mükellefiyet, ilgili dönemde kapsama giren bir işlem gerçekleştirildiğinde ortaya çıkıyor.",
                },
              },
            ],
          }),
        }}
      />
    </BlogLayout>
  );
}
