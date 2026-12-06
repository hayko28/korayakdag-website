import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title: "Dubai'de Şirket Kurma Maliyeti 2026: Kalem Kalem Bütçe | Koray Akdağ",
  description:
    "Dubai'de şirket kurma maliyeti: lisans, ofis/flexi-desk, vize, Emirates ID, banka hesabı, muhasebe ve yıllık yenileme giderleri. Serbest bölgelerin yayımladığı güncel AED/USD tutarları ve ceza kalemleri.",
  keywords: [
    "dubai'de şirket kurma maliyeti",
    "dubai'de şirket açma maliyeti",
    "dubai şirket kuruluş ücretleri",
    "dubai free zone lisans ücreti",
    "dubai şirket yıllık gider",
    "dubai vize ücreti şirket",
    "dubai flexi desk maliyeti",
    "dubai şirket yenileme ücreti",
  ],
  alternates: {
    canonical: "/blog/dubaide-sirket-kurma-maliyeti-2026",
  },
};

const faqs = [
  {
    q: "Dubai'de şirket kurmak en az kaç dirhem tutar?",
    a: "Meydan Free Zone'un kendi sayfasında vizesiz temel lisans paketi 12.500 AED'den (yaklaşık 3.400 USD) başlıyor. Bu tutar yalnızca lisanstır. Bir ortak vizesi, Emirates ID, tıbbi test, sağlık sigortası, muhasebe ve banka hesabı eklendiğinde ilk yıl toplamı çoğu durumda 20.000 AED'nin üzerine çıkar. Vizesiz bir yapı kurmak mümkündür ancak BAE'de ikamet etmek ve banka hesabı açmak gibi ihtiyaçlar vizeyi fiilen zorunlu kılabilir.",
  },
  {
    q: "Dubai'de şirket açmak için sermaye yatırmak gerekir mi?",
    a: "Birçok serbest bölgede asgari sermaye şartı yoktur veya sembolik düzeydedir. Mainland'de ise faaliyete göre değişen sermaye beyanı olabilir. Ancak bazı bankalar hesap açılışında asgari bakiye ister. Bu tutar şirketin çalışma sermayesini fiilen bloke edebilir ve bütçeye ayrıca eklenmelidir.",
  },
  {
    q: "Dubai şirketinin her yıl ödediği zorunlu giderler nelerdir?",
    a: "Lisans yenileme bedeli, ofis veya flexi-desk kirası, establishment card yenilemesi, çalışan ve ortak vizelerinin yenilemesi ile sağlık sigortası, muhasebe ve kurumlar vergisi/KDV beyan giderleri sabit yıllık kalemlerdir. Serbest bölge ve pakete göre yıllık toplam 18.000 AED'den 50.000 AED'nin üzerine kadar değişebilir.",
  },
  {
    q: "Dubai'de şirket kurduktan sonra vergi kaydı yaptırmak zorunlu mu?",
    a: "Evet. BAE'de kurulan şirketler, geliri sıfır veya zararda olsa bile kurumlar vergisi kaydı yaptırmak zorundadır. Kayıt süresinde yapılmazsa Maliye Bakanlığı'nın duyurusuna göre 10.000 AED idari para cezası uygulanır. KDV kaydı ise son 12 ayda vergiye tabi arz 375.000 AED'yi aştığında zorunlu hale gelir.",
  },
  {
    q: "Dubai'de muhasebe ve beyan giderleri ne kadar tutar?",
    a: "Meydan Free Zone'un yayımladığı ek hizmet fiyatlarında aylık defter tutma 1.000-1.500 AED, KDV kaydı 1.500 AED, kurumlar vergisi başlangıç paketi 1.200 AED seviyesindedir. Faaliyet hacmi, fatura sayısı ve denetim ihtiyacı arttıkça bu kalem yükselir.",
  },
  {
    q: "Dubai'de şirket kurma maliyeti Türkiye'ye göre ucuz mu?",
    a: "Kurulum ve işletme giderleri açısından basit bir hizmet şirketi için ucuz sayılabilecek yapılar mümkündür. Ancak BAE'de ödenen kurulum ve yıllık giderlerin yanında Türkiye'deki yurt dışı yatırım bildirimi, CFC ve transfer fiyatlandırması gibi uyum maliyetleri de hesaba katılmalıdır. Doğru karşılaştırma, tüm kalemlerin birlikte değerlendirildiği toplam bütçedir.",
  },
];

