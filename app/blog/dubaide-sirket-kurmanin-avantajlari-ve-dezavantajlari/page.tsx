import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title: "Dubai'de Şirket Kurmanın Avantajları ve Dezavantajları: Türk Vergi Mükellefi İçin Riskler | Koray Akdağ",
  description:
    "Dubai şirketi Türkiye'de yerleşik biri için vergisiz mi? KVK 7 kontrol edilen yabancı kurum, iş merkezi, TR-BAE çifte vergilendirme anlaşması, Golden Visa ve gerçek riskler.",
  keywords: [
    "dubai'de şirket kurmanın avantajları",
    "dubai şirket dezavantajları",
    "dubai şirketi türkiye vergi",
    "kontrol edilen yabancı kurum kazancı",
    "kvk 7. madde dubai",
    "iş merkezi türkiye vergi mukimliği",
    "türkiye bae çifte vergilendirme anlaşması",
    "dubai golden visa şirket",
    "dubai şirketi türk vatandaşı",
  ],
  alternates: {
    canonical: "/blog/dubaide-sirket-kurmanin-avantajlari-ve-dezavantajlari",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="Dubai'de Şirket Kurmanın Avantajları ve Dezavantajları: Türkiye'de Vergi Mükellefi Olanlar İçin Gerçek Riskler"
      description="Dubai şirketi kurmak Türkiye'deki vergi yükünüzü otomatik olarak sıfırlamaz. KVK 7. madde, iş merkezi kriteri, gerçek kişi ortaklar için GVK hükümleri, TR-BAE çifte vergilendirme anlaşması ve Golden Visa gerçeği."
      category="YURT DIŞI ŞİRKET • BAE (DUBAİ) • VERGİ"
      date="Aralık 2026"
      readTime="12 Dakika"
      slug="dubaide-sirket-kurmanin-avantajlari-ve-dezavantajlari"
      ctaHeading="Dubai Yapılanmanızın Türkiye Vergi Uygunluğunu Birlikte Değerlendirelim"
      ctaText="Dubai şirketinin Türkiye'deki vergi sonuçlarını (iş merkezi, KVK 7, kâr payı, ÇVÖA mahsubu) kuruluştan önce birlikte masaya yatıralım. Kuruluşu ve sonrasındaki muhasebe/raporlama sürecini biz yürütüyoruz."
    >
      {/* GİRİŞ + KISA CEVAP */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          📌 Kısa Cevap
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Dubai&apos;de şirket kurmanın avantajları gerçektir: federal düzeyde
          kişisel gelir vergisi yok, kurumlar vergisi 375.000 AED üzeri kâr
          için %9, nitelikli serbest bölge gelirinde %0. Ancak bu avantajlar
          BAE tarafındaki vergi için geçerlidir. Türkiye&apos;de yerleşik bir
          gerçek veya tüzel kişi için asıl soru, şirketin Türkiye&apos;de
          vergilendirilip vergilendirilmeyeceğidir ve cevap yapıya göre
          değişir.
        </p>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>✔ BAE tarafında düşük vergi, hızlı kuruluş, %100 yabancı mülkiyet ve sermaye hareketi serbestliği başlıca avantajlardır.</li>
          <li>✔ Dubai şirketi, Türkiye&apos;de yerleşik ortak için kendiliğinden &quot;vergisiz&quot; anlamına gelmez.</li>
          <li>✔ Şirketin iş merkezi fiilen Türkiye&apos;de ise şirket Türkiye&apos;de tam mükellef sayılabilir (KVK m.3).</li>
          <li>✔ Pasif gelirli Dubai şirketleri için KVK 7. madde (kontrol edilen yabancı kurum kazancı) devreye girebilir.</li>
          <li>✔ Kâr payı çekildiğinde Türkiye&apos;de beyan ve mahsup konusu doğar; TR-BAE çifte vergilendirme anlaşması bunu hafifletebilir, ortadan kaldırmaz.</li>
          <li>✔ Şirket kurmak tek başına Golden Visa vermez; ayrı şartlar aranır.</li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["#avantajlar", "1. Dubai'de Şirket Kurmanın Avantajları"],
            ["#dezavantajlar", "2. Dezavantajlar ve Maliyetler"],
            ["#is-merkezi", "3. Önce Soru: Şirketin İş Merkezi Nerede?"],
            ["#kvk-7", "4. KVK 7. Madde: Kontrol Edilen Yabancı Kurum"],
            ["#gercek-kisi", "5. Gerçek Kişi Ortak: Kâr Payı ve ÇVÖA"],
            ["#golden-visa", "6. Golden Visa ve İkamet Gerçeği"],
            ["#kimlere-uygun", "7. Kimlere Uygun, Kimlere Değil?"],
            ["#turkiye", "8. Kuruluş ve Muhasebe Sürecini Biz Yönetiyoruz"],
            ["#kaynaklar", "9. Resmî Kaynaklar"],
            ["#sss", "10. Sık Sorulan Sorular"],
          ].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>

      {/* 1. AVANTAJLAR */}
      <section id="avantajlar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Dubai&apos;de Şirket Kurmanın Avantajları
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Kuruluş adımlarını, free zone ve mainland ayrımını ve belge
          sürecini ayrı rehberlerde işledik:{" "}
          <Link href="/blog/dubaide-sirket-nasil-kurulur" className="text-orange-600 underline">
            Dubai&apos;de şirket nasıl kurulur
          </Link>{" "}
          ve{" "}
          <Link href="/blog/dubai-free-zone-mu-mainland-mi-maliyet-karsilastirma" className="text-orange-600 underline">
            free zone mu mainland mı karşılaştırması
          </Link>
          . Burada yalnızca &quot;avantaj mı, risk mi&quot; sorusuna odaklanıyoruz.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Avantaj</th>
                <th className="p-5">Ne Sağlar?</th>
                <th className="p-5">Türk Mükellef İçin Not</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Düşük kurumlar vergisi</td>
                <td className="p-5">375.000 AED üzeri kâra %9; nitelikli serbest bölge gelirine %0 (QFZP)</td>
                <td className="p-5">BAE vergisi düşüktür, ancak Türkiye&apos;deki vergilendirme ayrıca değerlendirilir</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Kişisel gelir vergisi yok</td>
                <td className="p-5">BAE&apos;de maaş ve kâr payı üzerinden gelir vergisi alınmaz</td>
                <td className="p-5">Türkiye&apos;de yerleşik kalıyorsanız dünya geliriniz Türkiye&apos;de vergilenir</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">%100 yabancı mülkiyet</td>
                <td className="p-5">Free zone&apos;da ve çoğu mainland faaliyetinde yerli ortak şartı yok</td>
                <td className="p-5">Sektöre göre istisnalar için faaliyet kodu teyit edilmeli</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Uluslararası ticaret altyapısı</td>
                <td className="p-5">Liman, havalimanı, dolar bazlı tahsilat, geniş banka ağı</td>
                <td className="p-5">İhracat ve yeniden ihracat modellerinde gerçek ticari gerekçe oluşturur</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Hızlı kuruluş</td>
                <td className="p-5">Free zone&apos;da lisans genellikle günler içinde</td>
                <td className="p-5">Hız, vergi uyumunu atlamak için gerekçe değildir</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Vergi oranları, QFZP şartları ve KDV konusunun ayrıntısı paralel
          hazırladığımız{" "}
          <Link href="/blog/dubai-vergi-sistemi-kurumlar-vergisi-kdv-qfzp" className="text-orange-600 underline">
            Dubai vergi sistemi rehberinde
          </Link>
          . Küçük işletme muafiyeti (Small Business Relief), BAE Maliye
          Bakanlığı&apos;nın 7 Ağustos 2026 tarihli duyurusuyla 31 Aralık 2029&apos;da
          sona eren vergi dönemlerine kadar uzatılmıştır; yıllık gelir eşiği 3
          milyon AED olmaya devam etmektedir.
        </p>
      </section>

      {/* 2. DEZAVANTAJLAR */}
      <section id="dezavantajlar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. Dezavantajlar ve Maliyetler
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Dubai yapılanmalarının hayal kırıklığına dönüştüğü noktalar çoğunlukla
          &quot;oran&quot; değil &quot;uyum&quot; kaynaklıdır:
        </p>
        <div className="rounded-2xl border border-yellow-200 bg-yellow-50 p-8">
          <ul className="ml-6 list-disc space-y-4 text-gray-700 marker:text-yellow-600">
            <li>
              <strong>Sürekli maliyet:</strong> Lisans yenileme, ofis veya
              flexi-desk, vize kotası ve muhasebe giderleri her yıl tekrarlar.
              Güncel kalemler için{" "}
              <Link href="/blog/dubaide-sirket-kurma-maliyeti-2026" className="text-orange-600 underline">
                Dubai şirket kurma maliyeti
              </Link>{" "}
              yazımıza bakabilirsiniz.
            </li>
            <li>
              <strong>Banka hesabı:</strong> Durum tespiti (AML/KYC) sıkıdır;
              faaliyeti belirsiz veya Türkiye bağlantısı yüksek yapılarda
              onay süreci uzayabilir.
            </li>
            <li>
              <strong>Substance (fiili varlık) şartları:</strong> %0 nitelikli
              gelir rejimi, yeterli çalışan, ofis ve karar alma süreci gibi
              şartlara bağlıdır. &quot;Sadece kâğıt üzerinde şirket&quot; modeli
              hem BAE hem Türkiye tarafında risk taşır.
            </li>
            <li>
              <strong>Raporlama:</strong> Kurumlar vergisi kaydı, yıllık
              beyan, KDV (eşiği aşıyorsa) ve finansal tablolar zorunlu
              olabilir. Free zone şirketi olmak vergi kaydından muaf olmak
              demek değildir.
            </li>
            <li>
              <strong>Türkiye&apos;deki bildirimler:</strong> Yurt dışına sermaye
              çıkışı ve yatırım için Ticaret Bakanlığı&apos;na yapılan bildirim
              yükümlülüğü ve yıllık güncelleme, ihmal edildiğinde idari
              yaptırım doğurur.
            </li>
          </ul>
        </div>
      </section>

      {/* 3. İŞ MERKEZİ */}
      <section id="is-merkezi" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Önce Soru: Şirketin İş Merkezi Nerede?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Kurumlar Vergisi Kanunu&apos;nun 3. maddesine göre kanuni merkezi
          veya iş merkezi Türkiye&apos;de bulunan kurumlar, Türkiye içinde ve
          dışında elde ettikleri kazancın tamamı üzerinden vergilendirilir
          (tam mükellefiyet). Kanuni merkez şirketin ana sözleşmesinde yazan
          merkezdir. İş merkezi ise işlerin fiilen yönetildiği ve idare
          edildiği yerdir. Uluslararası vergide &quot;gerçek yönetim yeri&quot;
          denilen kavram, Türk mevzuatında bu iş merkezi ölçütüyle karşılık bulur.
        </p>
        <div className="mt-10 rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            ⚠️ Karıştırmayın: Kanuni Merkez Dubai&apos;de Olmak ≠ Türkiye Vergisinden Çıkmak
          </h3>
          <p className="leading-8 text-gray-700">
            Şirketin ticaret lisansı Dubai&apos;de olabilir, ancak yönetim
            kararlarını Türkiye&apos;den alan, sözleşmeleri Türkiye&apos;den
            yürüten, çalışanları ve müşteri ilişkisi Türkiye&apos;de olan bir
            yapıda iş merkezi Türkiye&apos;de sayılma riski doğar. Böyle bir
            tespitte şirket Türkiye&apos;de tam mükellef olabilir ve dünya
            kazancı vergilendirilebilir. Bu bir hukuki hüküm değil, mevzuatın
            kriteridir. Somut sonuç, olayın bütün şartlarına bağlıdır.
          </p>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          İş merkezi analizinde tipik olarak şu göstergelere bakılır: yönetim
          kurulu kararlarının nerede alındığı, yönetici ve kilit
          personelin nerede çalıştığı, sözleşmelerin kim tarafından ve nerede
          imzalandığı, banka hesaplarının kim tarafından yönetildiği ve
          şirketin fiili faaliyetinin nerede yürütüldüğü. Bu nedenle Dubai
          yapılanması kurulduktan sonra da gerçek bir BAE operasyonu
          (yönetici, ofis, süreç) ile desteklenmelidir.
        </p>
      </section>

      {/* 4. KVK 7 */}
      <section id="kvk-7" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. KVK 7. Madde: Kontrol Edilen Yabancı Kurum Kazancı
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          İş merkezi Dubai&apos;de kabul edilse bile, Türkiye&apos;nin &quot;yurt
          dışı şirketi vergi şemsiyesi olarak kullanma&quot; riskine karşı
          ikinci bir aracı vardır: 5520 sayılı Kanun&apos;un 7. maddesi.
          Madde metnine göre tam mükellef gerçek kişi ve kurumların doğrudan
          veya dolaylı olarak, ayrı ayrı ya da birlikte sermayenin, kâr
          payının veya oy hakkının en az %50&apos;sine sahip olarak kontrol
          ettikleri yurt dışı iştiraklerin kazancı, dağıtılsın veya
          dağıtılmasın, aşağıdaki şartların birlikte gerçekleşmesi halinde
          Türkiye&apos;de vergilendirilir:
        </p>
        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">1</div>
            <h3 className="mb-2 text-lg font-bold">Pasif gelir ağırlığı</h3>
            <p className="text-sm text-gray-700">
              İştirakin toplam gayrisafi hasılatının %25 veya fazlası faiz,
              kâr payı, kira, lisans ücreti, menkul kıymet satış geliri gibi
              pasif gelirlerden oluşur.
            </p>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">2</div>
            <h3 className="mb-2 text-lg font-bold">Düşük vergi yükü</h3>
            <p className="text-sm text-gray-700">
              Ticari bilanço kârı üzerinden %10&apos;dan az oranda gelir ve
              kurumlar vergisi benzeri toplam vergi yükü taşır.
            </p>
          </div>
          <div className="rounded-xl border p-6 text-center shadow-sm">
            <div className="mb-3 text-3xl font-black text-orange-500">3</div>
            <h3 className="mb-2 text-lg font-bold">Hasılat eşiği</h3>
            <p className="text-sm text-gray-700">
              İlgili yıldaki toplam gayrisafi hasılat, kanunda belirtilen
              tutarın (100.000 TL karşılığı yabancı para) üzerindedir.
            </p>
          </div>
        </div>
        <p className="mt-10 leading-8 text-gray-700">
          Bu noktada Dubai için kritik tespit şudur: BAE&apos;nin %9 nominal
          oranı ve QFZP için %0 oranı, Türk mevzuatındaki %10 eşiğinin
          altındadır. Yani vergi yükü şartı çoğu Dubai yapısında sağlanmış
          olabilir. Belirleyici olan ise birinci şarttır: şirketin geliri
          ağırlıklı olarak pasif nitelikliyse (holding, fikri hak lisanslama,
          faiz, yatırım geliri) risk yüksektir; faaliyetle orantılı sermaye,
          organizasyon ve personelle yürütülen gerçek ticari veya hizmet
          faaliyeti varsa bu şart gerçekleşmeyebilir. Şartlar gerçekleştiğinde
          kazanç, ilgili hesap döneminde tam mükellef kurumların kurumlar
          vergisi matrahına hisseleri oranında dahil edilir ve sonradan
          dağıtılırsa Türkiye&apos;de vergilenmiş kısım yeniden vergilendirilmez.
        </p>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Dubai yapılanmalarında uygulamada en sık gözden kaçan nokta,
            gelir kompozisyonunun KVK 7 ve QFZP testlerini aynı anda
            etkilemesidir. Pasif gelir payı yükseldiğinde hem BAE tarafında
            %0 nitelikli gelir rejimi zorlaşabilir hem Türkiye tarafında
            kontrol edilen yabancı kurum riski artar. Bu yüzden gelir türlerinin
            (ticari, hizmet, lisans, faiz) kuruluştan önce modellenmesi,
            sonradan düzeltmeye çalışmaktan çok daha düşük maliyetlidir.
          </p>
        </div>
      </section>

      {/* 5. GERÇEK KİŞİ */}
      <section id="gercek-kisi" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Gerçek Kişi Ortak: Kâr Payı, GVK ve TR-BAE ÇVÖA
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Gelir Vergisi Kanunu&apos;na göre Türkiye&apos;de yerleşmiş
          gerçek kişiler (ikametgâhı Türkiye&apos;de olanlar veya bir takvim
          yılı içinde Türkiye&apos;de olağan 6 aydan fazla oturanlar) Türkiye
          içinde ve dışında elde ettikleri kazanç ve iratların tamamı
          üzerinden vergilendirilir. Dubai şirketinden alınan kâr payı veya
          maaş bu kapsamda beyana konu olabilir.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Durum</th>
                <th className="p-5">BAE Tarafı</th>
                <th className="p-5">Türkiye Tarafı (Genel Çerçeve)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Türkiye&apos;de yerleşik gerçek kişi, Dubai şirketinden kâr payı çeker</td>
                <td className="p-5">Federal gelir vergisi yok</td>
                <td className="p-5">Yurt dışı kâr payı beyana konu olur; yurt dışında ödenen verginin mahsubu mümkün olabilir</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Türkiye&apos;de yerleşik tüzel kişi, Dubai iştiraki</td>
                <td className="p-5">%9 / %0 (QFZP)</td>
                <td className="p-5">Kâr payı istisnası ve KVK 7 şartları ayrı ayrı incelenir</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Türkiye&apos;de yerleşik olmayan (yurt dışı mukim) gerçek kişi</td>
                <td className="p-5">Kurumlar vergisi çerçevesi</td>
                <td className="p-5">Yerleşiklik kaybı gerçek bir ikamet değişimi ve belgelenebilir bağlar gerektirir</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Türkiye ile BAE arasındaki çifte vergilendirmeyi önleme anlaşması,
          1993&apos;te imzalanmış ve GİB kaynaklarına göre 1 Ocak 1995&apos;ten
          itibaren uygulanan bir anlaşmadır. Anlaşma, iki ülkede mukim
          olma durumunda mukimliğin nasıl belirleneceğini düzenler ve
          kâr payı, faiz, gayrimaddi hak bedelleri gibi gelirlerde
          kaynak ülke vergilendirme hakkını sınırlar veya mahsup yöntemiyle
          çifte vergiyi hafifletir. Önemli bir ayrım: Anlaşmalar,
          Türkiye&apos;nin KVK 7 kapsamında kendi mukimlerini vergilendirme
          hakkını sınırlamaz. Yani ÇVÖA, KVK 7&apos;den doğan Türkiye
          vergisinin &quot;kalkanı&quot; değildir; yalnızca aynı gelirin iki
          ülkede vergilenmesi durumunda mahsup mekanizması sağlar.
          Güncel anlaşma metni ve oranlar için GİB&apos;in anlaşmalar sayfası
          esas alınmalıdır.
        </p>
        <div className="mt-10 rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            ⚠️ Dikkat: &quot;Vergi Mukimliği&quot; İle &quot;Şirket İş Merkezi&quot; Farklı Konulardır
          </h3>
          <p className="leading-8 text-gray-700">
            Kişinin vergi mukimliği (GVK&apos;ya göre ikametgâh ve 6 ay
            ölçütü) ile şirketin iş merkezi (KVK&apos;ya göre fiili yönetim
            yeri) iki ayrı testtir. Biri Dubai lehine sonuçlansa bile diğeri
            Türkiye lehine sonuçlanabilir. İkisini birlikte değerlendirmeyen
            yapılar en çok sorun yaşayan yapılardır.
          </p>
        </div>
      </section>

      {/* 6. GOLDEN VISA */}
      <section id="golden-visa" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Golden Visa ve İkamet Gerçeği
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Şirket kurmak, otomatik olarak uzun süreli oturum anlamına
          gelmez. BAE resmî portalına (u.ae) göre yatırımcı kategorisinde
          kamu yatırımı veya gayrimenkul için asgari 2 milyon AED
          yatırım (ya da yılda en az 250.000 AED vergi ödeyen bir işletmeye
          katkı) aranır; süre kategoriye göre 5 veya 10 yıl olabilir.
          Girişimci kategorisi ise 5 yıllık olup yenilikçi proje ispatı,
          projenin değerini gösteren belgeler ve ilgili emirlikteki
          kuluçka merkezi veya yetkili kurumdan mektup gerektirir.
        </p>
        <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
          <h3 className="mb-6 text-2xl font-bold text-green-700">
            ✅ Golden Visa Türkiye Vergisini Değiştirir mi?
          </h3>
          <p className="leading-8 text-gray-700">
            Hayır, tek başına değiştirmez. Vize, BAE&apos;de oturma hakkı
            sağlar. Türkiye açısından vergi mukimliği ise fiili ikamet
            (yerleşme), ailenin ve ekonomik çıkarların merkezi gibi olgusal
            kriterlerle belirlenir. Vize alıp Türkiye&apos;de yaşamaya devam
            eden biri Türkiye&apos;de tam mükellef olmaya devam edebilir.
          </p>
        </div>
      </section>

      {/* 7. KİMLERE UYGUN */}
      <section id="kimlere-uygun" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Kimlere Uygun, Kimlere Değil?
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-green-200 bg-green-50 p-8">
            <h3 className="mb-4 text-xl font-bold text-green-700">Genellikle Uygun</h3>
            <ul className="ml-6 list-disc space-y-3 text-gray-700">
              <li>Türkiye dışındaki müşterilere hizmet veren veya uluslararası ticaret yapan, operasyonu gerçekten BAE&apos;de yürütülen işletmeler</li>
              <li>Ortadoğu, Afrika ve Asya pazarına dağıtım merkezi kuracak ihracatçılar</li>
              <li>Fiili olarak BAE&apos;ye taşınacak ve yerleşikliğini bırakacak girişimciler</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-red-200 bg-red-50 p-8">
            <h3 className="mb-4 text-xl font-bold text-red-700">Dikkatli Değerlendirilmeli</h3>
            <ul className="ml-6 list-disc space-y-3 text-gray-700">
              <li>Yalnızca vergi tasarrufu amacıyla, Türkiye&apos;den yönetilen ve Türk müşterilere hizmet veren yapılar</li>
              <li>Geliri ağırlıklı lisans, faiz, kâr payı gibi pasif kalemlerden oluşan şirketler</li>
              <li>Banka hesabı ve fiili ofisi olmayan, yalnızca lisans kaydından ibaret yapılar</li>
            </ul>
          </div>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Türkiye&apos;den Dubai&apos;ye yapılan hizmet ve mal akışlarında ilişkili
          kişiler arası fiyatlamanın emsallere uygunluk ilkesiyle uyumlu olması
          (transfer fiyatlandırması, KVK m.13) da ayrıca önemlidir. Dubai
          şirketini Türk şirketinin faturalama aracı gibi kullanmak
          gerçek ticari gerekçe yoksa vergi incelemesi riski doğurur.
        </p>
      </section>

      {/* 8. TÜRKİYE TARAFI */}
      <section id="turkiye" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. Türkiye Tarafındaki Yükümlülükler ve Süreci Kim Yönetir?
        </h2>
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Kuruluş ve Muhasebe Sürecinizi Biz Yönetiyoruz
          </h3>
          <p className="leading-8 text-gray-700">
            Dubai şirketinin kuruluşunu, ticaret lisansı ve banka hesabı
            sürecini, kuruluş sonrası muhasebe, KDV ve kurumlar vergisi
            raporlamasını Koray Akdağ / Sistem Global Danışmanlık olarak biz
            yürütüyoruz. Ayrı bir yerel firma aramanıza gerek yoktur. Yurt
            dışı yatırım bildirimi gibi Türkiye tarafındaki yükümlülüklerle
            Dubai tarafındaki uyum aynı çatı altında planlanır.{" "}
            <Link href="/yurt-disinda-sirket-kurulusu/dubai" className="text-orange-600 underline">
              Dubai şirket kuruluşu hizmet sayfamızı inceleyebilir
            </Link>{" "}
            veya{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              bizimle iletişime geçebilirsiniz.
            </Link>
          </p>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Belge listesi için{" "}
          <Link href="/blog/dubaide-sirket-kurmak-icin-gerekli-belgeler-ve-surec" className="text-orange-600 underline">
            Dubai şirket kurmak için gerekli belgeler
          </Link>{" "}
          yazımıza, genel yurt dışı yapılanma çerçevesi için{" "}
          <Link href="/blog/yurt-disinda-sirket-nasil-kurulur-avantajlari" className="text-orange-600 underline">
            yurt dışında şirket kurma rehberimize
          </Link>{" "}
          bakabilirsiniz. Ticaret Bakanlığı destekleri ve bildirim ayrıntıları
          orada işlenmiştir; bu yazıda tekrar etmiyoruz.
        </p>
      </section>

      {/* 9. RESMİ KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          9. Resmî Kaynaklar
        </h2>
        <ul className="ml-6 list-disc space-y-3 text-gray-700">
          <li>
            <a href="https://www.mevzuat.gov.tr/mevzuatmetin/1.5.5520.pdf" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              5520 sayılı Kurumlar Vergisi Kanunu (madde 3, 7, 13), mevzuat.gov.tr
            </a>
          </li>
          <li>
            <a href="https://www.mevzuat.gov.tr/mevzuatmetin/1.3.193.pdf" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              193 sayılı Gelir Vergisi Kanunu (madde 3, 4), mevzuat.gov.tr
            </a>
          </li>
          <li>
            <a href="https://www.gib.gov.tr" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Gelir İdaresi Başkanlığı: Çifte Vergilendirmeyi Önleme Anlaşmaları
            </a>
          </li>
          <li>
            <a href="https://mof.gov.ae/en/news/ministry-of-finance-announces-extension-of-small-business-relief-for-corporate-tax-purposes-until-31-december-2029/" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              BAE Maliye Bakanlığı: Small Business Relief uzatma duyurusu (7 Ağustos 2026)
            </a>
          </li>
          <li>
            <a href="https://mof.gov.ae/corporate-tax/" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              BAE Maliye Bakanlığı: Kurumlar Vergisi
            </a>
          </li>
          <li>
            <a href="https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/golden-visa" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              BAE resmî portalı (u.ae): Golden Visa
            </a>
          </li>
          <li>
            <a href="https://ticaret.gov.tr" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              T.C. Ticaret Bakanlığı
            </a>
          </li>
        </ul>
        <p className="mt-6 text-sm leading-7 text-gray-500">
          Bu yazı bilgilendirme amaçlıdır; kişiye özel vergi veya hukuki
          görüş niteliği taşımaz. Mevzuat zaman içinde değişebilir.
        </p>
      </section>

      {/* 10. SSS */}
      <section id="sss" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          10. Sık Sorulan Sorular
        </h2>
        <div className="space-y-6">
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Dubai&apos;de şirket kurarsam Türkiye&apos;de vergi öder miyim?
            </h3>
            <p className="leading-8 text-gray-700">
              Duruma göre değişir. Türkiye&apos;de yerleşik bir gerçek kişiyseniz
              Dubai şirketinden elde ettiğiniz kâr payı veya maaş Türkiye&apos;de
              beyana konu olabilir. Şirketin iş merkezi fiilen Türkiye&apos;deyse
              şirket Türkiye&apos;de tam mükellef sayılabilir. Pasif gelirli
              yapılarda KVK 7 de devreye girebilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              KVK 7. madde (kontrol edilen yabancı kurum) her Dubai şirketine uygulanır mı?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Kanun, kontrol şartı (en az %50), pasif gelir (%25 veya
              fazlası), düşük vergi yükü (%10&apos;dan az) ve hasılat eşiği
              şartlarının birlikte gerçekleşmesini arar. Faaliyetle orantılı
              sermaye, organizasyon ve personel ile yürütülen gerçek ticari
              faaliyette pasif gelir şartı gerçekleşmeyebilir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Türkiye-BAE çifte vergilendirme anlaşması Dubai şirketi sahibini korur mu?
            </h3>
            <p className="leading-8 text-gray-700">
              Anlaşma aynı gelirin iki ülkede vergilendirilmesini hafifletir ve
              mukimlik çatışmalarını çözer, ancak Türkiye&apos;nin KVK 7
              kapsamında kendi mukimlerini vergilendirme hakkını sınırlamaz.
              Bu nedenle anlaşma tek başına bir koruma değil, mahsup aracıdır.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Dubai&apos;de şirket kurmak Golden Visa verir mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Golden Visa için ayrı kategoriler vardır: yatırımcı
              (asgari 2 milyon AED kamu yatırımı veya gayrimenkul) ve
              girişimci (kuluçka merkezi mektubu ve proje ispatı). Şirket
              kurucularına çoğunlukla standart yatırımcı/ortak vizesi tanınır.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Dubai şirketinin Türkiye&apos;den yönetilmesi sorun olur mu?
            </h3>
            <p className="leading-8 text-gray-700">
              Evet, risk doğurur. Karar alma, sözleşme yönetimi ve çalışanlar
              Türkiye&apos;deyse şirketin iş merkezinin Türkiye&apos;de olduğu
              ileri sürülebilir. Bu durumda şirket Türkiye&apos;de tam mükellef
              sayılabilir. Yapının gerçek bir BAE operasyonuyla desteklenmesi
              gerekir.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Small Business Relief 2026&apos;da bitiyor mu?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. BAE Maliye Bakanlığı 7 Ağustos 2026&apos;da muafiyetin 31
              Aralık 2029&apos;da sona eren vergi dönemlerine kadar uzatıldığını
              duyurdu; yıllık gelir eşiği 3 milyon AED&apos;dir. QFZP olarak
              seçim yapan şirketler bu muafiyeti birlikte kullanamaz.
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
          Dubai, doğru kurgulandığında Türk girişimciler için ciddi bir
          büyüme ve uluslararası ticaret platformudur. Fakat avantajların
          bedeli uyumdur: iş merkezinin nerede olduğu, gelirin niteliği,
          ortağın vergi mukimliği ve Türkiye&apos;ye yapılacak kâr payı akışı
          kuruluştan önce birlikte planlanmalıdır. Planlama, vergiyi sıfırlamak
          için değil, her iki ülkede de savunulabilir ve sürdürülebilir bir
          yapı kurmak içindir.{" "}
          <Link href="/destek-uygunluk-analizi" className="text-orange-600 underline">
            Şirketinizin destek ve yapılanma uygunluğunu
          </Link>{" "}
          birlikte değerlendirelim. Dubai yapılanmanızın Türkiye&apos;deki
          sonuçlarını kuruluştan önce birlikte analiz etmek için{" "}
          <Link href="/#contact" className="text-orange-600 underline">
            bizimle iletişime geçebilirsiniz.
          </Link>
        </p>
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
            <div className="mb-2 text-sm font-semibold text-orange-600">YURT DIŞI ŞİRKET • BAE</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Dubai&apos;de (BAE) Şirket Nasıl Kurulur?</h3>
          </Link>
          <Link
            href="/blog/dubai-free-zone-mu-mainland-mi-maliyet-karsilastirma"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">YURT DIŞI ŞİRKET • BAE</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Dubai&apos;de Free Zone mu Mainland mı?</h3>
          </Link>
          <Link
            href="/blog/dubai-vergi-sistemi-kurumlar-vergisi-kdv-qfzp"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">YURT DIŞI ŞİRKET • VERGİ</div>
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
            mainEntity: [
              {
                "@type": "Question",
                name: "Dubai'de şirket kurarsam Türkiye'de vergi öder miyim?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Duruma göre değişir. Türkiye'de yerleşik bir gerçek kişiyseniz Dubai şirketinden elde ettiğiniz kâr payı veya maaş Türkiye'de beyana konu olabilir. Şirketin iş merkezi fiilen Türkiye'deyse şirket Türkiye'de tam mükellef sayılabilir. Pasif gelirli yapılarda KVK 7 de devreye girebilir.",
                },
              },
              {
                "@type": "Question",
                name: "KVK 7. madde (kontrol edilen yabancı kurum) her Dubai şirketine uygulanır mı?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. Kanun, kontrol şartı (en az %50), pasif gelir (%25 veya fazlası), düşük vergi yükü (%10'dan az) ve hasılat eşiği şartlarının birlikte gerçekleşmesini arar. Faaliyetle orantılı sermaye, organizasyon ve personel ile yürütülen gerçek ticari faaliyette pasif gelir şartı gerçekleşmeyebilir.",
                },
              },
              {
                "@type": "Question",
                name: "Türkiye-BAE çifte vergilendirme anlaşması Dubai şirketi sahibini korur mu?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Anlaşma aynı gelirin iki ülkede vergilendirilmesini hafifletir ve mukimlik çatışmalarını çözer, ancak Türkiye'nin KVK 7 kapsamında kendi mukimlerini vergilendirme hakkını sınırlamaz. Bu nedenle anlaşma tek başına bir koruma değil, mahsup aracıdır.",
                },
              },
              {
                "@type": "Question",
                name: "Dubai'de şirket kurmak Golden Visa verir mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. Golden Visa için ayrı kategoriler vardır: yatırımcı (asgari 2 milyon AED kamu yatırımı veya gayrimenkul) ve girişimci (kuluçka merkezi mektubu ve proje ispatı). Şirket kurucularına çoğunlukla standart yatırımcı/ortak vizesi tanınır.",
                },
              },
              {
                "@type": "Question",
                name: "Dubai şirketinin Türkiye'den yönetilmesi sorun olur mu?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Evet, risk doğurur. Karar alma, sözleşme yönetimi ve çalışanlar Türkiye'deyse şirketin iş merkezinin Türkiye'de olduğu ileri sürülebilir. Bu durumda şirket Türkiye'de tam mükellef sayılabilir. Yapının gerçek bir BAE operasyonuyla desteklenmesi gerekir.",
                },
              },
              {
                "@type": "Question",
                name: "Small Business Relief 2026'da bitiyor mu?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. BAE Maliye Bakanlığı 7 Ağustos 2026'da muafiyetin 31 Aralık 2029'da sona eren vergi dönemlerine kadar uzatıldığını duyurdu; yıllık gelir eşiği 3 milyon AED'dir. QFZP olarak seçim yapan şirketler bu muafiyeti birlikte kullanamaz.",
                },
              },
            ],
          }),
        }}
      />
    </BlogLayout>
  );
}
