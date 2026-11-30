import { Metadata } from "next";
import Link from "next/link";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title: "2027 Yeniden Değerleme Oranı %27,83 Oldu: Şirketlere Etkisi | Koray Akdağ",
  description:
    "TÜİK'in Ekim 2026 Yİ-ÜFE verisiyle hesaplanan 2027 yılı yeniden değerleme oranı %27,83 olarak belirlendi. Bu oranın Vergi Usul Kanunu'ndaki ceza ve hadlere, harçlara, damga vergisine ve motorlu taşıtlar vergisine nasıl yansıyacağı, Cumhurbaşkanı'nın indirim yetkisi ve şirketlerin yıl sonu öncesi yapması gerekenlerle güncel rehber.",
  keywords: [
    "2027 yeniden değerleme oranı",
    "yeniden değerleme oranı yüzde 27,83",
    "2027 vergi cezaları ne kadar artacak",
    "2027 fatura düzenleme sınırı",
    "VUK 2027 hadler ve tutarlar",
    "2027 harç tutarları",
    "yeniden değerleme oranı nedir",
    "2027 özel usulsüzlük cezası",
  ],
  alternates: {
    canonical: "/blog/2027-yeniden-degerleme-orani-sirketlere-etkisi",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="2027 Yeniden Değerleme Oranı %27,83 Oldu: Şirketinizin Vergi, Harç ve Ceza Tutarlarını Nasıl Etkileyecek?"
      description="TÜİK'in 3 Kasım 2026'da açıkladığı Ekim ayı Yİ-ÜFE verileriyle, Vergi Usul Kanunu'nun mükerrer 298. maddesi uyarınca 2027 yılı yeniden değerleme oranı %27,83 olarak hesaplandı. Bu oranın fatura düzenleme sınırından özel usulsüzlük cezalarına, harçlardan motorlu taşıtlar vergisine kadar hangi kalemleri etkileyeceğini, Cumhurbaşkanı'nın indirim yetkisini ve şirketlerin yıl sonu öncesi yapması gerekenleri resmî kaynaklara dayanarak anlatıyoruz."
      category="VERGİ DANIŞMANLIĞI • YENİDEN DEĞERLEME ORANI • 2027"
      date="Kasım 2026"
      readTime="11 Dakika"
      slug="2027-yeniden-degerleme-orani-sirketlere-etkisi"
      coverImage="https://images.unsplash.com/photo-1630861630101-c481c095cdfb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      ctaHeading="2027 Bütçenizi Doğru Rakamlarla Planlayalım"
      ctaText="Yeniden değerleme oranının şirketinizin vergi, harç ve ceza riskine somut etkisini, resmî tebliğ yayımlandığı an güncelleyerek birlikte değerlendirelim ve 2027 mali planlamanızı buna göre kuralım."
    >
      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border-l-4 border-emerald-500 bg-emerald-50 p-8">
        <h2 className="mb-4 text-2xl font-bold text-[#071A2F]">
          🟢 Kısaca: 2027 Yeniden Değerleme Oranında Ne Oldu?
        </h2>
        <ul className="space-y-3 text-lg text-gray-700">
          <li>✔ TÜİK&apos;in <strong>3 Kasım 2026&apos;da</strong> açıkladığı Ekim ayı Yİ-ÜFE verileriyle, 2027 yılı yeniden değerleme oranı <strong>%27,83</strong> olarak hesaplandı.</li>
          <li>✔ Oran, Vergi Usul Kanunu&apos;nun <strong>mükerrer 298. maddesinde</strong> tanımlı sabit bir formülün sonucu; bakanlığın keyfi bir takdiri değil.</li>
          <li>✔ 2026 için uygulanan oran <strong>%25,49</strong> idi; 2027&apos;deki artış bir önceki yıla göre yaklaşık 2,3 puan daha yüksek.</li>
          <li>✔ Bu oran; fatura düzenleme sınırı, özel usulsüzlük cezaları, harçlar, damga vergisi maktu hadleri ve motorlu taşıtlar vergisi gibi kalemleri 1 Ocak 2027&apos;den itibaren artıracak.</li>
          <li>✔ Cumhurbaşkanı, bazı kanunlarda (Harçlar Kanunu, Damga Vergisi Kanunu, MTV Kanunu gibi) bu oranı %50&apos;ye kadar artırma veya azaltma yetkisine sahip; geçen yıl bu yetki kullanılarak harç/MTV artışı %25,49 değil %18,95 olarak uygulanmıştı.</li>
          <li>✔ Bu yazının yazıldığı <strong>30 Kasım 2026</strong> tarihi itibarıyla, 2027&apos;nin kesin VUK had ve ceza tutarlarını belirleyen tebliğ henüz yayımlanmadı; kesin tutarlar için Aralık ayında GİB duyurularının takip edilmesi gerekiyor.</li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">
          📑 İçindekiler
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Link href="#nedir" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            1. Yeniden Değerleme Oranı Nedir, Nasıl Hesaplanır?
          </Link>
          <Link href="#2783" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. %27,83 Oranı Nereden Çıktı?
          </Link>
          <Link href="#neyi-etkiler" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. Bu Oran Hangi Kalemleri Etkiliyor?
          </Link>
          <Link href="#2026-ornek" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. 2026&apos;dan 2027&apos;ye: Somut Örnekler
          </Link>
          <Link href="#cumhurbaskani" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Cumhurbaşkanı&apos;nın İndirim/Artırım Yetkisi
          </Link>
          <Link href="#karistirmayin" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Karıştırmayın: Yeniden Değerleme Oranı ≠ Enflasyon Düzeltmesi
          </Link>
          <Link href="#ne-yapmali" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            7. Şirketler Şimdi Ne Yapmalı?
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
          <Link href="#sonuc" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            11. Sonuç
          </Link>
        </div>
      </div>

      {/* 1. NEDİR */}
      <section id="nedir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. Yeniden Değerleme Oranı Nedir, Nasıl Hesaplanır?
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Yeniden değerleme oranı, Türkiye&apos;de her yıl kasım ayında
          gündeme gelen ama çoğu şirket sahibinin yalnızca &quot;vergi ve
          harçlar zamlanıyor&quot; başlığı olarak hatırladığı teknik bir
          rakam. Oysa bu oran, 213 sayılı Vergi Usul Kanunu&apos;nun{" "}
          <strong>mükerrer 298. maddesinde</strong> tanımlanmış, tamamen
          matematiksel bir formülle hesaplanıyor: yeniden değerleme
          yapılacak yılın ekim ayında, Türkiye İstatistik Kurumu&apos;nun
          (TÜİK) açıkladığı Yurt İçi Üretici Fiyat Endeksi&apos;nin (Yİ-ÜFE)
          on iki aylık ortalamasına göre bir önceki yıla göre oluşan
          ortalama fiyat artışı esas alınıyor.
        </p>
        <p className="mb-6 leading-8 text-gray-700">
          Bu, önemli bir ayrım yaratıyor: oran, Hazine ve Maliye
          Bakanlığı&apos;nın her yıl yeniden belirlediği bir siyasi karar
          değil; kanunun öngördüğü formülün, kamuya açık TÜİK verisine
          uygulanmasıyla ortaya çıkan bir sonuç. Bakanlık, bu sonucu her yıl
          bir <strong>Vergi Usul Kanunu Genel Tebliği</strong> ile resmen
          ilan ediyor ve bu tebliğ, aynı zamanda sonraki yıl içinde
          yayımlanacak diğer tebliğlere (fatura düzenleme sınırı, özel
          usulsüzlük cezaları gibi) temel oluşturuyor.
        </p>
      </section>

      {/* 2. %27,83 */}
      <section id="2783" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. %27,83 Oranı Nereden Çıktı?
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          TÜİK, 3 Kasım 2026&apos;da ekim ayı Yİ-ÜFE verilerini açıkladı.
          Bu veriyle hesaplanan on iki aylık ortalama artış oranı{" "}
          <strong>%27,83</strong> çıktı ve ekonomi basınında (Bloomberg HT,
          Forbes Türkiye, CNBC-e, memurlar.net, Dünya Gazetesi gibi
          kaynaklarda) 2027 yılı yeniden değerleme oranı olarak geniş
          şekilde yer buldu. Karşılaştırma için: 2026 yılında uygulanan
          oran <strong>%25,49</strong> idi, yani artış hızı bir önceki yıla
          göre de yükseldi.
        </p>
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <p className="leading-8 text-gray-700">
            Bu yazının yazıldığı <strong>30 Kasım 2026</strong> tarihi
            itibarıyla, oranın Vergi Usul Kanunu Genel Tebliği ile resmî
            olarak Resmî Gazete&apos;de ilan edildiğine dair bir kayda
            rastlamadık. Ancak oran kanunda tanımlı sabit bir formülün
            doğrudan sonucu olduğu için, resmî tebliğ yayımlandığında bu
            rakamın değişmesi beklenmiyor; tebliğ, zaten hesaplanmış olan
            oranı usulen ilan eden bir belge niteliğinde. Kesinleşmiş metni
            görmek isteyenlerin Aralık ayı boyunca Resmî Gazete ve GİB
            duyurularını takip etmesini öneririz.
          </p>
        </div>
      </section>

      {/* 3. NEYİ ETKİLER */}
      <section id="neyi-etkiler" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. Bu Oran Hangi Kalemleri Etkiliyor?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Yeniden değerleme oranı tek bir vergiye değil, aralarında ortak
          yasal bağ bulunan birçok kaleme birden yansıyan bir referans
          değer. Şirketler açısından en somut etkisi şu alanlarda görülüyor:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Alan</th>
                <th className="p-5">Etkilenen Kalemler</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Vergi Usul Kanunu hadleri</td>
                <td className="p-5">Fatura düzenleme sınırı, doğrudan gider yazılabilecek demirbaş tutarı, usulsüzlük ve özel usulsüzlük ceza tutarları, uzlaşmaya konu edilebilme eşiği</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Harçlar Kanunu</td>
                <td className="p-5">Ticaret sicili harçları, pasaport ve ikamet harçları, yargı harçları gibi maktu harç tutarları</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Damga Vergisi Kanunu</td>
                <td className="p-5">Sözleşme, beyanname ve ticari belgelerde uygulanan maktu damga vergisi hadleri</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Motorlu Taşıtlar Vergisi</td>
                <td className="p-5">Şirket araç filolarına uygulanan yıllık MTV tutarları</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Trafik idari para cezaları</td>
                <td className="p-5">Karayolları Trafik Kanunu kapsamındaki maktu ceza tutarları</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Bu listeye bakınca görülüyor ki etkisi tek bir vergi türüyle
          sınırlı değil. Bir şirket için pratik önemi, hem günlük
          operasyonda karşılaşılan belge ve ceza hadlerinin hem de araç
          filosu, sözleşme ve tescil işlemleri gibi dolaylı maliyetlerin
          yıl başında toplu biçimde yukarı güncellenmesi.
        </p>
      </section>

      {/* 4. 2026 ÖRNEK */}
      <section id="2026-ornek" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. 2026&apos;dan 2027&apos;ye: Somut Örnekler
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Mekanizmayı en iyi geçen yılın rakamlarıyla anlamak mümkün. 2026
          yılı için geçerli olan tutarlar, 31 Aralık 2025 tarihli 588 sıra
          no&apos;lu VUK Genel Tebliği ile belirlenmişti ve 2025&apos;teki
          %25,49&apos;luk oran üzerinden hesaplanmıştı:
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Kalem</th>
                <th className="p-5">2025</th>
                <th className="p-5">2026 (güncel, resmî)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Fatura düzenleme sınırı</td>
                <td className="p-5">9.900 TL</td>
                <td className="p-5">12.000 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Doğrudan gider yazılabilecek demirbaş tutarı (VUK m.313)</td>
                <td className="p-5">9.900 TL</td>
                <td className="p-5">12.000 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Belge almayan nihai tüketiciye kesilecek özel usulsüzlük cezası</td>
                <td className="p-5">-</td>
                <td className="p-5">8.700 TL</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Sahte/yanıltıcı belge kullanımı özel usulsüzlük cezası</td>
                <td className="p-5">-</td>
                <td className="p-5">870.000 TL</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          2027 için aynı kalemlerin kesin tutarları, Aralık 2026&apos;da
          yayımlanması beklenen yeni VUK Genel Tebliği ile netleşecek. Salt
          bir öngörü vermek gerekirse, %27,83&apos;lük artış oranı doğrudan
          uygulansa 12.000 TL&apos;lik fatura düzenleme sınırı kabaca
          15.300 TL&apos;ye yaklaşabilir. Ancak bu, bizim yaptığımız basit
          bir orantı hesabı; Gelir İdaresi Başkanlığı tebliğlerde tutarları
          genellikle yuvarlayarak ilan ediyor ve bazı kalemlerde farklı bir
          yuvarlama mantığı izleyebiliyor. Bu nedenle 2027 bütçenizi
          kesinleşmiş resmî tutarlar yayımlanmadan nihai hale getirmemenizi
          öneririz.
        </p>
      </section>

      {/* 5. CUMHURBAŞKANI YETKİSİ */}
      <section id="cumhurbaskani" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Cumhurbaşkanı&apos;nın İndirim/Artırım Yetkisi
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Hesaplanan %27,83&apos;lük oran, VUK&apos;taki hadler için
          doğrudan uygulanıyor; ama Harçlar Kanunu, Damga Vergisi Kanunu ve
          Motorlu Taşıtlar Vergisi Kanunu gibi bazı kanunlar, Cumhurbaşkanı
          &apos;na bu oranı <strong>%50&apos;ye kadar artırma veya
          azaltma</strong> yetkisi veriyor. Bu yetki her yıl kullanılmıyor,
          ama son yıllarda sık görülen bir uygulama.
        </p>
        <p className="mb-6 leading-8 text-gray-700">
          2026&apos;ya geçişte somut bir örneği yaşandı: VUK hadleri için
          tam %25,49 oranı uygulanırken, bir Cumhurbaşkanı Kararı ile
          harçlar, damga vergisi ve motorlu taşıtlar vergisindeki artış
          oranı %25,49 değil <strong>%18,95</strong> olarak belirlendi.
          Yani aynı yıl içinde, farklı vergi türleri için farklı artış
          oranları fiilen uygulanmış oldu. 2027 için böyle bir kararın
          çıkıp çıkmayacağı, bu yazının yazıldığı tarihte henüz belli değil.
        </p>
      </section>

      {/* KARIŞTIRMAYIN */}
      <section id="karistirmayin" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Karıştırmayın: Yeniden Değerleme Oranı ≠ Enflasyon Düzeltmesi
        </h2>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            ⚠️ İki Ayrı Mekanizma, Aynı İsim Çağrışımı
          </h3>
          <p className="mb-6 leading-8 text-gray-700">
            Şirket sahipleri ve hatta bazı muhasebe çalışanları, &quot;yeniden
            değerleme oranı&quot; ile bilançonun{" "}
            <strong>enflasyon düzeltmesine</strong> tabi tutulmasını sıkça
            birbirine karıştırıyor. Oysa bu, tamamen ayrı iki konu:
          </p>
          <div className="overflow-x-auto rounded-xl border border-red-200 bg-white">
            <table className="w-full text-left">
              <thead className="bg-red-100">
                <tr>
                  <th className="p-4">Kriter</th>
                  <th className="p-4">Yeniden Değerleme Oranı (Mük. 298)</th>
                  <th className="p-4">Enflasyon Düzeltmesi (VUK 298/A)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-4 font-semibold">Ne yapar</td>
                  <td className="p-4">VUK&apos;taki maktu ceza ve had tutarlarını, harç ve benzeri vergileri her yıl günceller</td>
                  <td className="p-4">Belirli şartlar oluştuğunda bilançodaki parasal olmayan kalemleri (stok, sabit kıymet vb.) enflasyona göre yeniden ifade eder</td>
                </tr>
                <tr className="border-b">
                  <td className="p-4 font-semibold">Kimi etkiler</td>
                  <td className="p-4">Tüm vergi mükelleflerini ve vatandaşları (harç, ceza, MTV üzerinden)</td>
                  <td className="p-4">Sadece bilanço esasına göre defter tutan, şartları karşılayan mükellefleri</td>
                </tr>
                <tr>
                  <td className="p-4 font-semibold">Tetikleyici</td>
                  <td className="p-4">Her yıl otomatik olarak hesaplanır, kesintisiz uygulanır</td>
                  <td className="p-4">Yİ-ÜFE&apos;de kümülatif %100 ve son 12 ayda %10 artış şartı birlikte gerçekleşmeli</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-6 leading-8 text-gray-700">
            Bu yazının konusu birincisi; yani her yıl otomatik işleyen,
            harç/ceza/vergi hadlerini güncelleyen mekanizma. Şirketinizin
            bilançosunun enflasyon düzeltmesine tabi olup olmadığı ayrı bir
            değerlendirme konusu ve mali müşavirinizle (veya bizimle)
            dönem sonu kapanışında ayrıca ele alınmalı.
          </p>
        </div>
      </section>

      {/* 7. NE YAPMALI */}
      <section id="ne-yapmali" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Şirketler Şimdi Ne Yapmalı?
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#071A2F]">1. 2027 bütçenizde bir tampon ayırın</h3>
            <p className="text-gray-700">
              Harç, damga vergisi ve araç filosu MTV&apos;si gibi kalemleri
              2027 bütçenizde planlarken, resmî tebliğ yayımlanana kadar
              %18 ile %28 arasında bir artış aralığı bırakmanız, yıl başı
              sürpriziyle karşılaşmanızı önler.
            </p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#071A2F]">2. Demirbaş alımlarının zamanlamasını gözden geçirin</h3>
            <p className="text-gray-700">
              Doğrudan gider yazılabilecek demirbaş sınırı her yıl
              yükseliyor. 2026 sonunda planladığınız küçük tutarlı
              demirbaş alımlarını, sınırın netleştiği 2027 başına
              kaydırmak bazı durumlarda avantajlı olabilir.
            </p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#071A2F]">3. Belge düzenine disiplin kazandırın</h3>
            <p className="text-gray-700">
              Özel usulsüzlük cezaları her yıl artıyor. Fatura/fiş kesme
              disiplinini (zamanında, doğru tutarla düzenleme) gözden
              geçirmek, 2027&apos;de daha yüksek ceza riskinden korunmanın
              en pratik yolu.
            </p>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#071A2F]">4. Sözleşmelerinizdeki endeks referanslarını kontrol edin</h3>
            <p className="text-gray-700">
              Kira, bakım veya tedarik sözleşmelerinde &quot;resmî
              oranlarla güncelleme&quot; ibaresi varsa, hangi oranın (TÜFE,
              YD oranı, Yİ-ÜFE) esas alındığını netleştirmek, karşı
              tarafla ihtilafı önler.
            </p>
          </div>
        </div>
      </section>

      {/* 8. DİKKAT */}
      <section id="dikkat" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. Dikkat Edilmesi Gerekenler
        </h2>
        <div className="rounded-2xl border border-red-200 bg-red-50 p-8">
          <ul className="ml-6 list-disc space-y-4 text-gray-700 marker:text-red-500">
            <li>%27,83 oranı, bu yazının yazıldığı tarihte TÜİK verisine dayanan hesaplanmış bir rakam; resmî VUK Genel Tebliği ile ilan edilmesini beklemek, kesin teyit için gerekli.</li>
            <li>Bu oranın tüm vergi ve harçlara otomatik olarak aynen uygulanacağını varsaymayın; Cumhurbaşkanı&apos;nın belirli kanunlarda indirim/artırım yetkisi, nihai rakamları değiştirebilir.</li>
            <li>2027 için verdiğimiz 15.300 TL benzeri örnek hesaplar tahminidir, resmî tutar değildir; nihai kararlarınızı GİB&apos;in yayımlayacağı tebliğe göre verin.</li>
            <li>Yeniden değerleme oranı ile şirketinizin enflasyon düzeltmesi yükümlülüğünü karıştırmayın; ikisi farklı şartlara ve farklı sonuçlara bağlı.</li>
            <li>Birden fazla ilde faaliyet gösteren şirketlerde harç ve vergi hadlerindeki değişim, farklı il/kurum uygulamalarında küçük farklılıklar gösterebilir; yerel vergi dairenizle teyitleşmek faydalı olur.</li>
          </ul>
        </div>
        <div className="mt-8 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Uygulamada en sık gözden kaçan nokta, yeniden değerleme
            oranının VUK hadleri ile harç/MTV/damga vergisi gibi kalemlerde
            farklı oranlarla uygulanabileceğinin fark edilmemesi. Bir şirket
            bütçesini tek bir yüzdeyle (örneğin açıklanan %27,83 ile) tüm
            kalemlere uygulayarak hazırlarsa, Cumhurbaşkanı Kararı&apos;yla
            bazı kalemlerde daha düşük bir oran uygulanması halinde
            gereksiz yere yüksek bir gider bütçesi ayırmış olur; tersi bir
            senaryoda ise eksik bütçeleme riskiyle karşılaşır. Doğru
            yaklaşım, her kalemi kendi yasal dayanağına göre ayrı takip
            etmek ve resmî tebliğler yayımlandıkça bütçeyi güncellemektir.
          </p>
        </div>
      </section>

      {/* 9. KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          9. Resmî Kaynaklar
        </h2>
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
            <li>
              <a href="https://www.mevzuat.gov.tr/MevzuatMetin/1.5.213.pdf" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:underline">
                213 Sayılı Vergi Usul Kanunu, Mükerrer Madde 298 - mevzuat.gov.tr
              </a>
            </li>
            <li>
              <a href="https://www.resmigazete.gov.tr/eskiler/2025/11/20251127-4.htm" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:underline">
                Vergi Usul Kanunu Genel Tebliği (Sıra No: 585) - 2026 yılı oranının ilanı, 27 Kasım 2025, RG 33090 - resmigazete.gov.tr
              </a>
            </li>
            <li>
              <a href="https://www.alomaliye.com/2025/12/31/vergi-usul-kanunu-genel-tebligi-sira-no-588/" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:underline">
                Vergi Usul Kanunu Genel Tebliği (Sıra No: 588) - 2026 yılı VUK hadleri ve ceza tutarları
              </a>
            </li>
            <li>
              <a href="https://www.tuik.gov.tr/" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:underline">
                Türkiye İstatistik Kurumu (TÜİK) - Yurt İçi Üretici Fiyat Endeksi duyuruları
              </a>
            </li>
            <li>
              <a href="https://www.gib.gov.tr/" target="_blank" rel="noopener noreferrer" className="text-orange-600 hover:underline">
                Gelir İdaresi Başkanlığı - Resmî Duyurular (gib.gov.tr)
              </a>
            </li>
          </ul>
          <p className="mt-6 text-sm text-gray-500">
            2027 yılı oranını resmen ilan eden tebliğ ile 2027 VUK had ve
            ceza tutarlarını belirleyen tebliğ, bu yazının yazıldığı tarihte
            henüz Resmî Gazete&apos;de yayımlanmamıştı. Yayımlandığında bu
            kaynak listesi güncellenecektir.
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
              2027 yeniden değerleme oranı kesinleşti mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Oranın kendisi (%27,83), TÜİK&apos;in 3 Kasım 2026&apos;da
              açıkladığı Yİ-ÜFE verisiyle kanunda tanımlı formüle göre
              hesaplandı ve ekonomi basınında yaygın şekilde raporlandı.
              Ancak bu oranı resmen ilan eden Vergi Usul Kanunu Genel
              Tebliği, 30 Kasım 2026 itibarıyla henüz Resmî Gazete&apos;de
              yayımlanmamıştı.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Bu oran benim şirketimi doğrudan nasıl etkiler?
            </h3>
            <p className="leading-8 text-gray-700">
              Fatura düzenleme sınırınız, demirbaş alımlarında doğrudan
              gider yazma hakkınız, geciken belge düzeninde karşılaşacağınız
              özel usulsüzlük cezaları, şirket araçlarınızın MTV tutarı ve
              bazı sözleşme/beyanname işlemlerindeki damga vergisi hadleri
              1 Ocak 2027&apos;den itibaren bu orana paralel şekilde
              artacak.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Yeniden değerleme oranı ile enflasyon düzeltmesi aynı şey mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır. Yeniden değerleme oranı her yıl otomatik hesaplanıp
              VUK hadlerini, harçları ve bazı vergileri güncelleyen bir
              mekanizma. Enflasyon düzeltmesi ise sadece belirli Yİ-ÜFE
              eşikleri (kümülatif %100 ve son 12 ayda %10) birlikte
              gerçekleştiğinde, bilanço esasına göre defter tutan
              mükelleflerin bilançosunu etkileyen ayrı bir uygulama.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Cumhurbaşkanı bu oranı düşürebilir mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Vergi Usul Kanunu&apos;ndaki hadler için hesaplanan oran
              doğrudan uygulanıyor. Ancak Harçlar Kanunu, Damga Vergisi
              Kanunu ve Motorlu Taşıtlar Vergisi Kanunu gibi bazı
              kanunlarda Cumhurbaşkanı&apos;na bu oranı %50&apos;ye kadar
              artırma veya azaltma yetkisi tanınmış. 2026&apos;ya geçişte
              bu yetki kullanılmış ve harç/MTV artışı %18,95 olarak
              uygulanmıştı.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              2027&apos;deki kesin tutarları nereden takip edebilirim?
            </h3>
            <p className="leading-8 text-gray-700">
              Kesin tutarlar, Hazine ve Maliye Bakanlığı&apos;nın (Gelir
              İdaresi Başkanlığı aracılığıyla) yayımlayacağı yeni bir Vergi
              Usul Kanunu Genel Tebliği ile Resmî Gazete&apos;de ilan
              edilecek. Geçmiş yıllardaki takvime bakıldığında bu tebliğin
              Aralık ayı içinde yayımlanması bekleniyor.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mt-24 scroll-mt-24">
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 2027 Bütçenizi Doğru Rakamlarla Planlayalım
          </h3>
          <p className="leading-8 text-gray-700">
            Resmî tebliğ yayımlandığı an şirketinizin harç, ceza ve vergi
            kalemlerindeki somut değişimi birlikte değerlendirip, 2027 mali
            planlamanızı ve{" "}
            <Link href="/blog/vergi-tesvik-kredibilite-analizi-neden-gerekli-2026" className="text-orange-600 underline">
              vergi risk analizinizi
            </Link>{" "}
            buna göre güncelleyelim.{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              Bizimle iletişime geçin.
            </Link>
          </p>
        </div>
      </section>

      {/* 11. SONUÇ */}
      <section id="sonuc" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          11. Sonuç
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          %27,83&apos;lük 2027 yeniden değerleme oranı, görünüşte teknik bir
          istatistik rakamı; ama şirketlerin günlük işleyişindeki fatura
          düzeni, belge cezaları, araç filosu ve harç giderleri üzerinde
          doğrudan, ölçülebilir bir etkisi var. Oranın kendisi kanundan
          gelen bir formülle zaten hesaplandı; asıl belirsizlik, resmî
          tebliğlerin yayımlanma tarihinde ve Cumhurbaşkanı&apos;nın bazı
          kalemlerde devreye girebilecek indirim/artırım yetkisinde.
        </p>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Koray Akdağ / Sistem Global Danışmanlık olarak, şirketlerin yıl
          sonu kapanışını ve 2027 bütçe planlamasını güncel mevzuata göre
          yapmasına, resmî tebliğler yayımlandığında bu değişiklikleri
          mali süreçlerine doğru şekilde yansıtmasına yardımcı oluyoruz.
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/blog/vergi-borcu-aciklama-listesi-2026-kimler-kapsamda"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">VERGİ DANIŞMANLIĞI • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Vergi Borcu Listesi 2026: Şirketiniz Açıklanacak mı?</h3>
          </Link>
          <Link
            href="/blog/gecici-vergi-dorduncu-donem-geri-geldi-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">VERGİ DANIŞMANLIĞI • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Geçici Vergide Dördüncü Dönem Geri Geldi mi?</h3>
          </Link>
          <Link
            href="/blog/tam-tasdik-nedir-kimler-yaptirmali-avantajlari-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">YEMİNLİ MALİ MÜŞAVİRLİK • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Tam Tasdik Nedir? Kimler Yaptırmalı, Avantajları Neler?</h3>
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
                name: "2027 yeniden değerleme oranı kesinleşti mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Oranın kendisi (%27,83), TÜİK'in 3 Kasım 2026'da açıkladığı Yİ-ÜFE verisiyle kanunda tanımlı formüle göre hesaplandı ve ekonomi basınında yaygın şekilde raporlandı. Ancak bu oranı resmen ilan eden Vergi Usul Kanunu Genel Tebliği, 30 Kasım 2026 itibarıyla henüz Resmî Gazete'de yayımlanmamıştı.",
                },
              },
              {
                "@type": "Question",
                name: "Bu oran benim şirketimi doğrudan nasıl etkiler?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Fatura düzenleme sınırınız, demirbaş alımlarında doğrudan gider yazma hakkınız, geciken belge düzeninde karşılaşacağınız özel usulsüzlük cezaları, şirket araçlarınızın MTV tutarı ve bazı sözleşme/beyanname işlemlerindeki damga vergisi hadleri 1 Ocak 2027'den itibaren bu orana paralel şekilde artacak.",
                },
              },
              {
                "@type": "Question",
                name: "Yeniden değerleme oranı ile enflasyon düzeltmesi aynı şey mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Hayır. Yeniden değerleme oranı her yıl otomatik hesaplanıp VUK hadlerini, harçları ve bazı vergileri güncelleyen bir mekanizma. Enflasyon düzeltmesi ise sadece belirli Yİ-ÜFE eşikleri (kümülatif %100 ve son 12 ayda %10) birlikte gerçekleştiğinde, bilanço esasına göre defter tutan mükelleflerin bilançosunu etkileyen ayrı bir uygulama.",
                },
              },
              {
                "@type": "Question",
                name: "Cumhurbaşkanı bu oranı düşürebilir mi?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Vergi Usul Kanunu'ndaki hadler için hesaplanan oran doğrudan uygulanıyor. Ancak Harçlar Kanunu, Damga Vergisi Kanunu ve Motorlu Taşıtlar Vergisi Kanunu gibi bazı kanunlarda Cumhurbaşkanı'na bu oranı %50'ye kadar artırma veya azaltma yetkisi tanınmış. 2026'ya geçişte bu yetki kullanılmış ve harç/MTV artışı %18,95 olarak uygulanmıştı.",
                },
              },
              {
                "@type": "Question",
                name: "2027'deki kesin tutarları nereden takip edebilirim?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Kesin tutarlar, Hazine ve Maliye Bakanlığı'nın (Gelir İdaresi Başkanlığı aracılığıyla) yayımlayacağı yeni bir Vergi Usul Kanunu Genel Tebliği ile Resmî Gazete'de ilan edilecek. Geçmiş yıllardaki takvime bakıldığında bu tebliğin Aralık ayı içinde yayımlanması bekleniyor.",
                },
              },
            ],
          }),
        }}
      />
    </BlogLayout>
  );
}
