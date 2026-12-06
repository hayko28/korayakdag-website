import Link from "next/link";
import { Metadata } from "next";
import BlogLayout from "@/components/blog/BlogLayout";

export const metadata: Metadata = {
  title: "Dubai Vergi Sistemi 2026: %9 Kurumlar Vergisi, KDV ve QFZP | Koray Akdağ",
  description:
    "Dubai'de vergi var mı? %9 kurumlar vergisi, 375.000 AED eşiği, KDV, QFZP %0 şartları, transfer fiyatlandırma, vergi mukimlik sertifikası ve Türk şirket sahibi için anlamı.",
  keywords: [
    "dubai vergi sistemi",
    "dubai kurumlar vergisi %9",
    "dubai kdv %5",
    "qfzp nedir",
    "dubai'de vergi var mı",
    "bae vergi oranları",
    "esr bae",
    "dubai transfer fiyatlandırma",
    "bae vergi mukimlik sertifikası",
  ],
  alternates: {
    canonical: "/blog/dubai-vergi-sistemi-kurumlar-vergisi-kdv-qfzp",
  },
};

const sssItems = [
  {
    q: "Dubai'de vergi var mı?",
    a: "Evet, ama kapsamı dardır. BAE'de gerçek kişilerin maaş ve kişisel gelirleri için gelir vergisi yoktur. Şirketler için ise Haziran 2023'ten itibaren başlayan mali yıllarda federal kurumlar vergisi (375.000 AED üzeri kâr için %9) ve %5 oranında KDV uygulanır.",
  },
  {
    q: "BAE'de kurumlar vergisi oranı kaçtır?",
    a: "Vergilendirilebilir gelirin 375.000 AED'ye kadar olan kısmı için oran %0, bu tutarın üzerindeki kısım için %9'dur. Büyük çok uluslu gruplar için ayrıca %15 asgari tamamlayıcı vergi (DMTT) söz konusu olabilir.",
  },
  {
    q: "QFZP nedir, free zone şirketi her zaman %0 vergi öder mi?",
    a: "QFZP (Qualifying Free Zone Person), serbest bölge kişisinin nitelikli gelirleri için %0 oranından yararlanabilmesini sağlayan statüdür. Yeterli ekonomik varlık (substance), nitelikli faaliyet, de minimis sınırı ve diğer şartların birlikte sağlanması gerekir. Şartlardan biri kaybedilirse statü düşebilir ve gelir %9 oranında vergilendirilebilir.",
  },
  {
    q: "BAE'de KDV oranı kaçtır, ne zaman kayıt zorunludur?",
    a: "KDV oranı %5'tir. Son 12 aylık vergiye tabi ciro 375.000 AED'yi aşan veya aşacağı öngörülen işletmeler için kayıt zorunludur. 187.500 AED üzerinde gönüllü kayıt mümkündür.",
  },
  {
    q: "ESR (Economic Substance Regulations) hâlâ geçerli mi?",
    a: "Hayır, 2023 ve sonrası mali yıllar için geçerli değildir. Bakanlar Kurulu'nun 98 sayılı 2024 tarihli kararıyla ESR uygulaması 2019-2022 dönemiyle sınırlandırıldı. Ancak ekonomik varlık fikri, kurumlar vergisi kapsamında QFZP şartları olarak devam etmektedir.",
  },
  {
    q: "Dubai'de şirket kuran Türk girişimci Türkiye'de de vergi öder mi?",
    a: "Türkiye'de tam mükellef olan gerçek veya tüzel kişiler için sonuç, yapıya göre değişir. Kontrol edilen yabancı kurum kazancı (KVK madde 7), kâr payı dağıtımı ve Türkiye-BAE çifte vergilendirmeyi önleme anlaşması somut durumda birlikte değerlendirilmelidir. Bu nedenle yapı kurulmadan önce Türkiye ve BAE boyutu birlikte planlanmalıdır.",
  },
  {
    q: "Vergi mukimlik sertifikası (TRC) ne işe yarar?",
    a: "BAE Federal Vergi İdaresi (FTA) tarafından düzenlenen sertifika, BAE'nin vergi mukimi olduğunuzu belgeler. Çifte vergilendirmeyi önleme anlaşmalarından yararlanmak veya yurt dışındaki bankaların ve karşı tarafların talebini karşılamak için kullanılır.",
  },
];