export default function BlogPage() {
  return (
    <BlogLayout
      title="Dubai'de Şirket Kurma Maliyeti 2026: Lisans, Vize, Ofis, Banka ve Yıllık Giderler Kalem Kalem"
      description="Lisans ücretinin ötesinde Dubai'de şirket kurmanın gerçek bütçesi: ofis/flexi-desk, vize, Emirates ID, tıbbi test, banka hesabı, muhasebe, kurumlar vergisi ve KDV uyumu, yıllık yenileme ve ceza kalemleri. Serbest bölgelerin yayımladığı tutarlar AED ve USD olarak, tarihleriyle."
      category="YURT DIŞI ŞİRKET • BAE (DUBAİ) • 2026"
      date="2026"
      readTime="12 Dakika"
      slug="dubaide-sirket-kurma-maliyeti-2026"
      ctaHeading="Dubai Şirket Bütçenizi Birlikte Çıkaralım"
      ctaText="Faaliyetinize, ekip büyüklüğünüze ve hedef pazarınıza göre ilk yıl ve sonraki yıllar için kalem kalem bir Dubai bütçesi hazırlayalım. Kuruluşu da kuruluş sonrası muhasebeyi de biz yürütüyoruz."
    >
      {/* GİRİŞ + KISA CEVAP */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          📌 Kısa Cevap
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Dubai&apos;de şirket kurma maliyeti sorusunun tek bir cevabı yok,
          çünkü internette görülen &quot;12.500 AED&apos;den başlayan
          fiyatlar&quot; yalnızca lisans bedelini gösteriyor. Gerçek bütçe;
          lisans, ofis, vize, sağlık, banka, muhasebe ve vergi uyumunun
          toplamıdır ve her yıl tekrar eder.
        </p>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>✔ Vizesiz temel serbest bölge lisansı 12.500 AED&apos;den (yaklaşık 3.400 USD) başlıyor (Meydan, Haziran 2026 güncellemesi)</li>
          <li>✔ Bir ortak vizesi, Emirates ID ve tıbbi test dahil ilk yıl toplamı için gerçekçi bant 20.000-45.000 AED (5.450-12.250 USD)</li>
          <li>✔ DMCC gibi üst segment bölgelerde yalnızca flexi-desk 43.780 AED&apos;ye (yaklaşık 11.900 USD) çıkabiliyor</li>
          <li>✔ Muhasebe, KDV ve kurumlar vergisi uyumu yıllık sabit bir gider kalemidir</li>
          <li>✔ Kurumlar vergisi kaydını geciktirmenin cezası 10.000 AED (yaklaşık 2.700 USD)</li>
          <li>✔ 1 USD yaklaşık 3,67 AED olduğundan dolar karşılıkları yıl içinde değişmez</li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="#iki-parca" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            1. Maliyet İki Parçadan Oluşur: Kuruluş ve Yıllık
          </Link>
          <Link href="#lisans-ofis" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. Lisans, Ofis ve Flexi-Desk Ücretleri
          </Link>
          <Link href="#vize" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. Vize, Emirates ID, Tıbbi Test ve Sigorta
          </Link>
          <Link href="#banka" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Banka Hesabının Gerçek Maliyeti
          </Link>
          <Link href="#uyum" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Muhasebe, Vergi ve Uyum Giderleri
          </Link>
          <Link href="#senaryolar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Üç Örnek Bütçe Kurgusu
          </Link>
          <Link href="#yenileme" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            7. Yıllık Yenileme ve Gizli Maliyetler
          </Link>
          <Link href="#turkiye" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            8. Türkiye Tarafındaki Yükümlülükler
          </Link>
          <Link href="#sss" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            9. Sık Sorulan Sorular
          </Link>
          <Link href="#kaynaklar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            10. Resmî Kaynaklar
          </Link>
        </div>
      </div>

      {/* 1. İKİ PARÇA */}
      <section id="iki-parca" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Maliyet İki Parçadan Oluşur: Kuruluş ve Yıllık
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Bu yazı, serbest bölge ile anakara arasındaki yapısal farkları ve
          hangi iş modeline hangisinin uyduğunu anlatmıyor. O karar için{" "}
          <Link
            href="/blog/dubai-free-zone-mu-mainland-mi-maliyet-karsilastirma"
            className="text-orange-600 underline"
          >
            Dubai&apos;de Free Zone mu Mainland mı? 2026 Maliyet Karşılaştırması
          </Link>{" "}
          yazımıza,
          kuruluş adımlarının tamamı için{" "}
          <Link
            href="/blog/dubaide-sirket-nasil-kurulur"
            className="text-orange-600 underline"
          >
            Dubai&apos;de Şirket Nasıl Kurulur?
          </Link>{" "}
          rehberimize bakabilirsiniz. Burada tek bir soruya odaklanıyoruz:
          şirketi kurmak ve ayakta tutmak için hangi kalemlere ne kadar
          ödeyeceksiniz?
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Kalem</th>
                <th className="p-5">Ne Zaman Ödenir?</th>
                <th className="p-5">Yaklaşık Tutar (AED / USD)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Lisans ve kayıt</td>
                <td className="p-5">Kuruluşta, sonra her yıl</td>
                <td className="p-5">12.500-50.000 AED (3.400-13.600 USD), bölgeye göre</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Ofis / flexi-desk</td>
                <td className="p-5">Kuruluşta, sonra her yıl</td>
                <td className="p-5">0 AED&apos;den 43.780 AED&apos;ye (11.900 USD) kadar</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Vize ve Emirates ID</td>
                <td className="p-5">Kişi başı, 2 yılda bir</td>
                <td className="p-5">3.500-8.500 AED (950-2.300 USD) kişi başı</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Sağlık sigortası</td>
                <td className="p-5">Kişi başı, her yıl</td>
                <td className="p-5">Yaklaşık 600 AED&apos;den (165 USD) başlar</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Banka hesabı</td>
                <td className="p-5">Kuruluşta, sonra aylık</td>
                <td className="p-5">Aracı hizmeti 1.500 AED civarı, hesap ücretleri ve asgari bakiye bankaya göre</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Muhasebe ve vergi uyumu</td>
                <td className="p-5">Her ay ve her yıl</td>
                <td className="p-5">Defter 1.000-1.500 AED/ay, KDV kaydı 1.500 AED, kurumlar vergisi paketi 1.200 AED</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm leading-7 text-gray-600">
          Tutarlar, ilgili serbest bölgelerin kendi sayfalarında yayımladığı
          fiyatlara ve piyasada gözlenen bantlara dayanır. Aşağıdaki
          bölümlerde her rakamın kaynağı ve tarihi belirtilmiştir. Bölge,
          faaliyet sayısı ve paket kombinasyonuna göre nihai teklif
          değişir.
        </p>
      </section>

      {/* 2. LİSANS VE OFİS */}
      <section id="lisans-ofis" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. Lisans, Ofis ve Flexi-Desk Ücretleri
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Dubai free zone lisans ücreti, toplam bütçenin en görünür ama çoğu
          zaman en küçük parçasıdır. Aynı lisans bedeli, ofis şartı ve vize
          kotası nedeniyle bölgeler arasında üç katına varan toplam
          farklara dönüşür.
        </p>

        <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
          2.1. Bölgelerin Yayımladığı Tutarlar
        </h3>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Bölge</th>
                <th className="p-5">Yayımlanan Tutar (AED / USD)</th>
                <th className="p-5">Kaynak ve Tarih</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Meydan Free Zone</td>
                <td className="p-5">
                  Vizesiz temel lisans 12.500 AED (3.400 USD)&apos;den. Hızlı
                  (Fawri) lisans 15.000 AED (4.085 USD)&apos;den. Flexi-desk her
                  lisansa dahil. Ek faaliyet 1.000 AED
                </td>
                <td className="p-5">Meydan resmî sayfası, Haziran 2026 güncellemesi</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">DMCC</td>
                <td className="p-5">
                  Kayıt 9.020 AED (2.456 USD), başvuru 1.035 AED, ana
                  sözleşme 2.020 AED, yıllık lisans 20.285 AED (5.524 USD),
                  establishment card 1.825 AED (497 USD) ve standart flexi-desk
                  paketi 43.780 AED (11.921 USD)
                </td>
                <td className="p-5">DMCC resmî blog sayfası, Şubat 2026 (standart fiyatlandırma)</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">IFZA</td>
                <td className="p-5">
                  Resmî sitede fiyat listesi yayımlanmıyor. Piyasada dolaşan
                  12.900 AED&apos;den başlayan vizesiz paket tutarları
                  yetkili acente teklifleridir, serbest bölgenin resmî tarifesi
                  değildir
                </td>
                <td className="p-5">IFZA internet sitesi, Aralık 2026 kontrolü</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 leading-8 text-gray-700">
          DMCC&apos;nin yayımladığı standart kalemleri toplarsak (kayıt,
          başvuru, ana sözleşme, lisans, establishment card ve flexi-desk)
          vize eklenmeden yaklaşık 78.000 AED (21.250 USD) eder. Bu, tek
          başına bir yıllık flexi-desk paketinin bütçenin yarısından fazlasını
          oluşturduğu anlamına gelir. Paket indirimleri ve dönemsel
          kampanyalar bu tutarı düşürebilir. Meydan modelinde ise flexi-desk
          lisansa dahil olduğu için aynı kalem sıfırdır.
        </p>

        <h3 className="mb-5 mt-12 text-2xl font-bold text-[#071A2F]">
          2.2. Ofis Kalemi: Flexi-Desk mi, Gerçek Ofis mi?
        </h3>
        <p className="mb-6 leading-8 text-gray-700">
          Meydan&apos;ın yayımladığı iş merkezi seçeneklerinde paylaşımlı ofis
          yılda 15.000 AED (4.085 USD), özel ofis yılda 30.000 AED (8.170 USD)
          seviyesindedir. Anakara lisansında ise Ejari&apos;ye kayıtlı
          fiziki ofis zorunludur ve küçük bir ofis için yıllık kira çoğu
          durumda 15.000-40.000 AED (4.100-10.900 USD) bandındadır. Kira
          üzerinden yaklaşık %5 belediye harcı ayrıca eklenir.
        </p>

        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🚨 Karıştırmayın: Lisans Fiyatı ile Toplam Maliyet Aynı Şey Değildir
          </h3>
          <p className="leading-8 text-gray-700">
            &quot;12.500 AED&apos;ye şirket&quot; ifadesi lisans bedelidir.
            Vizesiz paketle şirketi kurabilirsiniz ama ortak vizesi
            alamazsınız. Vize almak için ek tahsis, tıbbi test, Emirates ID ve
            çoğu zaman establishment card gerekir. Bankalar da vizesi ve
            Emirates ID&apos;si olmayan bir ortağın hesap açılışına daha
            temkinli yaklaşır. Pratikte &quot;vizesiz paket&quot;, bütçeyi
            ilk yıl için düşük, sonraki adımlar için belirsiz bırakır.
          </p>
        </div>
      </section>

      {/* 3. VİZE */}
      <section id="vize" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Vize, Emirates ID, Tıbbi Test ve Sigorta
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Vize kalemi, yayımlanan rakamlarda en çok tutarsızlık görülen
          bölümdür. Çünkü bir kısım kaynak yalnızca &quot;vize tahsisi&quot;
          ücretini gösterir, bir kısım ise tıbbi test ve Emirates ID dahil
          toplam tutarı.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Kalem</th>
                <th className="p-5">Tutar (AED / USD)</th>
                <th className="p-5">Not</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Vize tahsisi (Meydan)</td>
                <td className="p-5">1.850 AED (504 USD)</td>
                <td className="p-5">Lisans başına en fazla altı tahsis, Haziran 2026</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Çalışan vizesi (Meydan)</td>
                <td className="p-5">3.500 AED (953 USD)</td>
                <td className="p-5">Meydan resmî sayfası</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Ortak/yatırımcı vizesi (Meydan)</td>
                <td className="p-5">Yaklaşık 4.000 AED (1.089 USD)</td>
                <td className="p-5">Meydan resmî sayfası</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Tıbbi test ve Emirates ID hizmeti (Meydan)</td>
                <td className="p-5">2.250 AED (613 USD)</td>
                <td className="p-5">Ek hizmet paketi</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Bağımlı (aile) vizesi</td>
                <td className="p-5">Yaklaşık 6.000 AED (1.634 USD) kişi başı</td>
                <td className="p-5">Eş ve çocuklar için</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Tüm kalemler dahil toplam (ilk vize)</td>
                <td className="p-5">Yaklaşık 8.170-8.550 AED (2.225-2.328 USD)</td>
                <td className="p-5">Acente teklifleri, resmî tarife değil</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 leading-8 text-gray-700">
          Meydan&apos;ın kendi sayfasında vize bedeli için hem 1.850 AED&apos;lik
          tahsis ücreti hem de &quot;tıbbi test, Emirates ID ve damga
          dahil 3.500-7.000 AED&quot; aralığı geçiyor. Bu iki rakam çelişki
          değil, farklı kapsamların fiyatıdır. Bütçe yaparken &quot;vize
          başına tıbbi test, Emirates ID, damga ve sigorta dahil toplam
          kaç dirhem?&quot; sorusunun yazılı cevabını almak gerekir.
          Sağlık sigortası Dubai&apos;de zorunludur ve kişi başı yaklaşık
          600 AED&apos;den başlar. Yaş, kapsam ve aile üyesi sayısıyla
          artar.
        </p>
        <p className="mt-6 leading-8 text-gray-700">
          Vize 2 yıllıktır. Yani vize maliyeti her yıl değil iki yılda bir
          doğar, ancak yenilemede tıbbi test ve Emirates ID tekrar yapılır.
          Aynı şekilde serbest bölge kotası dolduğunda daha fazla vize için
          daha büyük ofis kiralamanız gerekir. Ortaklık yapısı, vize
          sayısı ve ikamet planınız için ayrıntılı belge listesi{" "}
          <Link
            href="/blog/dubaide-sirket-kurmak-icin-gerekli-belgeler-ve-surec"
            className="text-orange-600 underline"
          >
            Dubai&apos;de Şirket Kurmak İçin Gerekli Belgeler ve Süreç
          </Link>{" "}
          yazımızda yer alıyor.
        </p>
      </section>

      {/* 4. BANKA */}
      <section id="banka" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Banka Hesabının Gerçek Maliyeti
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Banka hesabı açmak tek seferlik bir ücret gibi görünür, ama bütçeyi
          üç yerden etkiler: aracı hizmet bedeli, hesap işletim ücretleri ve
          asgari bakiye.
        </p>
        <ul className="ml-6 list-disc space-y-4 text-lg leading-8 text-gray-700 marker:text-orange-500">
          <li>
            <strong>Aracı hizmeti:</strong> Meydan&apos;ın ek hizmet listesinde
            banka hesabı yardımı 1.500 AED (yaklaşık 408 USD) olarak yer
            alıyor. Hesabın açılacağına dair bir garanti içermez, süreç
            desteğidir.
          </li>
          <li>
            <strong>Asgari bakiye:</strong> Bazı bankalar kurumsal hesap için
            belirli bir minimum bakiye veya ortalama bakiye şartı
            koyar. Tutar bankaya ve şirket profiline göre değişir. Bu para
            harcanmaz ama çalışma sermayesi olarak kullanılamaz, bu yüzden
            fiilen bir maliyettir.
          </li>
          <li>
            <strong>Hesap işletim ücretleri:</strong> Aylık hesap tutma ve
            minimum bakiyenin altına düşme ücretleri bankanın tarifesine
            bağlıdır. Hesap açılmadan önce yazılı tarife istenmelidir.
          </li>
          <li>
            <strong>Zaman maliyeti:</strong> Banka onayının haftalar
            sürmesi, şirket lisanslı olduğu halde ilk satış ve tahsilatın
            gecikmesi demektir.
          </li>
        </ul>

        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Bütçe tablolarında banka kalemi genellikle en alta, küçük bir
            satır olarak yazılır. Uygulamada ise bankanın hangi serbest
            bölgeyi ve hangi faaliyet kodunu rahat kabul ettiği, lisans
            seçimini belirleyen asıl kriterdir. Daha ucuz bir lisans, banka
            hesabı açılamadığında en pahalı seçeneğe dönüşebilir. Bu nedenle
            lisans bölgesini seçmeden önce, faaliyet tanımının ve ortaklık
            yapısının bankanın durum tespiti (KYC) sürecine uygun olup
            olmadığı birlikte değerlendirilmelidir.
          </p>
        </div>
      </section>

      {/* 5. UYUM */}
      <section id="uyum" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Muhasebe, Vergi ve Uyum Giderleri
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          BAE&apos;nin vergisiz bir ülke olduğu fikri 2023&apos;ten beri
          geçerli değil. Kurumlar vergisi (1 Haziran 2023&apos;ten itibaren),
          KDV ve gerçek faydalanıcı (UBO) bildirimleri, her şirket için
          sürekli bir uyum maliyeti yaratır. Oranların kendisi ve QFZP
          mantığı için{" "}
          <Link
            href="/blog/dubai-vergi-sistemi-kurumlar-vergisi-kdv-qfzp"
            className="text-orange-600 underline"
          >
            Dubai Vergi Sistemi: Kurumlar Vergisi, KDV ve QFZP
          </Link>{" "}
          yazımıza bakabilirsiniz. Bu bölüm yalnızca bunların bütçeye
          etkisini ele alıyor.
        </p>

        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Uyum Kalemi</th>
                <th className="p-5">Maliyet Etkisi</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Aylık defter tutma</td>
                <td className="p-5">1.000-1.500 AED (272-408 USD) aylık, yıllık 12.000-18.000 AED (3.270-4.900 USD) (Meydan ek hizmet fiyatı)</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">KDV kaydı</td>
                <td className="p-5">1.500 AED (408 USD) tek seferlik. Zorunluluk eşiği 375.000 AED, ihtiyari kayıt eşiği 187.500 AED yıllık vergiye tabi arz</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Kurumlar vergisi kaydı ve beyanı</td>
                <td className="p-5">Başlangıç paketi 1.200 AED (327 USD). Kayıt zorunludur, geliri sıfır olsa bile</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Denetlenmiş mali tablo</td>
                <td className="p-5">DMCC, JAFZA, DIFC gibi bölgelerde ve QFZP statüsünü kullananlarda gerekir. Denetim ücreti ayrı bir kalemdir ve işlem hacmine göre değişir</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">UBO kaydı</td>
                <td className="p-5">Ortaklık yapısı değiştikçe güncelleme gerekir. Uyumsuzlukta uyarıdan başlayıp tekrarlanan ihlallerde 100.000 AED&apos;ye varan cezalar mümkündür</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="mb-5 mt-12 text-2xl font-bold text-[#071A2F]">
          5.1. Ceza Kalemleri: Uyum Neden Bütçeye Girer?
        </h3>
        <ul className="ml-6 list-disc space-y-4 text-lg leading-8 text-gray-700 marker:text-orange-500">
          <li>
            <strong>Geç kurumlar vergisi kaydı:</strong> 10.000 AED (2.723
            USD). Maliye Bakanlığı, bu cezanın Bakanlar Kurulu Kararı 10/2024
            ile 1 Mart 2024&apos;ten itibaren uygulandığını duyuruyor.
          </li>
          <li>
            <strong>Geç beyan:</strong> Federal Vergi İdaresi (FTA), kurumlar
            vergisi beyannamesinin geç verilmesi için ilk 12 ay boyunca her ay
            veya kısmı için 500 AED (136 USD), sonrasında 1.000 AED idari
            para cezası uygulandığını belirtiyor.
          </li>
          <li>
            <strong>KDV tarafı:</strong> Geç KDV kaydı için 10.000 AED ve geç
            KDV beyanı için ilk seferde 1.000 AED seviyesinde cezalar
            uygulanıyor. Bakanlar Kurulu&apos;nun 129/2025 sayılı kararı idari
            ceza çerçevesini revize ettiği için güncel tutarlar FTA veya
            Maliye Bakanlığı tarifesinden teyit edilmelidir.
          </li>
        </ul>
        <p className="mt-6 leading-8 text-gray-700">
          Kuruluş sonrası muhasebe ve beyan takvimini aksatmayan bir
          yapıda bu cezalar hiç oluşmaz. Ancak ihmal edildiğinde, kuruluş
          maliyetinin yarısını geçebilecek tutarlara ulaşabilir.
        </p>
      </section>

      {/* 6. SENARYOLAR */}
      <section id="senaryolar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Üç Örnek Bütçe Kurgusu
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Aşağıdaki kurgular gerçek bir müşteri vakası değil, yukarıdaki
          yayımlanmış kalemlerden türetilmiş varsayımsal hesaplardır. Amaç
          tek bir doğru rakam vermek değil, kalemlerin nasıl toplandığını
          göstermektir.
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
            <h3 className="mb-3 text-xl font-bold text-[#071A2F]">
              A. Tek kişilik hizmet şirketi, Meydan tipi
            </h3>
            <ul className="space-y-2 text-sm leading-7 text-gray-700">
              <li>Lisans: 12.500 AED</li>
              <li>1 ortak vizesi ve Emirates ID: yaklaşık 6.000-8.000 AED</li>
              <li>Sağlık sigortası: yaklaşık 600+ AED</li>
              <li>Banka yardımı: 1.500 AED</li>
              <li>KDV ve kurumlar vergisi kaydı: 2.700 AED</li>
              <li>Muhasebe (12 ay): 12.000-18.000 AED</li>
            </ul>
            <p className="mt-4 font-bold text-[#071A2F]">
              Yaklaşık 35.000-43.000 AED (9.500-11.700 USD)
            </p>
          </div>
          <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
            <h3 className="mb-3 text-xl font-bold text-[#071A2F]">
              B. İki ortak, paylaşımlı ofis
            </h3>
            <ul className="space-y-2 text-sm leading-7 text-gray-700">
              <li>Lisans: 12.500 AED</li>
              <li>Paylaşımlı ofis: 15.000 AED</li>
              <li>2 vize ve Emirates ID: yaklaşık 12.000-16.000 AED</li>
              <li>Sigorta: yaklaşık 1.200+ AED</li>
              <li>Banka, KDV, kurumlar vergisi: yaklaşık 4.200 AED</li>
              <li>Muhasebe (12 ay): 12.000-18.000 AED</li>
            </ul>
            <p className="mt-4 font-bold text-[#071A2F]">
              Yaklaşık 57.000-67.000 AED (15.500-18.200 USD)
            </p>
          </div>
          <div className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
            <h3 className="mb-3 text-xl font-bold text-[#071A2F]">
              C. Üst segment bölge, 1 vize
            </h3>
            <ul className="space-y-2 text-sm leading-7 text-gray-700">
              <li>DMCC standart kalemler (flexi-desk dahil): yaklaşık 78.000 AED</li>
              <li>Vize, Emirates ID, sigorta: yaklaşık 7.000-9.000 AED</li>
              <li>Banka, KDV, kurumlar vergisi: yaklaşık 4.200 AED</li>
              <li>Muhasebe (12 ay): 12.000-18.000 AED</li>
            </ul>
            <p className="mt-4 font-bold text-[#071A2F]">
              Yaklaşık 100.000-110.000 AED (27.200-30.000 USD)
            </p>
          </div>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Piyasada dolaşan &quot;ilk yıl 18.000-25.000 AED&quot; gibi düşük
          bantlar yalnızca lisans, vize ve minimum ofis paketini kapsar.
          Muhasebe, banka ve vergi uyumunu içeren bütçeye bakıldığında A
          senaryosu bile 35.000 AED&apos;nin altına inmekte zorlanır.
          Bu kurgular, sektör ve işlem hacmine göre doğal olarak değişir.
        </p>
      </section>

      {/* 7. YENİLEME */}
      <section id="yenileme" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Yıllık Yenileme ve Gizli Maliyetler
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          İkinci yıl, birinci yıldan ucuz değildir. Çoğu bölgede lisans, ofis
          ve establishment card her yıl yenilenir, vizeler iki yılda bir.
          Bölgelerin resmî sayfalarında net bir yenileme tarifesi her zaman
          yayımlanmıyor. Danışmanlık kaynaklarında ikinci yıl tutarlarının
          yaklaşık 12.500 AED ile 43.720 AED arasında geniş bir bantta
          değiştiği belirtiliyor. Yenileme teklifini kuruluş anında yazılı
          istemek bu belirsizliği ortadan kaldırır.
        </p>
        <div className="rounded-2xl border border-yellow-200 bg-yellow-50 p-8">
          <h3 className="mb-6 text-2xl font-bold text-yellow-800">
            ⚠️ Bütçede Sık Unutulan Kalemler
          </h3>
          <ul className="ml-6 list-disc space-y-4 text-gray-700 marker:text-yellow-600">
            <li>
              <strong>Ek faaliyet:</strong> Üç faaliyet grubunun ötesindeki her
              ek faaliyet Meydan&apos;da 1.000 AED. Bölgeye göre değişir.
            </li>
            <li>
              <strong>Posta kutusu ve adres hizmetleri:</strong> PO Box yıllık
              1.700 AED, posta yönetimi yıllık 750 AED (Meydan ek hizmet
              fiyatları).
            </li>
            <li>
              <strong>Denetim ücreti:</strong> QFZP statüsünü kullanan şirketler
              denetlenmiş mali tablo hazırlamak zorundadır.
            </li>
            <li>
              <strong>Ortak değişikliği ve unvan değişikliği:</strong> Lisans
              otoritesine idari bedel ve UBO güncellemesi gerektirir.
            </li>
            <li>
              <strong>Kapanış maliyeti:</strong> Şirketi kapatmak da kendi
              başına bir işlem ve ücrettir, ayrıca tasfiye öncesi vergi ve
              vize kapatma işlemleri gerekir.
            </li>
            <li>
              <strong>Kur etkisi:</strong> Dirhem dolara sabit olduğu için
              dolar bazında bütçe sabittir. Türk lirası geliri olan ortak için
              ise maliyet TL/USD kuruna bağlı artar.
            </li>
          </ul>
        </div>
      </section>

      {/* 8. TÜRKİYE */}
      <section id="turkiye" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. Türkiye Tarafındaki Yükümlülükler ve Süreç Yönetimi
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Dubai bütçesi yalnızca BAE&apos;deki giderlerden oluşmaz.
          Türkiye&apos;de yerleşik ortaklar için Yurt Dışı Yatırım
          Bildirimi ilk sermaye ihracından sonraki 3 ay içinde yapılmalı ve
          her yıl güncellenmelidir. Pasif gelir ağırlıklı yapılarda CFC, iki
          ülke arasındaki işlemlerde ise transfer fiyatlandırması dikkate
          alınmalıdır. Bu başlıkların ayrıntısı için{" "}
          <Link
            href="/blog/dubaide-sirket-kurmanin-avantajlari-ve-dezavantajlari"
            className="text-orange-600 underline"
          >
            Dubai&apos;de Şirket Kurmanın Avantajları ve Dezavantajları
          </Link>{" "}
          yazısına bakabilirsiniz.
        </p>
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Kuruluşu ve Muhasebeyi Biz Yönetiyoruz
          </h3>
          <p className="leading-8 text-gray-700">
            Lisans bölgesi seçiminden banka sürecine, kurumlar vergisi ve KDV
            kayıtlarından kuruluş sonrası aylık muhasebe ve yıllık
            beyanlara kadar tüm süreci Koray Akdağ / Sistem Global
            Danışmanlık olarak biz yürütüyoruz. Ayrı bir yerel firma
            bulmanıza gerek yok. Yukarıdaki kalemleri tek teklifte ve tek
            muhatapla görmek için{" "}
            <Link
              href="/yurt-disinda-sirket-kurulusu/dubai"
              className="text-orange-600 underline"
            >
              Dubai şirket kuruluşu hizmet sayfamızı
            </Link>{" "}
            inceleyebilir veya{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              bizimle iletişime geçebilirsiniz.
            </Link>
          </p>
        </div>
      </section>

      {/* SSS */}
      <section id="sss" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          9. Sık Sorulan Sorular
        </h2>
        <div className="space-y-6">
          {faqs.map((f) => (
            <div key={f.q} className="rounded-2xl border p-8">
              <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">{f.q}</h3>
              <p className="leading-8 text-gray-700">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SONUÇ */}
      <section id="sonuc" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          Sonuç ve Sonraki Adım
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Dubai&apos;de şirket kurma maliyetini doğru okumanın yolu, lisans
          fiyatını değil birinci yıl ve sonraki yılların toplam bütçesini
          karşılaştırmaktır. Faaliyetiniz, ekip büyüklüğünüz, banka beklentiniz
          ve Türkiye&apos;deki ortaklık yapınız bu toplamı belirler. Şirketinize
          uygun bölgeyi ve kalem kalem bütçeyi birlikte netleştirelim.{" "}
          <Link
            href="/yurt-disinda-sirket-kurulusu/dubai"
            className="text-orange-600 underline"
          >
            Dubai kuruluş hizmetimizi inceleyin
          </Link>{" "}
          veya{" "}
          <Link href="/#contact" className="text-orange-600 underline">
            iletişim formundan bize ulaşın.
          </Link>
        </p>
      </section>

      {/* KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          10. Resmî Kaynaklar
        </h2>
        <p className="mb-6 leading-8 text-gray-700">
          Bu yazıdaki tutarlar ve tarihler aşağıdaki kaynaklardan derlenmiş,
          6 Aralık 2026 itibarıyla kontrol edilmiştir. Bütçe yapmadan önce
          ilgili otoritenin güncel tarifesini mutlaka teyit edin.
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            <a href="https://www.meydanfz.ae/blog/meydan-free-zone-company-setup-cost-breakdown" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Meydan Free Zone: Şirket kurulum maliyet dökümü (Haziran 2026)
            </a>
          </li>
          <li>
            <a href="https://dmcc.ae/blog/dubai-freezone-company-setup-cost" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              DMCC: Dubai free zone kurulum maliyeti (Şubat 2026)
            </a>
          </li>
          <li>
            <a href="https://ifza.com/en/" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              IFZA resmî sitesi
            </a>
          </li>
          <li>
            <a href="https://mof.gov.ae/en/news/aed10000-penalty-for-late-corporate-tax-registration/" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              BAE Maliye Bakanlığı: Geç kurumlar vergisi kaydı için 10.000 AED ceza
            </a>
          </li>
          <li>
            <a href="https://tax.gov.ae/en/media.centre/news/federal.tax.authority.emphasises.the.need.to.submit.tax.returns.and.settle.corporate.tax.payable.within.specified.deadlines.to.avoid.late.payment.penalties.aspx" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Federal Vergi İdaresi (FTA): Beyan ve ödeme süreleri, geç beyan cezaları
            </a>
          </li>
          <li>
            <a href="https://mof.gov.ae/wp-content/uploads/2025/11/Cabinet-Decision-No.-40-of-2017-and-its-amendments-v14.11.25.pdf" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              BAE Maliye Bakanlığı: KDV idari ceza cetveli (Bakanlar Kurulu Kararı 40/2017 ve değişiklikleri)
            </a>
          </li>
          <li>
            <a href="https://ticaret.gov.tr/destekler/ihracat-destekleri/yurtdisi-birim-marka-ve-tanitim-destegi" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              T.C. Ticaret Bakanlığı: Yurt dışı birim, marka ve tanıtım desteği
            </a>
          </li>
        </ul>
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
            <h3 className="text-lg font-bold text-[#071A2F]">Dubai&apos;de (BAE) Şirket Nasıl Kurulur? Kuruluş Süreci ve Avantajları</h3>
          </Link>
          <Link
            href="/blog/dubai-free-zone-mu-mainland-mi-maliyet-karsilastirma"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">YURT DIŞI ŞİRKET • BAE (DUBAİ) • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Dubai&apos;de Free Zone mu Mainland mı? Karar Kriterleri ve 2026 Gerçek Maliyet Tablosu</h3>
          </Link>
          <Link
            href="/blog/dubai-vergi-sistemi-kurumlar-vergisi-kdv-qfzp"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">YURT DIŞI ŞİRKET • BAE (DUBAİ) • VERGİ</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Dubai Vergi Sistemi: Kurumlar Vergisi, KDV ve QFZP</h3>
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </BlogLayout>
  );
}
