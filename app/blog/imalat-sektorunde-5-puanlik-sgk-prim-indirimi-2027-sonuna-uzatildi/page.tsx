import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title:
    "İmalat Sektöründe 5 Puanlık SGK Prim İndirimi 2027'de Devam Ediyor mu? Uzatma Kararı Ne Diyor? | Koray Akdağ",
  description:
    "23 Aralık 2026 tarihli ve 12145 sayılı Cumhurbaşkanı Kararı, 5510 sayılı Kanun'un geçici 108. maddesinin uygulanma süresini 31/12/2027 tarihine kadar uzattı. İmalat sektöründeki (NACE Rev.2.1 C bölümü) işverenlere sağlanan 5 puanlık SGK prim indirimi kimleri kapsıyor, nasıl hesaplanıyor, 2027 tavanına göre azami tutar ne kadar; 24 Aralık 2026 tarihli ve 33470 sayılı Resmî Gazete'ye dayanan güncel rehber.",
  keywords: [
    "imalat sektörü 5 puan SGK prim indirimi 2027",
    "5510 sayılı kanun geçici 108. madde",
    "12145 sayılı Cumhurbaşkanı Kararı",
    "imalatçı SGK prim teşviki 2027",
    "NACE Rev.2.1 C bölümü imalat teşvik",
    "5 puanlık sigorta prim indirimi şartları",
    "imalat sektörü işveren maliyeti 2027",
    "SGK prim teşvik tavanı 2027",
  ],
  alternates: {
    canonical:
      "/blog/imalat-sektorunde-5-puanlik-sgk-prim-indirimi-2027-sonuna-uzatildi",
  },
};