export default function BlogPage() {
  return (
    <BlogLayout
      title="Dubai Vergi Sistemi 2026: %9 Kurumlar Vergisi, KDV, QFZP ve Türk Şirket Sahibi İçin Anlamı"
      description="Dubai'de vergi var mı? BAE kurumlar vergisi dilimleri, %5 KDV, Qualifying Free Zone Person (QFZP) şartları, kaynakta kesinti, transfer fiyatlandırma, vergi mukimlik sertifikası ve Pillar Two (DMTT) durumunu resmî kaynaklarla anlatan derin vergi rehberi."
      category="YURT DIŞI ŞİRKET • BAE (DUBAİ) • VERGİ • 2026"
      date="6 Aralık 2026"
      readTime="12 Dakika"
      slug="dubai-vergi-sistemi-kurumlar-vergisi-kdv-qfzp"
      ctaHeading="Dubai Vergi Yapınızı Birlikte Değerlendirelim"
      ctaText="Şirketinizin free zone mu mainland mı olması gerektiği, QFZP şartlarını karşılayıp karşılamadığı ve Türkiye tarafındaki etkiler tek bir çerçevede değerlendirilmelidir. Kuruluşu ve sonrasındaki muhasebe, KDV ve kurumlar vergisi raporlamasını biz yürütüyoruz."
    >
      {/* KISA CEVAP KUTUSU */}
      <div className="rounded-2xl border border-blue-200 bg-blue-50 p-8">
        <h2 className="mb-6 text-3xl font-bold text-[#071A2F]">
          📌 Kısa Cevap
        </h2>
        <p className="mb-6 text-lg leading-9 text-gray-700">
          Dubai &quot;vergisiz&quot; bir yer değildir; vergisi az ve kuralları
          net bir yerdir. Haziran 2023&apos;ten itibaren başlayan mali
          yıllarda şirketler federal kurumlar vergisine tabidir. Aşağıdaki
          özet, Aralık 2026 itibarıyla resmî kaynaklarda doğrulanan çerçevedir.
        </p>
        <ul className="space-y-4 text-lg text-gray-700">
          <li>✔ Kurumlar vergisi: 375.000 AED&apos;ye kadar %0, üzeri %9</li>
          <li>✔ KDV: %5. Zorunlu kayıt eşiği 375.000 AED, gönüllü kayıt 187.500 AED</li>
          <li>✔ Kişisel gelir vergisi yok; kaynakta kesinti (stopaj) oranı %0</li>
          <li>✔ QFZP statüsüyle free zone nitelikli geliri %0, ancak şartlar birlikte sağlanmalı</li>
          <li>✔ Küçük İşletme Muafiyeti 31 Aralık 2029&apos;a uzatıldı (yıllık gelir 3 milyon AED&apos;ye kadar)</li>
          <li>✔ ESR 2023 sonrası dönemler için geçerli değil; %15 DMTT yalnızca 750 milyon EUR üzeri gruplar için</li>
        </ul>
      </div>

      {/* İÇİNDEKİLER */}
      <div className="mt-16 rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
        <h2 className="mb-8 text-3xl font-bold text-[#071A2F]">📑 İçindekiler</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            ["#genel-tablo", "1. BAE Vergi Haritası: Hangi Vergi Var, Hangisi Yok?"],
            ["#kurumlar-vergisi", "2. Kurumlar Vergisi: %0, %9 ve Muafiyetler"],
            ["#qfzp", "3. QFZP: Free Zone'da %0 Hangi Şartlarla?"],
            ["#kdv", "4. KDV (VAT) Kayıt ve Beyan"],
            ["#kesinti-tp", "5. Kaynakta Kesinti ve Transfer Fiyatlandırma"],
            ["#mukimlik", "6. Vergi Mukimlik Sertifikası (TRC)"],
            ["#pillar-esr", "7. Pillar Two (DMTT) ve ESR'nin Güncel Durumu"],
            ["#turkiye", "8. Türk Şirket Sahibi İçin Anlamı"],
            ["#dikkat", "9. Dikkat Edilmesi Gerekenler"],
            ["#kaynaklar", "10. Resmî Kaynaklar"],
            ["#sss", "11. Sık Sorulan Sorular"],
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

      {/* 1. GENEL TABLO */}
      <section id="genel-tablo" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          1. BAE Vergi Haritası: Hangi Vergi Var, Hangisi Yok?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Dubai&apos;de şirket kurmayı düşünen çoğu girişimci tek bir soruyla
          başlar: &quot;Orada vergi var mı?&quot; Cevap, hangi vergiden
          bahsettiğinize bağlıdır. Şirketin kuruluşunu ve süreç adımlarını{" "}
          <Link
            href="/blog/dubaide-sirket-nasil-kurulur"
            className="text-orange-600 underline"
          >
            Dubai&apos;de şirket nasıl kurulur
          </Link>{" "}
          rehberimizde anlattık. Bu yazıda yalnızca vergi tarafını derinlemesine
          ele alıyoruz.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Vergi</th>
                <th className="p-5">Durum</th>
                <th className="p-5">Not</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Kurumlar vergisi</td>
                <td className="p-5">%0 / %9</td>
                <td className="p-5">375.000 AED&apos;ye kadar %0, üzeri %9</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">KDV</td>
                <td className="p-5">%5</td>
                <td className="p-5">Ciro eşiğine göre zorunlu veya gönüllü kayıt</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Kişisel gelir vergisi</td>
                <td className="p-5">Yok</td>
                <td className="p-5">Maaş ve şahsi gelir için uygulanmaz; ticari faaliyet gelirleri kurumlar vergisi kapsamına girebilir</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Kaynakta kesinti (stopaj)</td>
                <td className="p-5">%0</td>
                <td className="p-5">Yurt dışına yapılan ödemelerde BAE kaynaklı gelir için %0 oranı uygulanır</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Tamamlayıcı vergi (DMTT)</td>
                <td className="p-5">%15</td>
                <td className="p-5">Yalnızca küresel hasılatı 750 milyon EUR ve üzeri olan çok uluslu gruplar</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. KURUMLAR VERGİSİ */}
      <section id="kurumlar-vergisi" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          2. Kurumlar Vergisi: %0, %9 ve Muafiyetler
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          BAE federal kurumlar vergisi, 9 Aralık 2022&apos;de yayımlanan 47
          sayılı 2022 tarihli Federal Kanun Hükmünde Kararname ile getirildi
          ve 1 Haziran 2023 ve sonrasında başlayan mali yıllara uygulanıyor.
          Beyan ve ödeme süresi, vergi döneminin bitiminden sonra genel olarak
          9 aydır (Maliye Bakanlığı sayfası, son güncelleme Aralık 2026).
        </p>
        <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
          2.1. Dilimler
        </h3>
        <ul className="mb-8 ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>Vergilendirilebilir gelirin 375.000 AED&apos;ye kadar kısmı: %0</li>
          <li>375.000 AED&apos;yi aşan kısım: %9</li>
          <li>Büyük çok uluslu gruplar için ek olarak %15 asgari tamamlayıcı vergi (bkz. bölüm 7)</li>
        </ul>
        <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
          2.2. Küçük İşletme Muafiyeti (Small Business Relief)
        </h3>
        <p className="mb-8 leading-8 text-gray-700">
          Yıllık geliri 3 milyon AED&apos;yi aşmayan şirketler, vergi dönemi
          için vergilendirilebilir geliri olmadığı kabul edilecek şekilde
          muafiyeti seçebilir. Maliye Bakanlığı&apos;nın 7 Ağustos 2026
          tarihli duyurusuna göre, 131 sayılı Bakanlık Kararı ile bu muafiyetten
          yararlanma süresi, <strong>31 Aralık 2029&apos;da veya öncesinde
          biten vergi dönemlerine</strong> uzatıldı. Daha önce bu tarih 31
          Aralık 2026 olarak biliniyordu. 3 milyon AED eşiği değişmedi.
          Muafiyet kural olarak çok uluslu grup üyelerini ve mukim olmayan
          kişileri kapsam dışı bırakır. Seçimin diğer vergi haklarına etkisi
          için güncel mevzuat metnine bakılmalıdır.
        </p>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            ⚠️ Karıştırmayın: Kayıt Zorunluluğu ile Vergi Ödeme Zorunluluğu
          </h3>
          <p className="leading-8 text-gray-700">
            Gelirinizin 375.000 AED&apos;nin altında olması sizi kurumlar
            vergisi kaydından muaf tutmaz. BAE&apos;de ticari lisansı olan
            şirketler, serbest bölge şirketleri dahil, vergi yükü
            sıfır olsa bile kayıt ve beyan yükümlülüğüne tabidir. Geç kayıtta
            Maliye Bakanlığı&apos;nın duyurduğu idari para cezası 10.000
            AED&apos;dir. Süre, lisans tarihine göre belirlenir ve genellikle
            kuruluştan itibaren 3 aydır.
          </p>
        </div>
      </section>

      {/* 3. QFZP */}
      <section id="qfzp" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          3. QFZP: Free Zone&apos;da %0 Hangi Şartlarla?
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Free zone&apos;da şirket kurmuş olmak tek başına %0 vergi anlamına
          gelmez. Kurumlar vergisi kanunu, Nitelikli Serbest Bölge Kişisi
          (Qualifying Free Zone Person, QFZP) için nitelikli gelirinde %0
          oranı öngörür. Çerçeveyi Bakanlar Kurulu&apos;nun 100 sayılı 2023
          tarihli Kararı (nitelikli gelir) ve nitelikli ve hariç tutulan
          faaliyetleri belirleyen Bakanlık kararları çizer. Bakanlık Kararı
          265/2023, sonradan 229/2025 sayılı Kararla güncellenmiştir.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border bg-white p-8 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#071A2F]">
              QFZP için aranan ana şartlar
            </h3>
            <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
              <li>Serbest bölgede yeterli ekonomik varlık (adequate substance): çalışan, varlık, gider ve ana gelir getirici faaliyetlerin (CIGA) bölgede yürütülmesi</li>
              <li>Nitelikli gelirin elde edilmesi</li>
              <li>De minimis şartı: nitelikli olmayan gelir, toplam gelirin %5&apos;ini veya 5 milyon AED&apos;yi (hangisi düşükse) aşmamalı</li>
              <li>Transfer fiyatlandırma kurallarına uyum ve gerekli kayıtların tutulması</li>
              <li>Vergi mükellefiyeti açısından normal %9 rejimini tercih etmemiş olmak</li>
            </ul>
          </div>
          <div className="rounded-2xl border bg-white p-8 shadow-sm">
            <h3 className="mb-3 text-xl font-bold text-[#071A2F]">
              Nitelikli gelir örnekleri
            </h3>
            <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
              <li>Başka bir serbest bölge kişisiyle yapılan işlemlerden elde edilen gelir (hariç tutulan faaliyetler dışında)</li>
              <li>Nitelikli faaliyetlerden elde edilen gelir (ör. mal ticareti için yapılan nitelikli depolama, nitelikli faaliyetler listesindeki hizmetler)</li>
              <li>Nitelikli fikri mülkiyet geliri (formüle tabi)</li>
              <li>Tanınmış emtia borsalarında işlem gören ham emtia ticareti</li>
            </ul>
          </div>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Nitelikli olmayan gelir, örneğin BAE anakarasındaki (mainland)
          müşterilere yapılan satışlar çoğu durumda %9 vergilendirilir.
          De minimis sınırını aşmak ise sadece fazla geliri değil, QFZP
          statüsünün kendisini riske atabilir.
        </p>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            💡 Uzman Notu
          </h3>
          <p className="leading-8 text-gray-700">
            Uygulamada en sık gözden kaçan nokta, %0 oranının bir lisans
            avantajı olmadığı, her vergi döneminde yeniden sınanan bir statü
            olduğudur. Faaliyet kodunun serbest bölge lisansında yazması,
            gelirin nitelikli sayılması için yeterli değildir. Müşteri
            tabanı, fatura akışı, çalışanların fiilen nerede bulunduğu ve
            ana faaliyetlerin kim tarafından yürütüldüğü birlikte
            değerlendirilmelidir. Kuruluştan önce gelir modelini bu
            süzgeçten geçirmek, sonradan yapı değiştirmekten çok daha ucuzdur.
          </p>
        </div>
      </section>

      {/* 4. KDV */}
      <section id="kdv" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          4. KDV (VAT) Kayıt ve Beyan
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          BAE&apos;de KDV 2018&apos;den beri uygulanır ve standart oran
          %5&apos;tir. Federal Vergi İdaresi (FTA) EmaraTax üzerinden
          yönetilir.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-gray-200">
          <table className="w-full text-left">
            <thead className="bg-[#071A2F] text-white">
              <tr>
                <th className="p-5">Konu</th>
                <th className="p-5">Kural</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Standart oran</td>
                <td className="p-5">%5</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Zorunlu kayıt</td>
                <td className="p-5">Son 12 ayda veya önümüzdeki 30 günde vergiye tabi ciro 375.000 AED&apos;yi aşıyorsa</td>
              </tr>
              <tr className="border-b hover:bg-gray-50">
                <td className="p-5 font-semibold">Gönüllü kayıt</td>
                <td className="p-5">Ciro veya gider 187.500 AED&apos;yi aşıyorsa</td>
              </tr>
              <tr className="hover:bg-gray-50">
                <td className="p-5 font-semibold">Sıfır oran</td>
                <td className="p-5">Belirli ihracat ve uluslararası hizmetler</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-8 leading-8 text-gray-700">
          Free zone şirketleri KDV açısından otomatik muaf değildir. Belirlenmiş
          bölgeler (Designated Zones) için özel mal işlemi kuralları vardır,
          ancak hizmetler çoğunlukla standart KDV rejimine tabidir. Faaliyetiniz
          Türkiye&apos;deki bir müşteriye hizmet vermekse, işlemin yeri ve
          KDV sonucu ayrıca sözleşme bazında değerlendirilmelidir.
        </p>
      </section>

      {/* 5. KESİNTİ VE TP */}
      <section id="kesinti-tp" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          5. Kaynakta Kesinti ve Transfer Fiyatlandırma
        </h2>
        <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
          5.1. Kaynakta Kesinti: %0
        </h3>
        <p className="mb-8 leading-8 text-gray-700">
          Maliye Bakanlığı&apos;nın kurumlar vergisi sayfasına göre, BAE&apos;de
          daimi işyeri bulunmayan veya BAE kaynaklı geliri bir daimi işyerine
          bağlı olmayan mukim olmayanlara yapılan ödemelerde kaynakta kesinti
          oranı %0&apos;dır. Yani temettü, faiz veya royalty ödemesinde BAE tarafında stopaj
          kesilmez. Ancak bu, Türkiye tarafında vergi doğmayacağı anlamına
          gelmez (bkz. bölüm 8).
        </p>
        <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
          5.2. Transfer Fiyatlandırma
        </h3>
        <p className="mb-6 leading-8 text-gray-700">
          İlişkili taraflarla ve bağlantılı kişilerle yapılan işlemler
          emsallere uygunluk ilkesine (arm&apos;s length) uygun olmak
          zorundadır. Türkiye&apos;deki sahibi olduğunuz şirketle BAE
          şirketi arasındaki faturalama bu kapsama girer.
        </p>
        <ul className="mb-8 ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>Gelirin 200 milyon AED veya üzeri olması ya da küresel hasılatı 3,15 milyar AED ve üzeri olan bir gruba bağlı olunması halinde Master File ve Local File zorunludur (97 sayılı 2023 Bakanlık Kararı).</li>
          <li>Bu dosyalar beyanla birlikte verilmez, FTA talep ettiğinde 30 gün içinde sunulur.</li>
          <li>Eşiğin altında kalan şirketler dosya hazırlamak zorunda olmasa da emsallere uygunluk ilkesine ve ilgili kayıt tutma kurallarına uymak ile işlem bildirim formunu doldurmakla yükümlüdür.</li>
        </ul>
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <p className="leading-8 text-gray-700">
            Küçük şirketlerde sık yapılan hata, &quot;200 milyon AED altındayım,
            transfer fiyatlandırma ilgilendirmez&quot; sonucuna varmaktır.
            Dokümantasyon eşiği ile emsallere uygunluk ilkesi aynı şey değildir. İlişkili taraf işlemi
            varsa fiyatlamanın gerekçesini sözleşme, fatura ve iç yazışmalarla
            destekleyecek şekilde saklamak, her şirket için önemlidir.
          </p>
        </div>
      </section>

      {/* 6. TRC */}
      <section id="mukimlik" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          6. Vergi Mukimlik Sertifikası (TRC)
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Vergi Mukimlik Sertifikası (Tax Residency Certificate), FTA
          tarafından düzenlenen ve ilgili kişinin BAE vergi mukimi olduğunu
          gösteren belgedir. Çifte vergilendirmeyi önleme anlaşmalarından
          yararlanmak, yabancı banka veya müşteri taleplerini karşılamak için
          kullanılır.
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>Gerçek kişiler için BAE&apos;de fiilen bulunma süresi (anlaşma amaçlı TRC için pratikte 183 gün) ve yerleşim ölçütleri önemlidir.</li>
          <li>Tüzel kişiler için hukuki bağ (kuruluş) ile ekonomik bağ (fiili yönetim ve ekonomik varlık) birlikte değerlendirilir.</li>
          <li>Başvuru FTA hizmetleri üzerinden yapılır. FTA sayfasında elektronik TRC için vergi numarası olan kayıtlı kişilere 500 AED, kayıtlı olmayan gerçek kişilere 1.000 AED, kayıtlı olmayan tüzel kişilere 1.750 AED ücret görünmektedir; güncel ücreti başvuru anında teyit edin.</li>
        </ul>
        <p className="mt-6 leading-8 text-gray-700">
          Pratikte TRC, kâğıt üzerinde bir BAE şirketi olmanın ötesinde, gerçek
          bir yönetim ve faaliyet izi gerektirir. Bu nedenle sadece lisans
          alıp hiç faaliyet göstermeyen bir yapı için sertifika almak zor
          olabilir.
        </p>
      </section>

      {/* 7. PILLAR TWO ve ESR */}
      <section id="pillar-esr" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          7. Pillar Two (DMTT) ve ESR&apos;nin Güncel Durumu
        </h2>
        <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
          7.1. Domestic Minimum Top-up Tax (DMTT)
        </h3>
        <p className="mb-8 leading-8 text-gray-700">
          BAE, Bakanlar Kurulu&apos;nun 142 sayılı 2024 tarihli Kararıyla
          yerel asgari tamamlayıcı vergiyi getirdi. Bu vergi, konsolide
          mali tablolarında son dört mali yılın en az ikisinde yıllık
          hasılatı 750 milyon EUR ve üzeri olan çok uluslu grupların BAE
          birimleri için geçerlidir ve etkin vergi oranı %15&apos;in altında
          kalan grupların farkı tamamlamasını öngörür. Uygulama, 1 Ocak 2025
          ve sonrasında başlayan mali yıllar içindir. FTA, kayıt ve bildirim
          takvimini 12 sayılı 2026 tarihli Kararla belirlemiştir. Bu çerçeve
          yerel bir KOBİ veya tek kişilik danışmanlık şirketi için geçerli
          değildir. Yine de büyük bir grubun BAE iştiraki iseniz yapınızı
          bu açıdan da gözden geçirmelisiniz.
        </p>
        <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
          7.2. ESR Ne Oldu?
        </h3>
        <p className="mb-8 leading-8 text-gray-700">
          Ekonomik Varlık Düzenlemeleri (ESR), Bakanlar Kurulu&apos;nun 98
          sayılı 2024 tarihli Kararıyla 2019-2022 mali yıllarıyla
          sınırlandırıldı. 2023 ve sonrası dönemler için ESR bildirim ve
          rapor yükümlülüğü yoktur. Ancak ekonomik varlık kavramı ortadan kalkmadı; QFZP
          statüsünün temel şartı olarak kurumlar vergisi rejimine taşınmıştır.
        </p>
        <div className="rounded-2xl border-l-4 border-red-500 bg-red-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            ⚠️ Karıştırmayın: ESR İptali ile Substance Şartının Kalkması
          </h3>
          <p className="leading-8 text-gray-700">
            &quot;ESR kalktı, artık substance gerekmiyor&quot; yorumu yanlış
            bir sonuçtur. ESR bildirimi kalktı, fakat free zone şirketi %0
            oranından yararlanmak istiyorsa ekonomik varlık şartı QFZP
            kapsamında yeniden karşınıza çıkar.
          </p>
        </div>
      </section>

      {/* 8. TÜRKİYE */}
      <section id="turkiye" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          8. Türk Şirket Sahibi İçin Anlamı
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          BAE&apos;de ödenen verginin düşük olması, toplam vergi yükünün düşük
          olacağı anlamına gelmez. Türkiye&apos;de tam mükellef olan bir
          girişimci için üç başlık birlikte değerlendirilmelidir.
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-lg font-bold text-[#071A2F]">
              Kontrol Edilen Yabancı Kurum (KVK madde 7)
            </h3>
            <p className="text-gray-700">
              Kurumlar Vergisi Kanunu madde 7, belirli şartlar birlikte
              oluştuğunda yurt dışı şirketin kazancının dağıtılmasa da
              Türkiye&apos;de vergilendirilmesine yol açabilir. Şartlar
              arasında Türkiye&apos;deki tam mükellefin kontrol oranı, pasif
              gelir payı ve yurt dışındaki toplam vergi yükünün %10&apos;un
              altında kalması yer alır. BAE&apos;nin %9 oranı bu eşiğin
              altında olduğu için konu mutlaka incelenmelidir.
            </p>
          </div>
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-lg font-bold text-[#071A2F]">
              Kâr Payı ve ÇVÖA
            </h3>
            <p className="text-gray-700">
              BAE şirketinden Türkiye&apos;ye yapılan kâr payı dağıtımı,
              Türkiye-BAE çifte vergilendirmeyi önleme anlaşması ve iç
              mevzuat çerçevesinde değerlendirilir. Mahsup imkânı somut
              yapıya bağlıdır.
            </p>
          </div>
          <div className="rounded-2xl border bg-white p-6 shadow-sm">
            <h3 className="mb-3 text-lg font-bold text-[#071A2F]">
              Bildirim Yükümlülükleri
            </h3>
            <p className="text-gray-700">
              Yurt dışı yatırım bildirimi ve ilgili beyanlar da sürecin
              parçasıdır. Ayrıntılar için{" "}
              <Link
                href="/yurt-disinda-sirket-kurulusu/dubai"
                className="text-orange-600 underline"
              >
                Dubai şirket kuruluşu sayfamıza
              </Link>{" "}
              bakabilirsiniz.
            </p>
          </div>
        </div>
        <div className="mt-10 rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            🤝 Kuruluş ve Vergi Uyumunu Birlikte Yönetiyoruz
          </h3>
          <p className="leading-8 text-gray-700">
            Dubai&apos;de şirket kuruluşunu, kuruluş sonrasındaki muhasebeyi,
            KDV beyanını ve kurumlar vergisi raporlamasını bizzat Koray Akdağ /
            Sistem Global Danışmanlık olarak yürütüyoruz. Türkiye ve BAE
            tarafını ayrı ayrı firmalara bölmeniz, ayrı bir yerel firma
            aramanız gerekmez. Maliyet tarafı için{" "}
            <Link
              href="/blog/dubaide-sirket-kurma-maliyeti-2026"
              className="text-orange-600 underline"
            >
              Dubai şirket kurma maliyeti
            </Link>
            , karar aşaması için{" "}
            <Link
              href="/blog/dubaide-sirket-kurmanin-avantajlari-ve-dezavantajlari"
              className="text-orange-600 underline"
            >
              avantajlar ve dezavantajlar
            </Link>
            , evrak tarafı için{" "}
            <Link
              href="/blog/dubaide-sirket-kurmak-icin-gerekli-belgeler-ve-surec"
              className="text-orange-600 underline"
            >
              gerekli belgeler ve süreç
            </Link>{" "}
            yazılarımıza göz atabilirsiniz.
          </p>
        </div>
      </section>

      {/* 9. DİKKAT */}
      <section id="dikkat" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          9. Dikkat Edilmesi Gerekenler
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {[
            "Vergi yükü sıfır görünse de kurumlar vergisi kaydı ve beyanı yapılmalıdır",
            "QFZP %0 avantajı her dönem yeniden sınanır, de minimis sınırını izleyin",
            "KDV eşiğini aylık ciro takibiyle izleyin, kayıt gecikmesi ceza doğurur",
            "İlişkili taraf faturalamasını emsallere uygunluk ilkesine göre belgeleyin",
            "Türkiye tarafında KVK madde 7 ve kâr payı etkisini kuruluştan önce değerlendirin",
            "Küçük İşletme Muafiyeti seçimini bilinçli yapın ve diğer haklara etkisini önceden değerlendirin",
            "Mevzuat sık değişir: oran ve eşikleri her dönem resmî kaynaktan teyit edin",
            "Bu yazı bilgilendirme amaçlıdır, kişiye özel vergi tavsiyesi yerine geçmez",
          ].map((item) => (
            <div
              key={item}
              className="rounded-xl border p-6 font-semibold text-gray-800 shadow-sm"
            >
              ✅ {item}
            </div>
          ))}
        </div>
      </section>

      {/* 10. KAYNAKLAR */}
      <section id="kaynaklar" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          10. Resmî Kaynaklar
        </h2>
        <p className="mb-6 leading-8 text-gray-700">
          Bu yazıdaki bilgiler Aralık 2026 itibarıyla aşağıdaki resmî ve
          otoritatif kaynaklarla karşılaştırılmıştır.
        </p>
        <ul className="ml-6 list-disc space-y-3 text-gray-700 marker:text-orange-500">
          <li>
            <a href="https://mof.gov.ae/corporate-tax/" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              BAE Maliye Bakanlığı: Kurumlar Vergisi
            </a>
          </li>
          <li>
            <a href="https://mof.gov.ae/en/news/ministry-of-finance-announces-extension-of-small-business-relief-for-corporate-tax-purposes-until-31-december-2029/" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Maliye Bakanlığı: Küçük İşletme Muafiyetinin 2029&apos;a uzatılması (7 Ağustos 2026)
            </a>
          </li>
          <li>
            <a href="https://mof.gov.ae/wp-content/uploads/2023/11/Cabinet-Decision-No.-100-of-2023-on-Determining-Qualifying-Income-for-the-Qualifying-Free-Zone-Person.pdf" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Bakanlar Kurulu Kararı 100/2023: QFZP nitelikli gelir
            </a>
          </li>
          <li>
            <a href="https://mof.gov.ae/wp-content/uploads/2025/09/EN-Ministerial-Decision-No.-229-of-2025-Regarding-Qualifying-Activities-and-Excluded-Activities.pdf" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Bakanlık Kararı 229/2025: Nitelikli ve hariç tutulan faaliyetler
            </a>
          </li>
          <li>
            <a href="https://mof.gov.ae/en/news/ministry-of-finance-issues-decision-on-transfer-pricing-documentation-requirements-for-corporate-tax-purposes/" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Maliye Bakanlığı: Transfer fiyatlandırma dokümantasyon kararı
            </a>
          </li>
          <li>
            <a href="https://mof.gov.ae/en/news/ministry-of-finance-announces-issuance-of-a-cabinet-decision-on-the-introduction-of-top-up-tax-for-multinational-enterprises/" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Maliye Bakanlığı: Çok uluslu işletmeler için tamamlayıcı vergi (DMTT)
            </a>
          </li>
          <li>
            <a href="https://mof.gov.ae/en/news/aed10000-penalty-for-late-corporate-tax-registration/" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Maliye Bakanlığı: Geç kurumlar vergisi kaydı cezası
            </a>
          </li>
          <li>
            <a href="https://www.tax.gov.ae/en/services/issuance.of.tax.certificates.aspx" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Federal Vergi İdaresi (FTA): Vergi mukimlik sertifikası
            </a>
          </li>
          <li>
            <a href="https://tax.gov.ae/en/taxes/corporate.tax.aspx" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Federal Vergi İdaresi (FTA): Kurumlar vergisi ve KDV
            </a>
          </li>
          <li>
            <a href="https://www.mevzuat.gov.tr/mevzuat?MevzuatNo=5520&MevzuatTur=1&MevzuatTertip=5" target="_blank" rel="noopener noreferrer" className="text-orange-600 underline">
              Türkiye: 5520 sayılı Kurumlar Vergisi Kanunu (madde 7)
            </a>
          </li>
        </ul>
      </section>

      {/* 11. SSS */}
      <section id="sss" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          11. Sık Sorulan Sorular
        </h2>
        <div className="space-y-6">
          {sssItems.map((item) => (
            <div key={item.q} className="rounded-2xl border p-8">
              <h3 className="mb-3 text-2xl font-bold text-[#071A2F]">
                {item.q}
              </h3>
              <p className="leading-8 text-gray-700">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SONUÇ */}
      <section id="sonuc" className="mt-24 scroll-mt-24">
        <h2 className="mb-8 border-l-4 border-orange-500 pl-5 text-4xl font-extrabold text-[#071A2F]">
          Sonuç
        </h2>
        <p className="mb-8 text-lg leading-9 text-gray-700">
          Dubai vergi sistemi düşük oranlı ama kuralları olan bir sistemdir.
          Kurumlar vergisi, KDV ve QFZP statüsü; lisans, faaliyet, gelir
          modeli ve Türkiye tarafı birlikte düşünüldüğünde anlam kazanır. Oranı
          bilmek yeterli değildir, hangi gelirin hangi orana girdiğini ve bunu
          belgelerle nasıl gösterdiğinizi bilmek gerekir.
        </p>
        <div className="rounded-2xl border-l-4 border-orange-500 bg-orange-50 p-8">
          <h3 className="mb-4 text-2xl font-bold text-[#071A2F]">
            Bir Sonraki Adım
          </h3>
          <p className="leading-8 text-gray-700">
            Şirketinizin Dubai yapısını (free zone veya mainland) ve QFZP
            şartlarına uygunluğunu birlikte değerlendirelim. Teşvik ve destek
            tarafı için{" "}
            <Link href="/destek-uygunluk-analizi" className="text-orange-600 underline">
              destek uygunluk analizi
            </Link>{" "}
            sayfamızı, kuruluş hizmetinin kapsamı için{" "}
            <Link href="/yurt-disinda-sirket-kurulusu/dubai" className="text-orange-600 underline">
              Dubai şirket kuruluşu
            </Link>{" "}
            sayfamızı inceleyebilir, doğrudan{" "}
            <Link href="/#contact" className="text-orange-600 underline">
              iletişime geçerek
            </Link>{" "}
            ilk görüşme talep edebilirsiniz.
          </p>
        </div>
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
            href="/blog/dubaide-sirket-kurma-maliyeti-2026"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">YURT DIŞI ŞİRKET • BAE (DUBAİ) • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Dubai&apos;de Şirket Kurma Maliyeti 2026</h3>
          </Link>
          <Link
            href="/blog/dubaide-sirket-kurmanin-avantajlari-ve-dezavantajlari"
            className="rounded-2xl border bg-white p-6 shadow-sm transition hover:border-orange-500 hover:shadow-md"
          >
            <div className="mb-2 text-sm font-semibold text-orange-600">YURT DIŞI ŞİRKET • BAE (DUBAİ) • 2026</div>
            <h3 className="text-lg font-bold text-[#071A2F]">Dubai&apos;de Şirket Kurmanın Avantajları ve Dezavantajları</h3>
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: sssItems.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        }}
      />
    </BlogLayout>
  );
}