export default function BlogPage() {
  return (
    <BlogLayout
      title="İmalat Sektöründe 5 Puanlık SGK Prim İndirimi 2027'de Devam Ediyor mu? Yeni Uzatma Kararı Ne Diyor?"
      description="23 Aralık 2026 tarihli ve 12145 sayılı Cumhurbaşkanı Kararı, 5510 sayılı Kanun'un geçici 108. maddesinin uygulanma süresini 31/12/2027 tarihine kadar uzattı. İmalat sektöründe (NACE Rev.2.1 C bölümü) faaliyet gösteren özel sektör işverenlerinin yararlandığı 5 puanlık malullük, yaşlılık ve ölüm sigortası prim indiriminin kapsamı, şartları ve 2027 tavanına göre hesaplanan güncel tutarlarla resmî kaynaklara dayanan rehber."
      category="SGK TEŞVİKLERİ • İMALAT SEKTÖRÜ PRİM İNDİRİMİ • 2027"
      date="Aralık 2026"
      readTime="12 Dakika"
      slug="imalat-sektorunde-5-puanlik-sgk-prim-indirimi-2027-sonuna-uzatildi"
      coverImage="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
      ctaHeading="İşyerinizin 5 Puanlık İmalat İndiriminden Doğru Oranda Yararlanıp Yararlanmadığını Birlikte Kontrol Edelim"
      ctaText="NACE kodunuzun fiilî faaliyetinizle uyumunu, bordronuzdaki prim indirimi hesaplamasını ve 2027 tavanına göre güncellenmesi gereken tutarları birlikte gözden geçirir, SGK ve bordro süreçlerinizi Sistem Global Danışmanlık olarak biz yürütürüz."
    >
      {/* GİRİŞ */}
      <p className="mb-8 text-lg leading-9 text-gray-700">
        İmalat sektöründe faaliyet gösteren işverenler, uzun süredir diğer
        sektörlere göre daha yüksek bir SGK prim indiriminden yararlanıyor.
        Ancak bu ayrıcalıklı oran kalıcı bir hak değil, belirli bir tarihe
        kadar uygulanan geçici bir hüküm olarak düzenlenmişti ve süresi 2026
        yılı sonunda doluyordu. 23 Aralık 2026 tarihli ve <strong>12145
        sayılı Cumhurbaşkanı Kararı</strong>, 24 Aralık 2026 tarihli ve 33470
        sayılı Resmî Gazete&apos;de yayımlanarak bu belirsizliği giderdi:
        5510 sayılı Kanun&apos;un geçici 108. maddesinin uygulanma süresi{" "}
        <strong>31 Aralık 2027</strong> tarihine kadar uzatıldı. Bu yazıda
        indirimin dayanağını, kimleri kapsadığını, 2027 tavanına göre
        azami tutarını ve işverenlerin dikkat etmesi gereken noktaları
        resmî kaynaklara dayanarak anlatıyoruz.
      </p>

      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          ⚡ Kısa Cevap
        </h2>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>
            ✔ NACE Rev.2.1 sınıflamasında <strong>&quot;C-İmalat&quot;</strong>{" "}
            bölümünde kayıtlı özel sektör işyerleri, malullük, yaşlılık ve
            ölüm sigortaları işveren hissesinden <strong>5 puanlık</strong>{" "}
            prim indirimi alıyor.
          </li>
          <li>
            ✔ Diğer sektörlerdeki genel indirim, 1 Şubat 2025&apos;ten
            itibaren 4 puana, 1 Ocak 2026&apos;dan itibaren ise{" "}
            <strong>2 puana</strong> düşürüldü; imalat sektörü bu
            daralmanın dışında, 5510 sayılı Kanun&apos;un geçici 108.
            maddesi sayesinde 5 puanda sabit kaldı.
          </li>
          <li>
            ✔ Geçici 108. maddenin uygulama süresi yalnızca 2026 yıl sonuna
            kadardı. <strong>12145 sayılı Karar</strong> (23 Aralık 2026, RG
            24 Aralık 2026/33470) bu süreyi <strong>31 Aralık 2027</strong>
            &apos;ye kadar uzattı.
          </li>
          <li>
            ✔ İndirim, işyerinin prime esas kazanç tavanına kadar
            hesaplanıyor; 2027 brüt asgari ücretine (42.966 TL/ay) göre
            azami tutar çalışan başına yaklaşık <strong>16.112 TL/ay</strong>
            &apos;a çıkıyor.
          </li>
          <li>
            ✔ Yararlanmanın genel şartı değişmedi: aylık prim ve hizmet
            belgesinin/muhtasar beyannamenin süresinde verilmesi, SGK&apos;ya
            muaccel prim borcunun bulunmaması ve kayıt dışı işçi
            çalıştırılmaması gerekiyor.
          </li>
          <li>
            ✔ Kapsamın sınırı işyerinin SGK tescilindeki <strong>işkolu
            kodu</strong>; fiilen imalat yapsanız bile kayıtlı kod farklıysa
            indirimden yararlanamayabilirsiniz.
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
            1. 5 Puanlık İmalat İndirimi Nedir?
          </Link>
          <Link href="#tarihce" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            2. Oranın Tarihçesi: Neden İmalat Ayrı Tutuldu?
          </Link>
          <Link href="#yeni-karar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            3. 12145 Sayılı Karar: Süre 2027&apos;ye Uzatıldı
          </Link>
          <Link href="#kapsam" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            4. Kimler Kapsamda, Kimler Hariç?
          </Link>
          <Link href="#hesaplama" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            5. Nasıl Hesaplanır? 2027 Tavanına Göre Tutarlar
          </Link>
          <Link href="#sartlar" className="rounded-lg border p-4 transition hover:border-orange-500 hover:bg-orange-50">
            6. Yararlanma Şartları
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

      {/* 1. NEDİR */}
      <section id="nedir" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. 5 Puanlık İmalat İndirimi Nedir?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası
          Kanunu&apos;nun 81. maddesinin birinci fıkrasının (ı) bendi,
          şartları sağlayan işverenlere malullük, yaşlılık ve ölüm
          sigortaları prim oranının işveren hissesinden belirli bir puan
          indirim uygulanmasını düzenliyor. Bu genel indirimin, imalat
          sektöründe faaliyet gösteren işyerlerinde daha yüksek bir oranla
          (5 puan) uygulanmasının dayanağı ise aynı Kanun&apos;un{" "}
          <strong>geçici 108. maddesi</strong>.
        </p>
        <p className="mb-8 leading-8 text-gray-700">
          Pratikte bu, 4857 sayılı İş Kanunu kapsamında 5510 sayılı
          Kanun&apos;un 4. maddesinin birinci fıkrasının (a) bendi
          uyarınca sigortalı çalıştıran, SGK tescilinde işkolu kodu NACE
          Rev.2.1 sınıflamasının &quot;C-İmalat&quot; bölümünde yer alan
          özel sektör işyerlerinin, her sigortalı için prime esas
          kazanç tavanına kadar işveren primi yükünün 5 puanlık kısmının
          Hazine tarafından karşılanması anlamına geliyor.
        </p>
      </section>

      {/* 2. TARİHÇE */}
      <section id="tarihce" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. Oranın Tarihçesi: Neden İmalat Ayrı Tutuldu?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          5 puanlık indirim başlangıçta tüm sektörler için geçerli genel bir
          teşvikti. Ancak maliyesi giderek sadeleştirmek isteyen mevzuat,
          son iki yılda bu oranı imalat dışındaki sektörlerde kademeli
          olarak düşürdü. İmalat sektörü ise, 7566 sayılı Kanun&apos;un
          getirdiği geçici 108. madde sayesinde bu daralmanın dışında
          tutularak 5 puanlık oranda sabit kaldı.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Dönem</th>
                <th className="p-5">İmalat Dışı Sektörler</th>
                <th className="p-5">İmalat Sektörü (NACE C)</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">2024 ve önce</td>
                <td className="p-5">5 puan</td>
                <td className="p-5">5 puan</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">1 Şubat 2025 itibarıyla</td>
                <td className="p-5">4 puana düşürüldü</td>
                <td className="p-5">5 puan (geçici 108 ile korunuyor)</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">1 Ocak 2026 itibarıyla</td>
                <td className="p-5">2 puana düşürüldü</td>
                <td className="p-5">5 puan (geçici 108 ile korunuyor)</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">2027 (12145 sayılı Karar sonrası)</td>
                <td className="p-5">2 puan (değişmedi)</td>
                <td className="p-5"><strong>5 puan, 31 Aralık 2027&apos;ye kadar uzatıldı</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm leading-7 text-gray-500">
          Not: İmalat dışı sektörlerdeki 2 puanlık oranın süresi bu yazının
          konusu değildir; bu yazı yalnızca geçici 108. madde kapsamındaki
          imalat sektörü oranının uzatılmasını ele alıyor.
        </p>
      </section>

      {/* 3. YENİ KARAR */}
      <section id="yeni-karar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. 12145 Sayılı Karar: Süre 2027&apos;ye Uzatıldı
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Geçici 108. maddenin uygulama süresi, kendi metninde belirli bir
          tarihle sınırlandırılmıştı ve bu süre 2026 yıl sonunda
          doluyordu. Cumhurbaşkanı, 23 Aralık 2026 tarihinde imzaladığı{" "}
          <strong>12145 sayılı Karar</strong> ile &quot;5510 sayılı Sosyal
          Sigortalar ve Genel Sağlık Sigortası Kanununun geçici 108 inci
          maddesinin uygulanma süresinin 31/12/2027 tarihine kadar
          uzatılmasına, anılan Kanunun mezkûr maddesi gereğince karar
          verilmiştir&quot; hükmünü yayımladı. Karar, 24 Aralık 2026 tarihli
          ve 33470 sayılı Resmî Gazete&apos;de yürürlüğe girdi.
        </p>
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8">
          <h3 className="mb-4 text-xl font-bold text-[#071A2F]">
            Karar özeti
          </h3>
          <ul className="ml-6 list-disc space-y-2 text-gray-700 marker:text-orange-500">
            <li>Karar sayısı: 12145</li>
            <li>İmza tarihi: 23 Aralık 2026</li>
            <li>Resmî Gazete: 24 Aralık 2026, Sayı 33470</li>
            <li>Önceki bitiş tarihi: 31 Aralık 2026</li>
            <li>Yeni bitiş tarihi: 31 Aralık 2027</li>
            <li>Değişen: Yalnızca sürenin uzatılması; indirim oranı (5 puan) ve mekanizmada bir değişiklik yapılmadı</li>
          </ul>
        </div>
      </section>

      {/* 4. KAPSAM */}
      <section id="kapsam" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. Kimler Kapsamda, Kimler Hariç?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          İndirimden yararlanmanın ilk ve en kritik şartı, işyerinin SGK
          tescilindeki işkolu kodunun NACE Rev.2.1 sınıflamasının
          &quot;C-İmalat&quot; bölümünde yer almasıdır. Bunun dışında asgari
          personel sayısı gibi bir şart aranmıyor.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6">
            <h3 className="mb-3 text-lg font-bold text-emerald-800">
              Kapsamda
            </h3>
            <ul className="ml-5 list-disc space-y-2 text-sm leading-7 text-gray-700">
              <li>SGK tescilinde işkolu kodu NACE Rev.2.1 &quot;C&quot; bölümünde olan özel sektör işyerleri</li>
              <li>5510 madde 4/1-a kapsamında sigortalı çalıştıran işverenler</li>
              <li>Fiilen üretim yapan küçük, orta ve büyük ölçekli imalatçılar (asgari personel sayısı şartı yok)</li>
            </ul>
          </div>
          <div className="rounded-xl border border-red-200 bg-red-50 p-6">
            <h3 className="mb-3 text-lg font-bold text-red-700">
              Kapsam Dışı
            </h3>
            <ul className="ml-5 list-disc space-y-2 text-sm leading-7 text-gray-700">
              <li>Sosyal güvenlik destek primine tabi çalıştırılanlar</li>
              <li>5335 sayılı Kanun&apos;un 30. maddesinin ikinci fıkrası kapsamındaki kamu işyerleri</li>
              <li>2886 ve 4734 sayılı kanunlara göre ihale konusu bazı işler/işyerleri</li>
              <li>İşkolu kodu imalat dışında tescilli, fiilen üretim yapsa bile kaydı farklı olan işyerleri</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5. HESAPLAMA */}
      <section id="hesaplama" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Nasıl Hesaplanır? 2027 Tavanına Göre Tutarlar
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          İndirim, çalışanın aylık prime esas kazancı (PEK) üzerinden,
          malullük, yaşlılık ve ölüm sigortaları işveren hissesinin 5
          puanlık kısmının Hazince karşılanması şeklinde işliyor. Hesaplama,
          her yıl asgari ücrete göre belirlenen prime esas kazanç tavanını
          aşamıyor. Tavan, standart SGK formülüyle, aylık brüt asgari
          ücretin 7,5 katı olarak hesaplanıyor.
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
                <td className="p-5 font-semibold">Brüt aylık asgari ücret</td>
                <td className="p-5">33.030,00 TL</td>
                <td className="p-5">42.966,00 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Prime esas kazanç tavanı (asgari ücret × 7,5)</td>
                <td className="p-5">247.725,00 TL</td>
                <td className="p-5">322.245,00 TL</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">İmalat sektörü 5 puan (azami, tavandan)</td>
                <td className="p-5">12.386,25 TL</td>
                <td className="p-5"><strong>16.112,25 TL</strong></td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Diğer sektör 2 puan (azami, tavandan)</td>
                <td className="p-5">4.954,50 TL</td>
                <td className="p-5">6.444,90 TL</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-6 text-sm leading-7 text-gray-500">
          Not: Bu tablodaki tutarlar, 2027 brüt asgari ücretinin resmî
          olarak açıklanan 42.966 TL rakamı esas alınarak, SGK&apos;nın
          prime esas kazanç tavanı için uyguladığı standart formülle (aylık
          brüt asgari ücret × 7,5) tarafımızca hesaplanmıştır; tavanın
          üzerinde kazanan çalışanlar için geçerli azami (üst sınır)
          tutarlardır. Tavanın altında kazanan çalışanlar için indirim,
          o çalışanın gerçek prime esas kazancı üzerinden daha düşük
          hesaplanır. SGK&apos;nın 2027 yılına ilişkin resmî genelgesi
          yayımlandığında kesin tutarları o genelge ile teyit etmenizi
          öneririz.
        </p>
      </section>

      {/* 6. ŞARTLAR */}
      <section id="sartlar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Yararlanma Şartları
        </h2>
        <p className="mb-8 leading-8 text-gray-700">
          12145 sayılı Karar yalnızca süreyi uzattı; indirimden yararlanmak
          için aranan genel şartlarda bir değişiklik yapılmadı. İşverenlerin
          her ay kontrol etmesi gereken şartlar şunlar:
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            Aylık prim ve hizmet belgesinin/muhtasar ve prim hizmet
            beyannamesinin yasal süresi içinde SGK&apos;ya verilmesi.
          </li>
          <li>
            Sigortalılara ait primlerin, işveren hissesi dahil yasal
            süresinde ödenmesi.
          </li>
          <li>
            İşyerinin SGK&apos;ya ve diğer kamu kurumlarına muaccel hale
            gelmiş prim, idari para cezası veya vergi borcunun
            bulunmaması (yapılandırılmış ve taksitleri düzenli ödenen
            borçlar bu kapsamda sayılmaz).
          </li>
          <li>
            İşyerinde kayıt dışı (sigortasız) işçi çalıştırılmaması ve
            fiilen çalışmayan kişilerin sigortalı gösterilmemesi; bu tür bir
            tespit, teşviklerden belirli bir süre men edilmeye yol açabilir.
          </li>
          <li>
            İşyerinin kapsam dışı sayılan kategorilerden (sosyal güvenlik
            destek primine tabi çalıştırma, bazı kamu/ihale işleri) birine
            girmemesi.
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
            ⚠️ Karıştırmayın: SGK İşkolu Kodu ile Sanayi Sicil Belgesi
            Farklı Şeylerdir
          </h3>
          <p className="mb-4 leading-8 text-gray-700">
            5 puanlık indirimin şartı, işyerinizin{" "}
            <strong>SGK tescilindeki işkolu kodunun</strong> NACE Rev.2.1
            &quot;C-İmalat&quot; bölümünde olmasıdır. Bu, Sanayi Sicil
            Belgesi&apos;nin veya vergi dairesindeki ana faaliyet kodunun
            otomatik olarak aynı sonucu doğurduğu anlamına gelmez; üç
            kayıt farklı kurumlarda, farklı amaçlarla tutuluyor ve
            birbirinden bağımsız olarak güncellenmesi gerekebiliyor.
          </p>
          <p className="leading-8 text-gray-700">
            Fiilen üretim yapan ama SGK işkolu kodu güncellenmemiş bir
            işyeri, imalat niteliğini taşısa bile 5 puanlık indirimden değil
            diğer sektörlere uygulanan 2 puanlık genel indirimden
            yararlanmaya devam eder. NACE kodu ile fiilî faaliyet arasındaki
            uyumsuzluğun destek başvurularına etkisini{" "}
            <Link
              href="/blog/kosgeb-nace-kodu-urun-uyumsuzlugu-destek-alinir-mi"
              className="text-orange-600 underline"
            >
              NACE kodu uyumsuzluğu rehberimizde
            </Link>{" "}
            daha ayrıntılı ele aldık.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ İşyeri işkolu kodunuzun SGK sisteminde güncel ve doğru
            olduğunu kontrol edin
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ 2027 bordro parametrelerinizi yeni asgari ücret ve tavana
            göre güncelleyin
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Bildirge ve beyannamelerin süresinde verildiğinden ve prim
            borcu bulunmadığından emin olun
          </div>
          <div className="rounded-xl border p-6 font-semibold shadow-sm text-gray-800">
            ✅ Diğer SGK teşvikleriyle birlikte kullanımda, her teşvikin
            kendi şartlarının ayrıca sağlanması gerektiğini unutmayın
          </div>
        </div>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-5 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            İmalatçı şirketlerde en sık gözden kaçan nokta, karma
            faaliyet yürüten işletmelerde hangi işyerinin veya hangi
            sigortalı grubunun imalat oranından yararlanacağının net
            olarak ayrıştırılmamasıdır. Aynı tüzel kişiliğin birden fazla
            SGK işyeri dosyası varsa (örneğin bir üretim tesisi ile ayrı
            bir satış/depo şubesi), indirim yalnızca işkolu kodu imalat
            olarak tescilli olan dosya üzerinden hesaplanır; diğer dosya
            genel orana tabi kalır. Yıl geçişlerinde yalnızca oranı değil,
            hangi işyeri dosyasının bu orana girdiğini de yeniden teyit
            etmek, geriye dönük düzeltme ve gecikme faizi riskini önler.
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
              href="https://www.resmigazete.gov.tr/eskiler/2026/12/20261224.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Resmî Gazete, 24 Aralık 2026 tarihli ve 33470 sayılı nüsha
              (12145 sayılı Cumhurbaşkanı Kararı)
            </a>
          </li>
          <li>
            <a
              href="https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=5510&MevzuatTur=1&MevzuatTertip=5"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              5510 sayılı Sosyal Sigortalar ve Genel Sağlık Sigortası Kanunu
              (mevzuat.gov.tr)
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
          <li>
            <a
              href="https://csgb.gov.tr/haberler/2027-yilinda-gecerli-olacak-yeni-asgari-ucret-36-bin-521-lira-olarak-belirlendi/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-600 underline"
            >
              Çalışma ve Sosyal Güvenlik Bakanlığı, 2027 Yılı Asgari Ücret
              Duyurusu (22 Aralık 2026)
            </a>
          </li>
        </ul>
      </section>

      {/* CTA */}
      <section className="mt-24">
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 İmalat İşyerinizin SGK Teşvik Tablosunu Birlikte Güncelleyelim
          </h3>
          <p className="leading-8 text-gray-700">
            İşkolu kodunuzun, bordro parametrelerinizin ve 2027 tavanına
            göre güncellenmesi gereken prim indirimi tutarlarının doğru
            uygulanıp uygulanmadığını birlikte kontrol edebiliriz.{" "}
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
              İmalat sektöründe 5 puanlık SGK prim indirimi 2027&apos;de
              devam ediyor mu?
            </h3>
            <p className="leading-8 text-gray-700">
              Evet. 23 Aralık 2026 tarihli ve 12145 sayılı Cumhurbaşkanı
              Kararı, 5510 sayılı Kanun&apos;un geçici 108. maddesinin
              uygulanma süresini 31 Aralık 2027 tarihine kadar uzattı.
              Karar, 24 Aralık 2026 tarihli ve 33470 sayılı Resmî
              Gazete&apos;de yayımlandı.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Hangi işyerleri &quot;imalat sektörü&quot; sayılıyor?
            </h3>
            <p className="leading-8 text-gray-700">
              SGK tescilindeki işkolu kodu NACE Rev.2.1 sınıflamasının
              &quot;C-İmalat&quot; bölümünde yer alan işyerleri. Fiilen
              üretim yapılsa bile SGK kaydındaki kod farklıysa, işyeri 5
              puanlık değil diğer sektörlere uygulanan 2 puanlık genel
              indirimden yararlanır.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              5 puanlık indirim ile diğer sektörlerdeki 2 puanlık indirim
              arasındaki fark ne kadar?
            </h3>
            <p className="leading-8 text-gray-700">
              2027 tavanına göre, prime esas kazancı tavanda veya üzerinde
              olan bir çalışan için imalat sektöründeki azami tutar
              yaklaşık 16.112 TL/ay, diğer sektörlerdeki azami tutar ise
              yaklaşık 6.445 TL/ay; aradaki fark çalışan başına yaklaşık
              9.667 TL/ay&apos;a ulaşıyor.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              İndirimden yararlanmak için SGK&apos;ya ayrıca başvuru
              yapmak gerekiyor mu?
            </h3>
            <p className="leading-8 text-gray-700">
              Hayır, ayrı bir başvuru süreci yok. İndirim, şartları
              sağlayan işyerleri için aylık prim ve hizmet belgesi/muhtasar
              ve prim hizmet beyannamesi üzerinden otomatik olarak
              uygulanıyor. Asıl kritik adım, işyerinin SGK işkolu kodunun
              doğru ve güncel olmasını sağlamak.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Prim borcum varsa indirimden hiç yararlanamaz mıyım?
            </h3>
            <p className="leading-8 text-gray-700">
              Muaccel (vadesi geçmiş ve ödenmemiş) prim borcu bulunması
              indirimi engeller. Ancak borcunuz yapılandırılmış veya
              taksitlendirilmiş ve taksitler düzenli ödeniyorsa, bu durum
              genellikle engel teşkil etmez.
            </p>
          </div>
          <div className="rounded-2xl border p-8">
            <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
              Bu indirim, KOSGEB veya TÜBİTAK gibi diğer desteklerle
              birlikte kullanılabilir mi?
            </h3>
            <p className="leading-8 text-gray-700">
              Genel olarak evet, ancak her teşvikin kendi mükerrerlik ve
              yararlanma şartı ayrı ayrı değerlendirilmelidir. 5510
              kapsamındaki prim indirimi ile yatırım veya Ar-Ge temelli
              diğer desteklerin birlikte kullanımı, ilgili programın kendi
              yönetmelik ve yönergesine göre teyit edilmelidir.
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
          İmalat sektöründeki işverenler için 5 puanlık SGK prim indirimi,
          12145 sayılı Karar ile bir yıl daha, 31 Aralık 2027&apos;ye kadar
          güvence altına alındı. Oranda ve mekanizmada bir değişiklik
          yok; değişen tek şey, 2026 yıl sonunda dolacak olan sürenin
          uzatılmış olması. Şirketlerin yapması gereken, işyeri işkolu
          kodunun doğru tescil edildiğinden emin olmak, 2027 asgari
          ücretine göre güncellenen tavan tutarlarını bordro sistemine
          yansıtmak ve genel şartların (süresinde bildirge, borç
          bulunmaması, kayıt dışı istihdam olmaması) her ay sağlandığını
          teyit etmektir.
        </p>
      </section>

      {/* İLGİLİ YAZILAR */}
      <section className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          İlgili Yazılar
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/blog/sgk-tesvikleri-2026-hangi-isverenler-hangi-prim-destegi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">SGK TEŞVİKLERİ • BORDRO • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">SGK Teşvikleri 2026: Hangi İşverenler Hangi Prim Desteğinden Yararlanabilir?</h3>
          </Link>
          <Link
            href="/blog/kosgeb-nace-kodu-urun-uyumsuzlugu-destek-alinir-mi"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">KOSGEB • NACE KODU • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Şirketimin NACE Kodu Ürettiğim Ürünle Uyuşmuyorsa KOSGEB Desteği Alabilir miyim?</h3>
          </Link>
          <Link
            href="/blog/uretimde-kurumlar-vergisi-12-5-sanayi-sicil-belgesi-fason-imalat-2027"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">VERGİ TEŞVİKLERİ • ÜRETİM KAZANCI İNDİRİMİ • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Üretim Şirketlerinde Kurumlar Vergisi 2027&apos;de %12,5&apos;e İniyor</h3>
          </Link>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({"@context":"https://schema.org","@type":"FAQPage","mainEntity":[{"@type":"Question","name":"İmalat sektöründe 5 puanlık SGK prim indirimi 2027'de devam ediyor mu?","acceptedAnswer":{"@type":"Answer","text":"Evet. 23 Aralık 2026 tarihli ve 12145 sayılı Cumhurbaşkanı Kararı, 5510 sayılı Kanun'un geçici 108. maddesinin uygulanma süresini 31 Aralık 2027 tarihine kadar uzattı. Karar, 24 Aralık 2026 tarihli ve 33470 sayılı Resmî Gazete'de yayımlandı."}},{"@type":"Question","name":"Hangi işyerleri 'imalat sektörü' sayılıyor?","acceptedAnswer":{"@type":"Answer","text":"SGK tescilindeki işkolu kodu NACE Rev.2.1 sınıflamasının 'C-İmalat' bölümünde yer alan işyerleri. Fiilen üretim yapılsa bile SGK kaydındaki kod farklıysa, işyeri 5 puanlık değil diğer sektörlere uygulanan 2 puanlık genel indirimden yararlanır."}},{"@type":"Question","name":"5 puanlık indirim ile diğer sektörlerdeki 2 puanlık indirim arasındaki fark ne kadar?","acceptedAnswer":{"@type":"Answer","text":"2027 tavanına göre, prime esas kazancı tavanda veya üzerinde olan bir çalışan için imalat sektöründeki azami tutar yaklaşık 16.112 TL/ay, diğer sektörlerdeki azami tutar ise yaklaşık 6.445 TL/ay; aradaki fark çalışan başına yaklaşık 9.667 TL/ay'a ulaşıyor."}},{"@type":"Question","name":"İndirimden yararlanmak için SGK'ya ayrıca başvuru yapmak gerekiyor mu?","acceptedAnswer":{"@type":"Answer","text":"Hayır, ayrı bir başvuru süreci yok. İndirim, şartları sağlayan işyerleri için aylık prim ve hizmet belgesi/muhtasar ve prim hizmet beyannamesi üzerinden otomatik olarak uygulanıyor. Asıl kritik adım, işyerinin SGK işkolu kodunun doğru ve güncel olmasını sağlamak."}},{"@type":"Question","name":"Prim borcum varsa indirimden hiç yararlanamaz mıyım?","acceptedAnswer":{"@type":"Answer","text":"Muaccel (vadesi geçmiş ve ödenmemiş) prim borcu bulunması indirimi engeller. Ancak borcunuz yapılandırılmış veya taksitlendirilmiş ve taksitler düzenli ödeniyorsa, bu durum genellikle engel teşkil etmez."}},{"@type":"Question","name":"Bu indirim, KOSGEB veya TÜBİTAK gibi diğer desteklerle birlikte kullanılabilir mi?","acceptedAnswer":{"@type":"Answer","text":"Genel olarak evet, ancak her teşvikin kendi mükerrerlik ve yararlanma şartı ayrı ayrı değerlendirilmelidir. 5510 kapsamındaki prim indirimi ile yatırım veya Ar-Ge temelli diğer desteklerin birlikte kullanımı, ilgili programın kendi yönetmelik ve yönergesine göre teyit edilmelidir."}}]}) }}
      />
    </BlogLayout>
  );
}
